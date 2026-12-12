# MAPA DE ENTITLELEMENTS MODERNO

## 1. Flujo Actual de Entitlements

### 1.1. Registro Automático (SUCCESS trigger)

**Cuándo ocurre**: Al crear un usuario en `auth.users`

**Qué sucede** (trigger `on_auth_user_created`):

1. ✅ Inserta en `global_users` (id, email, role, status, email_verified)
2. ✅ Inserta en `global_profiles` (id, name a partir del email)
3. ✅ Inserta en `user_product_entitlements` para TODOS los productos con `has_free_tier = TRUE`
   - `user_id` = nuevo usuario
   - `product_id` = id del producto
   - `tier` = `free`
   - `status` = `active`
   - `quota_limit_bytes` = 5368709120 (5 GB default para cloud)
   - `grant_notes` = vacío
   - `created_at` = NOW()
   - `updated_at` = NOW()

**Resultado**: Nuevo usuario tiene acceso gratuito a todos los productos gratuitos (Hosting 200GB, Play free, Access personal, etc.)

### 1.2. SuperAdmin Otorga Tier Pago

**Función**: `admin_grant_product_tier(p_target_user_id, p_product_id, p_tier, p_notes)`

**Qué hace**:

1. Verifica que el llamado tenga rol `admin` o `superadmin` en `global_users`
2. Inserta o actualiza `user_product_entitlements`:
   - `user_id` = p_target_user_id
   - `product_id` = p_product_id
   - `tier` = p_tier (puede ser `free`, `pro`, `enterprise`, o `custom_grant`)
   - `status` = `active`
   - `granted_by` = id del administrador que ejecutó la función
   - `grant_notes` = p_notes (motivo del beneficio)
   - `updated_at` = NOW()
3. Usa `ON CONFLICT (user_id, product_id) DO UPDATE SET` para actualizar el tier si ya existía

**Resultado**: El administrador puede otorgar cualquier tier a cualquier usuario para cualquier producto.

### 1.3. Compra/Pago (SIN conexión automática)

**Situación actual**: No hay función RPC ni trigger que conecte un pago exitoso con la creación/actualización de `user_product_entitlements`.

**Qué ocurriría en la práctica**:

1. El usuario completa un pago (a través de un proceso externo o manual)
2. **Nada pasa automáticamente** en `user_product_entitlements`
3. El administrador debe ejecutar manualmente `admin_grant_product_tier` para otorgar el tier correspondiente
4. O bien, el usuario contacta soporte para que le otorguen el acceso

**Brecha identificada**: El pago exitoso no equivale automáticamente a un permiso correctamente provisionado. Se requiere intervención administrativa.

### 1.4. Licencias Lifetime (AI Cleaner Pro)

**Mecanismo propio**: Diferente a suscripciones, tiene su propio flujo:

1. Se genera una `license_key` en la tabla `software_licenses`
2. El usuario ingresa la clave en el registro (`activate_license_key` RPC)
3. La RPC verifica la clave, valida activaciones máximas, actualiza `current_activations`
4. **Luego** (opcional): Se crea un registro en `user_product_entitlements` con el tier correspondiente
5. El usuario puede usar la licencia sin que necesariamente haya un `tier` en entitlements (el producto comprueba la licencia directamente)

**Resultado**: Las licencias lifetime tienen un flujo independiente a `user_product_entitlements`, aunque pueden coexistir.

## 2. Relación con Moderno ID y Moderno Pay

| Componente | Rol en los Entitlements | Flujo |
|---|---|---|
| **Moderno ID** | Proporciona `user_id` (UUID desde `auth.users.id`) | Es la fuente de identidad para todo el sistema |
| **Moderno Pay** | Define el `tier` comercial que se otorgará | **Hoy**: No hay conexión automática; **Futuro**: Conectar `billing_invoices` con `user_product_entitlements` |
| **Productos Operativos** | Definen sus propios permisos y límites | Cada producto tiene su propio esquema y RLS, pero comparten la tabla `user_product_entitlements` como catálogo central de permisos |

## 3. Estados y Ciclo de Vida

### 3.1. Ciclo de Vida del Entitlement

| Etapa | Acción | Responsable | Cambio en BD |
|---|---|---|---|
| **Registro** | Trigger automático al crear usuario | Sistema | `tier = free`, `status = active` |
| **Otorgamiento** | `admin_grant_product_tier` | SuperAdmin | `tier` actualizado a `pro`/`enterprise`/`custom_grant` |
| **Renovación** | *No automática* | *Requiere intervención* | *No hay cambio automático; se debe volver a llamar a `admin_grant_product_tier`* |
| **Suspensión** | `admin_set_user_status` | SuperAdmin | `status = suspended` en `global_users`; las entitlements persisten pero pueden ser ignoradas por RLS |
| **Cancelación** | *No automática* | *Requiere intervención* | *Se debe ejecutar `admin_set_user_status('canceled')` o quitar entitlement manualmente* |
| **Expiración** | *No definida* | *Ninguna* | No hay campos `valid_until` obligatorios en la tabla (aunque existen) |
| **Revocación** | `admin_grant_product_tier` con `custom_grant` o remoción | SuperAdmin | `status = revoked` o borrado del registro |

### 3.2. Estados Posibles en `user_product_entitlements`

| `tier` | `status` | Significado |
|---|---|---|
| `free` | `active` | Acceso gratuito (otorgado automáticamente al registrarse) |
| `pro` | `active` | Acceso de nivel profesional (otorgado por SuperAdmin o tras pago) |
| `enterprise` | `active` | Acceso de nivel empresarial (otorgado por SuperAdmin) |
| `custom_grant` | `active` | Concesión personalizada con notas |
| `free` | `suspended` | Usuario suspendido, pero mantiene tier gratuito |
| `pro` | `canceled` | Suscripción cancelada (no hay estado `canceled` nativo; se usa `suspended` o se borra el registro) |

## 4. Brechas Identificadas

| Brecha | Impacto | Prioridad |
|---|---|---|
| **Pago → Entitlement automática** | El usuario paga pero no recibe permisos; requiere intervención administrativa | **Crítica** |
| **Estados de suscripción** | No hay estados `active`/`cancelled`/`past_due`/`.trial` documentados en el flujo | **Alta** |
| **Renovación automática** | No hay mecanismo que detecte fin de período y actualice entitlements | **Alta** |
| **Suspensión → Revocación** | Usuario suspendido mantiene sus entitlements activas | **Media** |
| **Idempotencia** | No hay verificación contra doble provisión de permisos | **Media** |

## 4. Propuesta de Diseño Futuro (Sprint 1+)

**Objetivo**: Conectar el flujo comercial con los entitlements automáticamente.

**Flujo propuesto**:

1. Usuario contrata un plan en el circuito comercial (Sprint 1+)
2. Se crea un `billing_invoice` con `status = 'paid'`
3. **Webhook o trigger** detecta `status = 'paid'`
4. Se ejecuta una función RPC que:
   - Verifica si el usuario ya tiene entitlement para ese producto
   - Si no: crea `user_product_entitlements` con el `tier` correspondiente
   - Si sí: actualiza el `tier` si el nuevo plan es superior
5. El usuario recibe el acceso inmediato al producto

**No implementar en Sprint 0**: Esta propuesta está documentada para fases posteriores (Sprint 1 en adelante) y requiere validación de arquitectura y definiciones de contrato antes de implementarse.

---

*Mapa de entitlements basado en el análisis del schema.sql, funciones RPC existentes y hallazgos de la auditoría Moderno Pay. Sin modificaciones a producción realizadas.*
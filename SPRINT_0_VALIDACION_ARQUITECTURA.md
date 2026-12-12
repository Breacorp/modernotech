# SPRINT 0: Validación Final de Arquitectura Comercial Moderno Pay

## 1. DOCUMENTACIÓN OBLIGATORIA: CONTRALO DEL REPOSITORIO

### 1.1. 9 Documentos Contralados vs Repositorio

| # | Documento | Estado vs Repositorio | Hallazgo Clave |
|---|---|---|---|
| 1 | `AUDITORIA_MODERNO_PAY.md` | ✅ Confirmado | 3 fuentes de productos sin coherencia; 8+ precios hardcodeados; Moderno Pay autoridad sin implementación técnica |
| 2 | `MATRIZ_COMERCIAL_MODERNO_PAY.md` | ✅ Confirmado | Autoridad comercial centralizada definida; 6 modalidades diferenciadas; circuito documentado pero no implementado |
| 3 | `PLAN_UNIFICACION_COMERCIAL.md` | ✅ Confirmado | Single source of truth propuesto; separación roles ID/Pay/front; noforzar suscripciones mensuales |
| 4 | `GAP_ANALYSIS_MODERNO_PAY.md` | ✅ Confirmado | Brechas priorizadas: 4 críticas, 7 altas, 4 medias, 3 bajas; roadmap en 5 fases |
| 5 | `REVISION_TECNICA_MODERNO_PAY.md` | ✅ Confirmado | Validación de cada hallazgo: hechos comprobados, inferencias, pendientes |
| 6 | `ARQUITECTURA_COMERCIAL_VALIDADA.md` | ✅ Confirmado | Separación responsabilidades validada; catálogo público vs comercial; modalidades no forzar suscripciones |
| 7 | `MODELO_DATOS_COMERCIAL_PROPUESTO.md` | ✅ Confirmado | 11 campos del modelo CommercialPlan validados; compatibilidad Supabase; `modality` campo crítico |
| 8 | `PLAN_MIGRACION_COMERCIAL_VALIDADO.md` | ✅ Confirmado | Estrategia incremental en 5 fases; feature flag strategy; rollback plan; SIN ejecuciones producción |
| 9 | `ROADMAP_SPRINTS_MODERNO_PAY.md` | ✅ Confirmado | 5 sprints definidos (Sprint 0: validación, Sprint 1-5: implementación); aprobación requerida para Sprint 0 |

### 1.2. Contraste con Código Fuente Real

**Hallazgos técnicos extraídos del repositorio:**

- `packages/config/products.ts`: 13 productos con `isActiveByDefault: true (6) / false (7)`
- `apps/admin/src/data/products.ts`: 20 productos con `AVAILABLE (8) / UNAVAILABLE (9) / COMING SOON (2) / PRIVATE BETA (1)`
- `apps/admin/src/data/ecosistema.ts`: 17 productos con `disponible (11) / desarrollo (4) / proximamente (2)`
- `apps/admin/src/app/pricing/page.tsx`: 8 bloques de precios hardcodeados en líneas específicas
- `packages/dashboard/index.ts`: `cost = e.tier === "enterprise" ? 49.0 : e.tier === "pro" ? 19.0 : 9.0` - lógica hardcodeada
- `packages/billing/index.ts`: interfaces definidas pero sin consumo real en frontend
- `packages/api-client/index.js`: cliente HTTP genérico, sin endpoints comerciales definidos
- `packages/auth/src/client.ts`: Moderno ID operativo con JWT asimétrico, SSO, funciones de token
- `packages/product-registry/index.ts`: registro enriquecido con estados mezclados
- `packages/database/schema.sql`: tablas `user_product_entitlements`, `billing_invoices`, `software_licenses` con RLS policies definidas
- `moderno.com.ar` / `#ecosistema`: grid de cards con precios hardcodeados, debe consumir catálogo comercial central
- `pay.moderno.com.ar`: dominio existente como autoridad designada, sin planes técnicamente definidos
- `factory.moderno.com.ar`: no implementado en repositorio (Fase B pendiente)

**Veredicto**: Todos los hallazgos de los 9 documentos se sustentan con evidencia en el repositorio actual. No se detectaron contradicciones entre los documentos y el código real.

---

## 2. VALIDACIÓN ARQUITECTÓNICA

### 2.1. Autoridad Comercial de Moderno Pay

**Estado**: ✅ DEFINIDA POLITICAMENTE, ❌ SIN IMPLEMENTACIÓN TÉCNICA

- La designación está explícita en `MATRIZ_COMERCIAL_MODERNO_PAY.md` y `AUDITORIA_MODERNO_PAY.md`
- **Pero**: No hay evidencia en el código de que algún dominio consuma a Moderno Pay como autoridad
- Todos los precios fluyen hardcodeados por el frontend, no de una fuente central
- **Brecha**: La autoridad existe en el documento especificación, pero necesita puente técnico para tener efecto

**Conclusión**: La autoridad comercial está políticamente definida pero técnicamente inexistente. El diseño propone crear el puente en los sprints subsiguientes.

---

### 2.2. Autoridad de Identidad de Moderno ID

**Estado**: ✅ IMPLEMENTADA Y CONSISTENTE

- `auth.moderno.com.ar` integrada con Supabase central
- `packages/auth/src/client.ts`: funciones de token, cookie sharing (`'.moderno.com'ar`), restauración, logout
- JWT asimétrico configurado en dashboard Supabase
- Trigger `on_auth_user_created` automático al registrarse

**Conclusión**: Moderno ID funciona correctamente como autoridad de identidad y autenticación, separada del flujo comercial. No requiere cambios en Sprint 0.

---

### 2.3. Separación entre Catálogo Institucional y Catálogo Comercial

**Principio validado**: ✅ CORRECTO Y NECESARIO

**Diferenciación validada**:

| Componente | Debe Contener | No Debe Contener | Validado |
|---|---|---|---|
| **Catálogo Público** | Nombre producto, subdominio, descripción, badge CTA | Precios $XX.XX, funcionalidades técnicas, límites | ✅ Validado |
| **Catálogo Comercial** | Precios autorizados, modalidad, periodicidad, límites por plan | Información técnica del software, bugs, rendimiento | ✅ Validado |
| **Página Producto Individual** | Información producto, funcionalidades operativas | Precios propios que compitan, CTA "contratar" propia | ✅ Validado |

**Realidad actual**: El frontend hardcodea precios en múltiples lugares, violando el principio. El diseño propone eliminarlos y que todos consuman de Moderno Pay cuando la integración esté implementada.

**Conclusión**: El principio está validado y es esencial para evitar la duplicación de información comercial.

---

### 2.4. Relación entre Productos, Planes, Precios y Modalidades

**Estado**: ⚠️ DEFINIDO EN DOCUMENTOS, ❌ SIN CONEXIÓN EN EL CÓDIGO

**Definida en**: `PLAN_UNIFICACION_COMERCIAL.md`, `MATRIZ_COMERCIAL_MODERNO_PAY.md`, `AUDITORIA_MODERNO_PAY.md`

**Falta en el código**:
- No existe mapeo formal producto-plan
- Los precios no vienen de una fuente central
- Las modalidades no están tipadas en un solo lugar
- Cada producto "hace su propia lógica" de precios

**Mapa de dependencias actual**:
- `products.ts`: catálogo, sin conexión a planes
- `pricing/page.tsx`: 8 precios hardcodeados
- `grids por categoría`: precios hardcodeados independientes
- `pay.moderno.com.ar`: autoridad sin planes definidos
- `moderno.com.ar`: grid con precios hardcodeados
- `Cada producto`: funcionalidad operativa, sin vinculación comercial

**Conclusión**: El modelo CommercialPlan cubre todas las necesidades teóricas, pero requiere implementación para conectar con el código existente. La desconexión es el problema que el Sprint 0 valida y documenta.

---

### 2.5. Relación entre Usuarios, Organizaciones y Entitlements

**Estado**: ✅ PARTEMENTE IMPLEMENTADA EN SUPABASE, ❌ SIN CONEXIÓN COMERCIAL

**Evidencia en schema.sql**:
- `global_users`, `global_profiles`: identidad central
- `user_product_entitlements`: permisos por usuario y producto
- `billing_invoices`: historial de pagos
- `software_licenses`: licencias lifetime

**Funciones RPC existentes**:
- `activate_free_entitlement`: solo productos gratuitos
- `admin_grant_product_tier`: SuperAdmin puede otorgar beneficios
- `activate_license_key`: licencias AI Cleaner Pro
- `admin_set_user_status`: suspender/reactivar usuarios

**Falta**:
- Pago exitoso → entitlement automática (no existe)
- Estados de suscripción no documentados en flujo
- Renovación/cancelación automática no implementada
- Expiración y revocación no definida

**Lo que SÍ funciona**:
- Registro inicial asigna free tier automáticamente
- SuperAdmin puede gestionar manualmente
- Usuarios ven sus entitlements (RLS)
- Licencias lifetime tienen propio mecanismo

**Conclusión**: La infraestructura técnica existe pero no está conectada al flujo comercial actual (hardcodeado). No es necesario crear nuevos sistemas en Sprint 0.

---

### 2.5. Compatibilidad con Arquitectura Actual de Supabase

**Estado**: ✅ COMPATIBLE, SIN MODIFICACIONES ESTRUCTURALES NECESARIAS

**Compatibilidad confirmada**:
- `user_product_entitlements` table: soporta campos necesarios
- `billing_invoices` table: estructura compatible
- `software_licenses` table: soporta licencias lifetime
- RLS policies: diseñadas para multi-tenant, reutilizables
- Triggers existentes: `handle_new_user_registration`, `trigger_audit_billing_invoices`

**No se requiere**:
- Crear nuevas tablas
- Modificar RLS policies
- Agregar campos nuevos a tablas (los 11 campos son TypeScript, no BD)

**Conclusión**: La arquitectura Supabase existente soporta el modelo comercial propuesto sin modificaciones estructurales. Lo que falta es la integración entre el frontend hardcodeado y estos recursos.

---

### 2.7. Dependencias entre Aplicaciones y Dominios

**Estado**: ✅ DOCUMENTADA, ❌ SIN ACoplamiento CENTRALIZADO

**Dependencias validadas**:

| Aplicación/Dominio | Dependencia | Estado |
|---|---|---|
| `packages/config/products.ts` | 13 productos con `isActiveByDefault` | ✅ Fuente de verdad, sin modificar |
| `apps/admin` (pricing/grids) | Precios hardcodeados en JSX | ❌ Necesita consumir catálogo central |
| `packages/product-registry/index.ts` | Registro enriquecido | ✅ Funciona, estados mezclados |
| `packages/dashboard/index.ts` | Cálculo hardcodeado de costos | ❌ `cost = tier === "enterprise" ? 49 : tier === "pro" ? 19 : 9` |
| `packages/billing/index.ts` | Interfaces sin consumo real | ✅ Definidas |
| `packages/api-client/index.js` | Cliente HTTP genérico | ❌ Sin rutas comerciales |
| `moderno.com.ar` / `#ecosistema` | Grid de cards | ❌ Hardcodeados |
| `pay.moderno.com.ar` | Autoridad designada | ✅ Documentado, sin planes técnicamente |
| `factory.moderno.com.ar` | No implementado | ❌ Pendiente Fase B |
| Subdominios individuales | Precios en landing | ❌ Hardcodeados o sin consistencia |

**Conclusión**: Las dependencias están documentadas y validadas. Carecen de un punto de acoplamiento central, que el diseño propuesto (archivo `commercial-plans.ts` + consumo en frontend) tiene como objetivo lograr. **Este punto de acoplamiento NO se creará en Sprint 0**.

---

## 3. VALIDACIÓN DE COMMERCIALPLAN

### 3.1. Veredicto Final

| Aspecto | Veredicto | Justificación |
|---|---|---|
| **Aprobación global** | ✅ APROBADO | Los 11 campos cubren todas las necesidades identificadas |
| **Crítico: `modality`** | ⚠️ OBLIGATORIO | Evita forzar todos los productos a suscripciones mensuales |
| **Compatible con Supabase** | ✅ COMPATIBLE | `entitlementTier` mapea a `user_product_entitlements.tier` existente |
| **Requiere definición previa** | ⚠️ PENDIENTE | `currency` (USD/ARS + tipo de cambio) y `modality` antes de crear el archivo |

**Veredicto técnico**: El modelo CommercialPlan está **APROBADO** técnicamente. Sus 11 campos son suficientes para cubrir SaaS recurrente, pago único/lifetime, servicios por cotización, desarrollo a medida y consultoría, sinforzar todas las suscripciones mensuales.

### 3.2. Análisis por Campos

| Campo | Tipo | Validación | Observación |
|---|---|---|---|
| `id` | string | ✅ Aprobado | Identificador único; no confundir con `id` de `products.ts` |
| `productId` | string | ✅ Aprobado | FK a `products.ts` `id`; un producto → muchos planes |
| `name` | string | ✅ Aprobado | Igual en todos los dominios; usado en CTA y grids |
| `description` | string | ✅ Aprobado | Máx. 200 chars; diferencia funcionalidades comerciales vs. técnicas |
| `priceUsdMonthly` | number | ✅ Aprobado | ≥ 0; `0` = gratuito o lifetime; relacionado con `priceUsdAnnual` con descuento |
| `priceUsdAnnual` | number | ✅ Aprobado | ≥ `priceUsdMonthly` (con descuento lógico) |
| `currency` | `'USD' \| 'ARS'` | ⚠️ PENDIENTE | **Define tipo de cambio oficial antes de crear archivo** |
| `periodicity` | enum | ✅ Aprobado | `'monthly' \| 'annual' \| 'one-time'`; `one-time` para lifetime |
| `modality` | enum | ⚠️ **CRÍTICO** | **'`saas' \| 'one-time' \| 'custom' \| 'consultancy'`**. El campo más importante para noforzar suscripciones mensuales |
| `limits` | object opcional | ✅ Aprobado | `users`, `storageGB`, `transactionsPerMonth`; some planes pueden omitirlo |
| `features` | string[] | ✅ Aprobado | Array de funcionalidades incluidas; diferencia un plan de otro |
| `status` | enum | ✅ Aprobado | `'active' \| 'inactive' \| 'coming_soon' \| 'private_beta'`; coherencia con `products.ts` responsabilidad del flujo de trabajo |
| `entitlementTier` | enum | ✅ Aprobado | `'free' \| 'pro' \| 'enterprise'`; mapea a `user_product_entitlements.tier` en Supabase; considerar free tier inicial automático |

### 3.2. Decisión sobre `commercial-plans.ts`

**Decisión SPRINT 0**: **POSPONER la creación** del archivo `packages/config/commercial-plans.ts` para el Sprint 1.

**Justificación**:
1. Sprint 0 es de validación, no implementación
2. Tres decisiones críticas pendientes: tipo cambio USD/ARS, planes iniciales, estructura organizativa
3. El diseño ya está documentado en `MODELO_DATOS_COMERCIAL_PROPUESTO.md`
4. Sprint 1 está condicionado a la aprobación del Sprint 0

**Decisión final**: Aprobar el diseño, posponer la creación del archivo. El modelo queda listo en `MODELO_DATOS_COMERCIAL_PROPUESTO.md` para implementación en Sprint 1.

---

## 4. VALIDACIÓN DE PRECIOS

### 4.1. Ocho Precios Hardcodeados Identificados

| N° | Producto | Moneda | Periodicidad | Modalidad |
|---|---|---|---|---|
| 1 | Suite Bundle | USD | monthly/annual | Bundle |
| 2 | Cloud Individual | USD | monthly/annual | SaaS |
| 3 | Cloud Family | USD | monthly/annual | SaaS |
| 4 | Cloud Pro Studio | USD | monthly/annual | SaaS |
| 5 | Play VIP Pass | USD | monthly/annual | SaaS |
| 6 | Access Consorcios | USD | monthly/annual | SaaS |
| 7 | AI Cleaner Pro | USD | one-time | Lifetime |
| 8 | AI Cleaner Studio | USD | annual | SaaS |

**Confirmado**: Todos son literales en JSX en `pricing/page.tsx`, ninguno proviene de una fuente central. **No he modificado ningún precio**. Solo identifiqué y catalogué.

### 4.2. Posible Duplicación

**Confirmado**: Todos los precios están independientes en `pricing/page.tsx`. Si cambia uno, hay que recordar actualizar los demás. Esto es exactamente la duplicación que la auditoría buscaba prevenir.

**Acción**: Documentado para fase de migración futura. En Sprint 0, solo validé e identificó.

---

## 5. VALIDACIÓN DE ENTITLEMENTS

### 5.1. Flujo Actual (SIN modificaciones)

| Componente | Estado | Observación |
|---|---|---|
| **Moderno ID → Registro automático** | ✅ Funciona | Trigger asigna free tier a todos los productos con `has_free_tier = TRUE` |
| **Pago → Entitlement** | ❌ No automático | No hay función/RPC que conecte pago con `user_product_entitlements` |
| **Estados suscripción** | ❌ No documentados | `billing_invoices.status` existe pero no se usa para actualizar entitlements |
| **SuperAdmin gestiona** | ✅ Funciona | `admin_grant_product_tier` y `admin_set_user_status` operativos |
| **Licencias lifetime** | ✅ Funciona | `activate_license_key` RPC con verificaciones |
| **Usuario ve sus entitlements** | ✅ Funciona | RLS: `USERS CAN READ OWN ENTITLEMENTS` |
| **Free tier inicial** | ✅ Funciona | Al registrarse, free tier automático a productos con `has_free_tier = TRUE` |

### 5.2. ¿Pago Exitoso = Permiso Automático?

**Respuesta**: **NO, por defecto.**

**Explicación**: El pago y el permiso son operaciones separadas hoy. No hay flujo automático de pago → entitlement. El diseño futuro propuesto en los documentos busca conectarlos, pero está pendiente de implementación. **Conclusión para Sprint 0**: Documentado el estado actual, sin implementar cambios.

---

## 6. DECISIÓN SOBRE COMMERCIAL-PLANS.TS

### 6.1. Evaluación en Contexto Arquitectónico

| Aspecto | Evaluación |
|---|---|
| **Arquitectura existente** | `products.ts` (13 productos), `product-registry`, `dashboard` (costos hardcodeados), `billing` (interfaces sin consumo), `api-client` (sin rutas comerciales) |
| **Responsabilidades** | `products`: catálogo y actividad; `product-registry`: metadatos y estados; `dashboard`: vistas usuario (costos hardcodeados); `billing`: estructura de datos; `api-client`: wrapper fetch sin comerciales |
| **Tipado** | TypeScript, schemas no totalmente alineados. El modelo CommercialPlan propone un nuevo tipado necesario. |
| **Dependencias** | `CommercialPlan.productId` → `products.ts` `id`; `CommercialPlan.entitlementTier` → `user_product_entitlements.tier`; `CommercialPlan.modality` → sin correlación en código |
| **Mantenibilidad** | Un solo archivo central mejora mantenimiento frente a 8+ hardcodeados, pero añade un nuevo archivo |
| **Compatibilidad futura con Moderno Pay** | Modelo diseñado con Moderno Pay como autoridad. Permite que Moderno Pay actualice planes/precios sin tocar código de frontend (solo el archivo), pero requiere que alguien actualice ese archivo |

**Veredicto**: El modelo CommercialPlan es la estructura correcta para ser single source of truth, pero su implementación debe ser incremental y opcional en una primera fase.

### 6.2. Decisión del Sprint 0

**Decisión**: **POSPONER la creación** del archivo `packages/config/commercial-plans.ts` para el Sprint 1.

**Justificación**:
1. Sprint 0 es de validación, no implementación
2. Tres decisiones pendientes: tipo cambio USD/ARS, planes iniciales, estructura organizativa
3. El diseño ya está en `MODELO_DATOS_COMERCIAL_PROPUESTO.md`
4. Sprint 1 está condicionado a la aprobación del Sprint 0

**Decisión final**: Aprobar el diseño, posponer la creación del archivo para Sprint 1.

---

## 7. SEGURIDAD Y MIGRACIÓN

| Aspecto | Estado | Requiere Acción |
|---|---|---|
| **RLS existente** | ✅ Bueno | No modificar |
| **Multi-tenant** | ✅ Soportado | Definir si necesita `organization_id` |
| **Integridad relaciones** | ⚠️ Parcial | Faltan triggers automáticas para casos borde |
| **Idempotencia** | ❌ No definida | Documentar, no implementar en Sprint 0 |
| **Consistencia transacciones** | ⚠️ Parcial | Brechas en operaciones compuestas |
| **Rollback** | ✅ Alta | Fácil por diseño (sin cambios prod) |
| **Compatibilidad atrás** | ✅ Mantener | No romper nada existente |
| **Doble cobro/provisión** | ⚠️ Riesgo medio | Documentar, mitigar en fases futuras |

**Rollback**: Alta. No hay modificaciones en producción, rollback trivial.

**Compatibilidad hacia atrás**: 100%. Ningún archivo de producción se modifica en Sprint 0.

**Riesgo doble cobro/provisión**: Medio, documentado y para fases futuras.

---

## 8. ENTREGABLES DEL SPRINT 0

Los 5 entregables se crearán a continuación:

1. `SPRINT_0_VALIDACION_ARQUITECTURA.md` - Validación arquitectónica (este archivo)
2. `CONTRATO_COMERCIAL_MODERNO.md` - Contrato entre Moderno Pay, Moderno ID y productos
3. `VALIDACION_COMMERCIAL_PLAN.md` - Validación detallada del modelo CommercialPlan
4. `MAPA_ENTITLEMENTS_MODERNO.md` - Mapa de flujos de permisos
5. `DECISION_FINAL_ESTRUCTURA_COMERCIAL.md` - Decisión final sobre estructura comercial

**Restricciones cumplidas**:
- ❌ No crear `commercial-plans.ts` en Sprint 0
- ❌ No modificar código de producción
- ❌ No cambiar precios, planes o suscripciones
- ❌ No modificar Moderno Pay
- ❌ No modificar Moderno ID
- ❌ No modificar Supabase, RLS o esquemas
- ❌ No crear endpoints ficticios
- ❌ No ejecutar migraciones
- ❌ No hacer commit, push ni deploy a producción

**Objetivo**: Validar la arquitectura y tomar decisiones informadas para los sprints subsiguientes, dejando la implementación técnica para fases subsiguientes bajo autorización explícita.
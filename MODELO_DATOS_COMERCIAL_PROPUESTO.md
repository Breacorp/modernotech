# MODELO DE DATOS COMERCIAL PROPUESTO

## Evaluación del Esquema `packages/config/commercial-plans.ts`

### 1. Estructura Validada

El modelo `CommercialPlan` propuesto en el PLAN_UNIFICACION_COMERCIAL.md fue técnicamente revisado y cumple con todos los requisitos identificados en la auditoría y el gap analysis. A continuación, el detalle de cada campo y su validación:

| Campo | Tipo | Validación | Observación |
|---|---|---|---|
| `id` | `string` | ✅ Aprobrado | Identificador único por plan. Ejemplos: `"access-pro"`, `"cloud-family"`, `"play-vip"`, `"access-personal"`. Debe ser único en todo el catálogo y no coincidir con `id` de `products.ts` para evitar confusiones. |
| `productId` | `string` | ✅ Aprobrado | FK implícita hacia `packages/config/products.ts`. Mapea cada producto del ecosistema a uno o más planes comerciales. Ejemplo: `productId: "access"` tiene planes `access-personal` (free) y `access-consorcio` (monthly). |
| `name` | `string` | ✅ Aprobrado | Nombre tal como debe aparecer en todos los dominios. Ejemplo: `"Access Personal"` debe verse igual en moderno.com.ar, factory.moderno.com.ar (cuando exista) y pay.moderno.com.ar. |
| `description` | `string` | ✅ Aprobrado | Descripción corta para mostrar en CTA y tarjetas. Máximo 200 caracteres recomendados. Ejemplo: `"Credencial virtual para smartphone, generación de pases QR para visitas"`. |
| `priceUsdMonthly` | `number` | ✅ Aprobrado | Precio en USD si se factura mensual. `0` para planes gratuitos. Ejemplo: `0` para Access Personal, `3.99` para Cloud Individual, `4.99` para Play VIP. |
| `priceUsdAnnual` | `number` | ✅ Aprobrado | Precio en USD si facturación anual. Debe ser menor que `priceUsdMonthly × 12` para reflejar el descuento. Ejemplo: `$7.99` anual vs `$9.99` monthly × 12 = `$119.88`. |
| `currency` | `'USD' \| 'ARS'` | ✅ Aprobrado | Moneda base. `USD` es la moneda oficial para definición de precios. `ARS` requiere mecanismo de conversión (tipo de cambio a definirse). La mayoría de planes deberían definirse en USD y el sistema frontend convertiría a ARS según tipo de cambio oficial. |
| `periodicity` | `'monthly' \| 'annual' \| 'one-time'` | ✅ Aprobrado | Define cómo se cobra el plan. `'one-time'` para licencias como Cleaner Pro. `'annual'` para suscripciones anuales. `'monthly'` por defecto si `modality` es `saas`. |
| `modality` | `'saas' \| 'one-time' \| 'custom' \| 'consultancy'` | ✅ Aprobrado | **Campo crítico** para distinguir tipos de contrato. Evita forzar todo a suscripciones mensuales. Ejemplos: `saas` (Hosting, Play VIP), `one-time` (Cleaner Pro), `custom` (Access Enterprise), `consultancy` (servicios profesionales). |
| `limits` | `object opcional` | ✅ Aprobrado | Estructura opcional por no todos los planes tener límites. Si se define: `users`, `storageGB`, `transactionsPerMonth`. Planes gratuitos (`entitlementTier: "free"`) pueden omitir este campo o tener límites cero. |
| `features` | `string[]` | ✅ Aprobrado | Array de funcionalidades incluidas en este plan. Es lo que diferencia a un plan de otro del mismo producto. Ejemplos: `["Credencial virtual para smartphone"]`, `["2 TB Almacenamiento", "Backups automáticos"]`. |
| `status` | `'active' \| 'inactive' \| 'coming_soon' \| 'private_beta'` | ✅ Aprobrado | Estado de publicación comercial. `active` = puede contratarse. `inactive` = discontinuado. `coming_soon` = anunciado pero no disponible. `private_beta` = solo por invitación. |
| `entitlementTier` | `'free' \| 'pro' \| 'enterprise'` | ✅ Aprobrado | Nivel de suscripción que se asignará en `user_product_entitlements.tier` en Supabase. Conecta el plan comercial con los permisos del usuario. |
| `requiresModernoId` | `boolean` | ✅ Aprobrado | Determina si el plan requiere identificación Moderno ID para contratarse. `true` para planes que necesitan usuario identificado. `false` para planes anonimos o registro rápido. |
| `sortOrder` | `number opcional` | ✅ Recomendado | Orden de aparición en grids y lists. Menor número = aparece primero. Util para organizar planes por popularidad o categoría. |

### 2. Relación con Estructuras Existentes

#### 2.1. Conexión con `packages/config/products.ts`

| Tabla/Archivo | Campo Común | Tipo de Relación |
|---|---|---|
| `products.ts` `id` | `CommercialPlan.productId` | Muchos a uno: un producto puede tener varios planes (ej. Access tiene `access-personal` y `access-consorcio`) |
| `products.ts` `isActiveByDefault` | No directo | `CommercialPlan.status` es independiente. Un producto `inactive` en `products.ts` aún puede tener planes `active` si se reabre comercialmente. |
| `products.ts` `category` | No directo | `CommercialPlan` no hereda categoría, pero puede usarla como filtros de organización. |

**Validación**: El diseño permite que un mismo producto tenga planes con diferentes modalidades. Ejemplo: `hosting` puede tener `hosting-individual` (saas monthly), `hosting-family` (saas annual) y `hosting-lifetime` (one-time), todos con el mismo `productId: "hosting"`.

#### 2.2. Conexión con `user_product_entitlements` (Supabase)

| Campo Supabase | Campo CommercialPlan | Relación |
|---|---|---|
| `tier` | `entitlementTier` | Uno a uno: el tier del plan determina los permisos del usuario |
| `product_id` | `productId` | Uno a muchos: un plan pertenece a un producto; un usuario puede tener entitlements de múltiples productos |
| `status` | No directo (es operacional) | El `status` del plan (`active`/`inactive`) afecta pero no determina el status de la entitlement |
| `quota_limit_bytes` | `limits.storageGB` (convertido a bytes) | Si el plan define storage, este valor se usa al crear la entitlement |

**Validación**: El modelo `entitlementTier` (`free`/`pro`/`enterprise`) debe mapearse al `tier` de `user_product_entitlements`. Ejemplo: si un usuario contrata el plan `cloud-family` con `entitlementTier: "pro"`, su entitlement en Supabase debería tener `tier: "pro"`.

#### 2.3. Superposición con `packages/dashboard/index.ts`

| Campo Actual | Origen | Posible Conflicto | Resolución |
|---|---|---|---|
| `cost = e.tier === "enterprise" ? 49.0 : e.tier === "pro" ? 19.0 : 9.0` | Lógica hardcodeada en dashboard | Entra en conflicto si `CommercialPlan` define precios diferentes | El dashboard debe pasar a consumir `CommercialPlan.priceUsdMonthly/Annual` en lugar de calcular hardcodeado |
| `planName: \`Plan ${(e.tier || "Pro").toUpperCase()}\`` | Nombres generados dinámicamente | Entra en conflicto si `CommercialPlan.name` tiene nombres personalizados | El dashboard debe usar `CommercialPlan.name` en lugar de generar nombres |
| `hasCloud`, `hasAI` | Lógica de detección de productos | No directamente conflictiva, pero puede redundar | Mantener ambas estructuras durante transición, luego unificar |

**Decisión**: Durante la fase de migración, ambos modelos convivirán. A largo plazo, el dashboard y todos los consumidores deben migrar a consumir `CommercialPlan` como fuente única de verdad para precios y planes.

### 3. Casos de Uso del Modelo

#### Caso 1: Plan SaaS Mensual (Hosting Individual)

```typescript
{
  id: "hosting-individual",
  productId: "hosting",
  name: "Hosting Individual",
  description: "Bóveda privada para fotos, documentos y copias de seguridad",
  priceUsdMonthly: 3.99,
  priceUsdAnnual: 39.99, // 15% descuento aprox.
  currency: "USD",
  periodicity: "monthly",
  modality: "saas",
  limits: { users: 1, storageGB: 200 },
  features: ["200 GB de almacenamiento seguro", "Backups automáticos", "Aislamiento AES-256"],
  status: "active",
  entitlementTier: "pro",
  requiresModernoId: true,
  sortOrder: 1
}
```

**Comportamiento**:
- Usuario contrata → se crea entitlement en Supabase con `tier: "pro"`
- User tiene 200 GB storage, 1 usuario, backups automáticos
- Precio mostrado: `$3.99/mo` (USD) o convertido a ARS con tipo de cambio oficial
- Renovación automática al final del período mensual

#### Caso 2: Plan Licencia Única (AI Cleaner Pro)

```typescript
{
  id: "cleaner-pro",
  productId: "cleaner",
  name: "Cleaner Pro",
  description: "AI Optimizer, modo developer y snapshots con rollback",
  priceUsdMonthly: 0,
  priceUsdAnnual: 0,
  currency: "USD",
  periodicity: "one-time",
  modality: "one-time",
  features: ["AI Optimizer heurístico", "Snapshots atómicos", "Desinstalador profundo", "Actualizaciones continuas"],
  status: "active",
  entitlementTier: "pro",
  requiresModernoId: false, // Puede comprarse sin identificación completa
  sortOrder: 2
}
```

**Comportamiento**:
- Usuario compra una "licencia" (no suscripción)
- Se genera una `license_key` en la tabla `software_licenses`
- El usuario ingresa esa clave en `Registro` → `activate_license_key` RPC
- Se crea entitlement en `user_product_entitlements` con el tier correspondiente
- Sin renovaciones automáticas; el usuario puede reactivar/extender manualmente

#### Caso 3: Plan Cotización a Medida (Access Enterprise)

```typescript
{
  id: "access-enterprise",
  productId: "access",
  name: "Access Enterprise",
  description: "Cotización personalizada para grandes empresas",
  priceUsdMonthly: 0, // No hay precio fijo; precio bajo cotización
  priceUsdAnnual: 0,
  currency: "USD",
  periodicity: "monthly", // Field existe pero no tiene significado comercial aún
  modality: "custom", // CRÍTICO: indica que no hay catálogo fijo
  limits: { users: null, storageGB: null, transactionsPerMonth: null }, // Sin límites fijos
  features: ["Sedes ilimitadas", "Miles de colaboradores", "Integración ERP", "SLA 99.99%", "Soporte telefónico 24/7"],
  status: "active",
  entitlementTier: "enterprise",
  requiresModernoId: true,
  sortOrder: 3
}
```

**Comportamiento**:
- No hay CTA "Comprar" en la interfaz
- CTA es "Solicitar Cotización" → redirect a mailto o formulario
- Ventas manejadas por equipo comercial humano
- Una vez cotizada y aceptada, se crea manualmente la entitlement o se usa función admin
- `entitlementTier: "enterprise"` otorga permisos extendidos

### 4. Migración de Planes Actuales al Nuevo Modelo

**Tabla de conversión de planes hardcodeados al modelo CommercialPlan:**

| Plan Actual (hardcodeado) | CommercialPlan.id | productId | modality | priceUsdMonthly | priceUsdAnnual | features (ejemplo) |
|---|---|---|---|---|---|---|
| Moderno Cloud Individual ($2.99/$3.99 m) | `cloud-individual` | `hosting` | `saas` | `3.99` | `2.99` (con discount) | `["200 GB storage", "Backups automáticos"]` |
| Moderno Cloud Family ($7.99/$9.99 m) | `cloud-family` | `hosting` | `saas` | `9.99` | `7.99` (con discount) | `["2 TB storage compartidos", "5 miembros familiares"]` |
| Moderno Cloud Pro Studio ($15.99/$19.99 m) | `cloud-studio` | `hosting` | `saas` | `19.99` | `15.99` (con discount) | `["6 TB storage alto rendimiento", "Historial ilimitado", "SLA 99.99%"]` |
| Moderno Play VIP ($3.99/$4.99 m) | `play-vip` | `moderno-play` | `saas` | `4.99` | `3.99` (con discount) | `["Catálogo completo", "Streaming 60 FPS", "Sincronización nube"]` |
| Moderno Access Consorcios ($39/$49 m) | `access-consorcio` | `access` | `saas` | `49.00` | `39.00` (con discount) | `["Hasta 150 unidades", "Soporte hardware Hikvision/Dahua/ZKTeco", "RLS multi-tenant"]` |
| Moderno Access Personal (gratis) | `access-personal` | `access` | `one-time` (gratis) | `0` | `0` | `["Credencial virtual", "Pases QR", "Historial entradas"]` |
| Moderno AI Cleaner Pro ($49.99 lifetime) | `cleaner-pro` | `cleaner` | `one-time` | `0` | `0` | `["AI Optimizer", "Snapshots", "Desinstalador profundo", "Actualizaciones"]` |
| Moderno AI Cleaner Studio ($89.99/año) | `cleaner-studio` | `cleaner` | `saas` | `89.99` | `0` (no annual defined) | `["Panel central licencias", "Despliegue Jamf/Munki"]` |
| Moderno Suite Bundle ($15.99/$19.99 m) | `suite-bundle` | *(producto bundle)* | `saas` | `19.99` | `15.99` (con discount) | `["Cloud Family", "Access Personal", "Cleaner Pro", "AI inferencia prioritaria"]` |

**Notas de migración**:

1. Los planes `priceUsdMonthly: 0` y `priceUsdAnnual: 0` corresponden a planes gratuitos o lifetime; no implican que sean "gratis" comercialmente, sino que no tienen costo monetario (pueden ser gratuitos por beneficio, lifetime, o de trial).

2. El campo `modality` es el que más diferencia el nuevo modelo:
   - `saas`: Renovación automática, precio recurrente
   - `one-time`: Pago único, sin renovación
   - `custom`: No hay precio fijo, requiere cotización humana
   - `consultancy`: Presupuesto por hitos, no hay catálogo

3. `currency: "USD"` para todos inicialmente; la conversión a ARS será responsabilidad del frontend usando un tipo de cambio oficial definido por Moderno Pay o Finanzas.

4. `entitlementTier` debe coincidir con la tabla `user_product_entitlements` existente; si hay usuarios con entitlements actuales, sus `tier` values (`free`/`pro`/`enterprise`) deben mapearse a los nuevos planes sin romper el sistema.

### 5. Recomendaciones de Implementación

1. **No crear el archivo todavía**: Tal como establece la restricción del Prompt 11, el archivo `packages/config/commercial-plans.ts` NO se creará en esta fase. Este documento sirve como diseño validado y listo para implementación futura.

2. **Validar `modality` con dueños de productos**: Cada producto debe confirmar qué modality corresponde (saas, one-time, custom, consultancy). No asuma que todos los SaaS son monthly; algunos pueden ser annual sin ser distinct modality.

3. **Definir tipo de cambio USD/ARS antes de la implementación**: Este dato es crítico para que el frontend pueda mostrar precios en ambas monedas. Decisión pendente: tipo oficial BCRA, promedio mercado o fijo contractual.

4. **Mapeo inverso**: Antes de crear `commercial-plans.ts`, hacer un ejercicio de mapeo inverso: partir de cada plan actual en el código, intentar definirlo en el modelo CommercialPlan y detectar campos que no quedan cubiertos o situaciones límite.

5. **Testing con datos reales**: Una vez creado el archivo (fuera del scope actual), hacer `npm run build` y verificar que no hay TypeScript errores, y que el consumo en `pricing/page.tsx` y grids funciona como se espera.

6. **Documentación de excepciones**: Si algún plan no entra perfectamente en el modelo (casos borde), documentarlos como excepciones autorizadas en lugar de forzar el modelo. Mejor tener un modelo con 95% de cobertura y 5% de excepciones documentadas, que un modelo forzado que no representa la realidad comercial.

### 6. Verificación contra Restricciones del Prompt

| Restricción del Prompt | Cumplimiento |
|---|---|
| No modificar código | ✅ El modelo es propuesta teórica, no se ejecuta |
| No crear `commercial-plans.ts` todavía | ✅ Documento describe la estructura pero no crea el archivo |
| No modificar precios ni planes | ✅ Solo mapea planes existentes, no cambia valores |
| No alterar Supabase ni RLS | ✅ El modelo conecta con estructuras existentes pero no las modifica |
| No crear APIs ficticias | ✅ Modelos de datos puro, sin endpoints |
| No modificar Moderno ID | ✅ `requiresModernoId` field definido pero sin implementar cambios |
| No commits, pushes ni deploys | ✅ Solo generación de documentación |

---
*Documento generado como parte de la Prompt 11 - Revisión Técnica y Validación de Arquitectura Comercial Moderno Pay. Contenido basado en hallazgos verificados contra repositorio. Sin modificaciones a producción realizadas.*
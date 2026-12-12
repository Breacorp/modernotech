# CONTRATO COMERCIAL MODERNO

## 1. Partes y Fecha

**Fecha**: Sprint 0 - Validación Final de Arquitectura Comercial  
**Partes**: Propietario del proyecto, Área Comercial (Moderno Pay), Equipo Técnico, Equipo de Frontend

## 2. Propósito

Establecer los acuerdos y definiciones técnicas y comerciales derivadas de la validación del Sprint 0, sin modificar código ni estructuras de producción. Este documento sirve como base para el Sprint 1 y posteriores.

## 3. Autoridades y Responsabilidades

| Rol | Responsabilidad | Ámbito |
|---|---|---|
| **Moderno Pay** | Autoridad de información comercial (precios, planes, modalidades, condiciones) | Definición y actualización de catálogo comercial |
| **Moderno ID** | Autoridad de identidad y autenticación | SSO, registro de usuarios, JWT asimétrico |
| **Equipo Técnico** | Implementación de la arquitectura validada | Creación de `commercial-plans.ts` en Sprint 1, integraciones, feature flags |
| **Equipo de Frontend** | Consumo del catálogo comercial en interfaces | Pricing page, grids, páginas de producto, feature flag strategy |
| **Propietario del Proyecto** | Aprobación de decisiones arquitectónicas | Off-sign off en diseños, priorización de sprints, tipos de cambio |

## 4. Definición del Contrato

### 4.1. Single Source of Truth

- **Fuente única**: `packages/config/commercial-plans.ts` (a crear en Sprint 1)
- **Vigencia**: Una vez creado y aprobado en Sprint 1
- **Transición**: Período de convivencia con hardcodeados mediante feature flag (ver Sección 5)

### 4.2. Modalidades Comerciales (SIN FORZAR SUSCRIPCIONES)

| Modalidad | Descripción | Productos Ejemplo |
|---|---|---|
| **SaaS** | Suscripción mensual/anual, renovación automática | Hosting, Play VIP, Access Consorcios |
| **One-time / Lifetime** | Pago único, sin renovaciones automáticas | AI Cleaner Pro |
| **Custom / Cotización** | Cada proyecto único, presupuesto y hitos | Access Enterprise, desarrollo a medida |
| **Consultoría** | Budget inicial, hitos, pagos parciales | Servicios profesionales |

**Restricción**: No todos los servicios deben venderse mediante suscripción mensual. Cada modalidad tiene su propio esquema de precios y facturación.

### 4.3. Estructura del Plan CommercialPlan (Validado en Sprint 0)

Los 11 campos obligatorios/condicionales:

| Campo | Tipo | Obligatorio | Observación |
|---|---|---|---|
| `id` | string | ✅ Sí | Identificador único |
| `productId` | string | ✅ Sí | FK a `packages/config/products.ts` |
| `name` | string | ✅ Sí | Igual en todos los dominios |
| `description` | string | ✅ Recomendado | Descripción corta para CTA |
| `priceUsdMonthly` | number | ✅ Sí | Precio USD mensual |
| `priceUsdAnnual` | number | ✅ Recomendado | Precio USD anual con descuento |
| `currency` | `'USD' \| 'ARS'` | ⚠️ Condicional | **Definir tipo de cambio oficial antes de Sprint 1** |
| `periodicity` | `'monthly' \| 'annual' \| 'one-time'` | ✅ Sí | Define flujo de facturación |
| `modality` | `'saas' \| 'one-time' \| 'custom' \| 'consultancy'` | ✅ **CRÍTICO** | No forzar todas suscripciones mensuales |
| `limits` | object opcional | Opcional | `users`, `storageGB`, `transactionsPerMonth` |
| `features` | string[] | ✅ Sí | Funcionalidades incluidas en el plan |
| `status` | `'active' \| 'inactive' \| 'coming_soon' \| 'private_beta'` | ✅ Sí | Estado publicación |
| `entitlementTier` | `'free' \| 'pro' \| 'enterprise'` | ✅ Sí | Mapea a `user_product_entitlements.tier` Supabase |

### 4.4. Relación con Moderno ID y Entitlements

- **Free tier automático**: Al registrarse, trigger asigna free tier a todos los productos con `has_free_tier = TRUE` en `user_product_entitlements`
- **Pago → Entitlement**: Hoy no hay conexión automática. El diseño futuro (Sprint 1+) considera conectar `billing_invoices.stated = 'paid'` con creación/actualización de `user_product_entitlements`
- **`entitlementTier`**: Mapea directamente al `tier` de la tabla Supabase. El valor inicial para todos los nuevos usuarios es `free`
- **Modalidad y entitlement**: `modality: 'saas'` típicamente tiene `entitlementTier: 'pro'` o `'enterprise'` según el plan; `modality: 'one-time'` (licencia lifetime) también puede tener `entitlementTier: 'pro'` pero sin renovaciones

### 4.5. Tipos de Cambio USD/ARS

**Pendiente definirse en Sprint 0 / definirse antes de Sprint 1**:

- Opción A: Tipo oficial BCRA (más estable, pero puede atrasarse)
- Opción B: Promedio mercado (más reflectivo, pero más volátil)
- Opción C: Fijo contractual (definido por acuerdo comercial)

**Decisión pendente**: El tipo de cambio afecta la conversión de todos los precios mostrados en ARS. Se deberá documentar y aprobar antes de la creación de `commercial-plans.ts`.

### 4.5. Feature Flag Strategy (SIN EJECUTAR)

Estados posibles (documentación para Sprint 1):

| Estado | Descripción |
|---|---|
| `'legacy'` | Precios hardcodeados actuales. Sin consumo de `commercial-plans.ts`. |
| `'new-catalog'` | Todos los precios vienen de `COMMERCIAL_PLANS`. Los hardcodeados son ignorados. |
| `'hybrid'` | Período de transición: algunos precios del catálogo, otros hardcodeados. |

### 4.6. Restricciones del Contrato

- ❌ No crear `commercial-plans.ts` en Sprint 0 (pendiente para Sprint 1)
- ❌ No modificar código de producción en Sprint 0
- ❌ No cambiar precios, planes o suscripciones en producción
- ❌ No modificar Moderno Pay, Moderno ID ni Supabase en Sprint 0
- ❌ No ejecutar migraciones ni commits/deploys a producción en Sprint 0
- ✅ Documentar decisiones y diseños
- ✅ Validar arquitectura y compatibilidades
- ✅ Definir tipo de cambio USD/ARS
- ✅ Priorizar Sprint 1 y criterios de aceptación

## 5. Firmas de Aceptación

| Rol | Firma | Fecha |
|---|---|---|
| Propietario del Proyecto | _______________ | _______________ |
| Área Comercial (Moderno Pay) | _______________ | _______________ |
| Equipo Técnico | _______________ | _______________ |
| Equipo de Frontend | _______________ | _______________ |

---

*Este contrato establece los acuerdos alcanzados en el Sprint 0 de validación final de arquitectura comercial Moderno Pay. Sirve como base para la implementación del Sprint 1 y posteriores. Ninguna modificación a producción está autorizada en esta fase.*
# VALIDACIÓN DEL MODELO CommercialPlan

## 1. Veredicto Final

| Aspecto | Veredicto | Justificación |
|---|---|---|
| **Aprobación global** | ✅ APROBADO | Los 11 campos cubren todas las necesidades identificadas |
| **Crítico: `modality`** | ⚠️ OBLIGATORIO | Evita forzar todos los productos a suscripciones mensuales |
| **Compatible con Supabase** | ✅ COMPATIBLE | `entitlementTier` mapea a `user_product_entitlements.tier` existente |
| **Requiere definición previa** | ⚠️ PENDIENTE | `currency` (USD/ARS + tipo de cambio) y `modality` antes de crear archivo |

**Veredicto técnico**: El modelo CommercialPlan está **APROBADO** técnicamente. Sus 11 campos son suficientes para cubrir SaaS recurrente, pago único/lifetime, servicios por cotización, desarrollo a medida y consultoría, sinforzar todas las suscripciones mensuales.

## 2. Análisis por Campos

| Campo | Tipo | Validación | Observación |
|---|---|---|---|
| `id` | string | ✅ Aprobado | Identificador único; no confundir con `id` de `products.ts` |
| `productId` | string | ✅ Aprobado | FK a `packages/config/products.ts` `id`; un producto → muchos planes |
| `name` | string | ✅ Aprobado | Igual en todos los dominios; usado en CTA, grids, pricing |
| `description` | string | ✅ Aprobado | Máx. 200 chars; diferencia funcionalidades comerciales vs. técnicas |
| `priceUsdMonthly` | number | ✅ Aprobado | ≥ 0; `0` = gratuito o lifetime; relacionado con `priceUsdAnnual` con descuento |
| `priceUsdAnnual` | number | ✅ Aprobado | ≥ `priceUsdMonthly` (con descuento lógico) |
| `currency` | `'USD' \| 'ARS'` | ⚠️ PENDIENTE | **Define tipo de cambio oficial antes de crear archivo** |
| `periodicity` | `'monthly' \| 'annual' \| 'one-time'` | ✅ Aprobado | `'one-time'` para lifetime, sin renovaciones |
| `modality` | `'saas' \| 'one-time' \| 'custom' \| 'consultancy'` | ⚠️ **CRÍTICO** | **'`saas' \| 'one-time' \| 'custom' \| 'consultancy'`**. El campo más importante para noforzar suscripciones mensuales |
| `limits` | object opcional | ✅ Aprobado | `users`, `storageGB`, `transactionsPerMonth`; algunos planes pueden omitirlo |
| `features` | string[] | ✅ Aprobado | Array de funcionalidades incluidas; diferencia un plan de otro del mismo producto |
| `status` | `'active' \| 'inactive' \| 'coming_soon' \| 'private_beta'` | ✅ Aprobado | Coherencia con estado producto en `products.ts` responsabilidad del flujo de trabajo |
| `entitlementTier` | `'free' \| 'pro' \| 'enterprise'` | ✅ Aprobado | Mapea a `user_product_entitlements.tier` en Supabase; considerar free tier inicial automático |

## 3. Decisión del Sprint 0

**Decisión**: **POSPONER la creación** del archivo `packages/config/commercial-plans.ts` para el Sprint 1.

**Justificación**:
1. Sprint 0 es de validación, no implementación
2. Tres decisiones pendientes: tipo cambio USD/ARS, planes iniciales, estructura organizativa
3. El diseño ya está en `MODELO_DATOS_COMERCIAL_PROPUESTO.md`
4. Sprint 1 está condicionado a la aprobación del Sprint 0

**Decisión final**: Aprobar el diseño, posponer la creación del archivo para Sprint 1.

## 4. Restricciones Cumplidas

- ✅ No crear `commercial-plans.ts` en Sprint 0
- ✅ No modificar código de producción
- ✅ No cambiar precios, planes o suscripciones
- ✅ Validar modelo contra repositorio real
- ✅ Documentar hallazgos y decisiones
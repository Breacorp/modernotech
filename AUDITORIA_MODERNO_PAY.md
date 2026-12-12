# AUDITORÍA DE MODERNO PAY

## 1. Estado Actual

**Moderno Pay** funciona como la autoridad comercial y financiera central del ecosistema, pero su implementación actual presenta brechas críticas entre la definición teórica y la realidad técnica.

### 1.1. Autoridad Comercial Designada
- **Fuente oficial**: `Moderno Pay` debe ser la única fuente de productos, planes, precios, monedas, periodicidad, descuentos y condiciones comerciales
- **Integración con Moderno ID**: `Moderno ID` es la autoridad de identidad y autenticación (separación clara: ID = identidad, Pay = comercial)

### 1.2. Hallazgos de Consistencia

#### 1.2.1. Precios Hardcodeados (NO Centralizados)
Los precios están hardcodeados en la página de `/pricing` y no provienen de una fuente central autorizada:

| Producto/Plan | Precio Mensual (Annual) | Precio Mensual | Fuente |
|---|---|---|---|
| Moderno Suite Bundle | $15.99 (annual) / $19.99 (monthly) | N/A | `apps/admin/src/app/pricing/page.tsx` |
| Moderno Cloud Individual | $2.99 (annual) / $3.99 (monthly) | N/A | `apps/admin/src/app/pricing/page.tsx` |
| Moderno Cloud Family | $7.99 (annual) / $9.99 (monthly) | N/A | `apps/admin/src/app/pricing/page.tsx` |
| Moderno Cloud Pro Studio | $15.99 (annual) / $19.99 (monthly) | N/A | `apps/admin/src/app/pricing/page.tsx` |
| Moderno Play VIP Pass | $3.99 (annual) / $4.99 (monthly) | N/A | `apps/admin/src/app/pricing/page.tsx` |
| Moderno Access Consorcios | $39.00 (annual) / $49.00 (monthly) | N/A | `apps/admin/src/app/pricing/page.tsx` |
| Moderno AI Cleaner Pro | $49.99 (lifetime) | N/A | `apps/admin/src/app/pricing/page.tsx` |
| Moderno AI Cleaner Studio | $89.99/año | N/A | `apps/admin/src/app/pricing/page.tsx` |

**Evidencia**: Precios definidos directamente en componentes JSX, no importados de catálogo central.

#### 1.2.2. Fuentes de Productos Desincronizadas
Tres fuentes distintas con estados inconsistentes:

1. **`packages/config/products.ts`** (13 productos): Estados `isActiveByDefault: true/false`
2. **`apps/admin/src/data/products.ts`** (20 productos): Estados `AVAILABLE | UNAVAILABLE | COMING SOON | PRIVATE BETA`
3. **`apps/admin/src/data/ecosistema.ts`** (17 productos): Estados `disponible | desarrollo | proximamente`

**Conflictos detectados**:
- **Moderno AI** (`ai.moderno.com.ar`): Aparece en multiple sources con estado inconsistente
- **Cinema Studio AI**: Presente en `ecosistema.ts` (desarrollo) y `products.ts` (UNAVAILABLE)
- **Voice AI**: Presente en `ecosistema.ts` (desarrollo) y `products.ts` (UNAVAILABLE)
- **WaTicket**: En `products.ts` (UNAVAILABLE) pero con dominio active en otras fuentes

#### 1.2.3. Faltante: Plan Metadata Centralizado
No existe un esquema unificado de planes con:
- `plan_id` por producto
- `price_id`, `amount`, `currency` por plan
- `periodicity` (monthly/annual/one-time) oficial
- `features` (funcionalidades incluidas) por plan
- `entitlement_tier` (free/pro/enterprise) oficial

**Evidencia**: El paquete `packages/dashboard/index.ts` calcula costos con lógica hardcoded:
```typescript
const cost = e.tier === "enterprise" ? 49.0 : e.tier === "pro" ? 19.0 : 9.0;
```

### 1.3. Circuitos y Capabilities Actuales

| Componente | Estado | Observaciones |
|---|---|---|
| **APIs comerciales** | No verificadas | `packages/api-client/` es un cliente HTTP genérico sin endpoints comerciales definidos |
| **Webhooks de pago** | Por verificar | No hay evidencia de webhooks de notificación de pago |
| **Idempotencia** | Por definir | No definida para operaciones comerciales |
| **Estados de pago** | Por verificar | No hay estados documentados (pending, approved, failed, refunded) |
| **Estados de suscripción** | Por definir | No hay estados documentados (active, cancelled, past_due, trial) |
| **Reintentos** | Por definir | No hay política de reintentos de pago documentada |
| **Autorizaciones** | Por verificar | ¿Quién puede crear suscripciones? No definido |
| **RLS (Row Level Security)** | Documentado | `Supabase RLS` en `user_product_entitlements` (tabla `billing_invoices` con políticas restrictivas) |
| **Trazabilidad** | Por verificar | No hay rastreo completo transacción -> comprobante documentado |

### 1.4. Restricciones Actuales
- No hay API REST/GraphQL oficial para consulta de catálogo comercial
- No hay endpoints para creación de suscripciones
- No hay webhooks de notificación de pago
- Los precios son consistentes entre dominios (todos leen del mismo frontend), pero son hardcodeados, no autorizados desde Moderno Pay
- No hay mecanismo de idempotencia en el flujo actual

### 1.5. Conclusión Parcial
**Moderno Pay está designada como autoridad comercial**, pero:
- ✅ Su autoridad está definida en la `MATRIZ_COMERCIAL_MODERNO_PAY.md`
- ❌ No hay una fuente única de datos (single source of truth) para precios y planes
- ❌ Los precios están hardcodeados en la página pricing, no consumidos de una API central
- ❌ Los estados de producto son inconsistentes entre los three data sources
- ❌ Faltan definiciones formales de planes, precios y periodos
- ⚠️ El circuito comercial está documentado pero no implementado técnicamente
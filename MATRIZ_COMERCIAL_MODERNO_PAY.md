# MATRIZ COMERCIAL MODERNO PAY

## 1. Autoridad Comercial Centralizada

**Moderno Pay** debe ser la autoridad central de los siguientes dominios comerciales:

| Dominio | Responsabilidad |
|---|---|
| Catálogo comercial | Única fuente de productos y planes |
| Planes | Definición oficial de cada plan |
| Precios | Valores autorizados y vigentes |
| Monedas | Unidad de medida (USD u otras autorizadas) |
| Periodicidad | Mensual, anual, trimestral, una sola vez |
| Descuentos autorizados | Qué descuentos se pueden aplicar y bajo qué condiciones |
| Condiciones comerciales | Términos completos de contratación |
| Suscripciones | Gestión de ciclos de renovación |
| Pagos | Procesamiento de transacciones |
| Facturación | Emisión y gestión de comprobantes |
| Entitlements y derechos de acceso | Qué tiene cada plan/tiers |

**Moderno ID** debe ser la autoridad de identidad y autenticación.
- Separación clara de roles: ID = identidad, Pay = comercial

## 2. Consistencia entre Puntos de Venta

**Restricción critical**: Si un cliente ve un plan en:
- moderno.com.ar
- factory.moderno.com.ar (cuando esté implementado)
- access.moderno.com.ar
- cloud.moderno.com.ar
- play.moderno.com.ar

**El nombre, precio, moneda, periodicidad, prestaciones y condiciones deben coincidir con la fuente central correspondiente (Moderno Pay).**

**Prohibido**:
- Copiar precios manualmente en múltiples archivos
- Mantener catálogos duplicados con valores independientes
- Mostrar precios diferentes en diferentes dominios para el mismo plan

## 3. Diferentes Modalidades de Contratación

No todos los servicios deben venderse mediante suscripción mensual. Distinguir:

### 3.1. Productos SaaS (suscripción mensual/anual)
Pueden tener:
- Planes con precio fijo
- Periodicidad (mensual/anual)
- Límites de uso
- Funcionalidades incluidas
- **Ejemplos**: Hosting Premium, Academia Online (posible)

### 3.2. Add-ons
Pueden tener:
- Precio adicional al plan principal
- Requisitos de compatibilidad
- Relación con un plan principal
- **Ejemplo**: Módulos adicionales para Access

### 3.3. Soluciones prediseñadas
Pueden venderse mediante:
- Precio fijo (una sola vez)
- Licencia (por período o perpetua)
- **Modalidad comercial real**: definir por producto

### 3.4. Desarrollo híbrido
Puede requerir:
- Precio de base (instalación/adicción)
- Módulos opcionales
- Personalización (cotización aparte)
- Servicios adicionales

### 3.5. Desarrollo a medida
Debe permitir un circuito de:
- Consulta
- Relevamiento
- **Cotización (única por proyecto, no estándar)**

### 3.6. Consultoría e implementación
Pueden requerir:
- Budget inicial
- Hitos y pagos parciales
- **No necesariamente suscripción mensual**

## 4. Circuitos Comerciales (Flujo Documentado)

**Auditar y documentar el flujo actual** (no implementar, solo auditar):

1. El visitante selecciona un producto o servicio en la landing
2. El sistema obtiene la información comercial autorizada de Moderno Pay
3. El usuario selecciona el plan o modalidad correspondiente
4. Se identifica o registra mediante Moderno ID (cuando corresponda)
5. Se genera la operación comercial en Moderno Pay
6. Se procesa el pago por el mecanismo habilitado
7. Moderno Pay registra el resultado (éxito o fallo)
8. Se registra la suscripción o contratación en el sistema
9. Se emiten los comprobantes correspondientes según la capacidad real
10. Se actualizan los derechos de acceso (entitlements via Supabase RLS)
11. El producto verifica los permisos del usuario
12. El cliente puede consultar su estado comercial en cualquier momento

**Estado actual**: Este circuito debe ser auditado pero **no implementado ficticiamente**. Si Moderno Pay no tiene API o catálogo que permita una integración segura, documentar exactamente qué falta.

## 5. Auditoría de Integración

| Elemento | Estado | Observaciones |
|---|---|---|
| APIs existentes | Por verificar | Revisar si `@moderno/api-client` tiene endpoints comerciales |
| Contratos de datos | Pendiente | Definir schema entre productos y planes |
| Identificadores de productos | Documentado | IDs en `@moderno/config/products.ts` |
| Identificadores de planes | Pendiente | Mapear plan_id por producto |
| Identificadores de precios | Pendiente | price_id, amount, currency por plan |
| Webhooks | Por verificar | ¿Notificaciones de pago? |
| Idempotencia | Por definir | ¿Operaciones idempotentes? |
| Estados de pago | Por verificar | pending, approved, failed, refunded |
| Estados de suscripción | Por definir | active, cancelled, past_due, trial |
| Reintentos | Por definir | Política de reintentos de pago |
| Errores | Por documentar | Manejo de errores en flujo |
| Autorizaciones | Por verificar | ¿Quién puede crear suscripciones? |
| RLS (Row Level Security) | Documentado | Supabase RLS en user_product_entitlements |
| Seguridad | Auditar | Credenciales expuestas? |
| Trazabilidad | Por verificar | Rastreo completo transacción -> comprobante |

## 6. Restricción de Implementación

**En esta etapa (auditoría/diseño), la prioridad es**:

1. Auditar, diseñar y definir la integración
2. Documentar exactamente qué falta para la integración real
3. Presentar propuesta técnica

**No realizar**:
- Migraciones comerciales o financieras en producción
- Activar cobros reales
- Modificar precios en producción
- Crear ni cancelar suscripciones
- Modificar facturación
- Cambiar permisos de clientes
- Modificar webhooks productivos
- Publicar cambios en producción
- Commit ni push sin autorización expresa

**Si Moderno Pay todavía no tiene una API o catálogo que permita una integración segura**:

Documentar exactamente qué faltaría:
- Endpoints de API para consulta de catálogo
- Endpoints para creación de suscripciones
- Webhooks de notificación
- Mapeo de entitlements por producto
- Estados de pago soportados

**No inventar endpoints** ni asumir que una conexión existe porque hay un dominio o un repositorio.

## 7. Propuesta de Estructura de Datos (conceptual, pending validation)

```typescript
// Tipo base de un plan comercial (fuente: Moderno Pay)
interface PlanMetadata {
  id: string;           // Identificador único
  productId: string;    // ID del producto asociado
  name: string;         // Nombre del plan (ej: "Basic", "Pro", "Enterprise")
  price: number;        // Precio en moneda base
  currency: string;     // USD o ARS u otra
  periodicity: 'monthly' | 'annual' | 'one-time';
  limits: {
    users?: number;
    storage?: number;  
    transactions?: number;
    // ... otros límites
  };
  features: string[];   // Funcionalidades incluidas
  status: 'active' | 'inactive' | 'coming_soon' | 'private_beta';
  entitlementTier: 'free' | 'pro' | 'enterprise';
}

// Fuente única: Este tipo (o equivalente) debe definirse una sola vez y ser
// consumido por todos los dominios (moderno.com.ar, factory.moderno.com.ar, product pages).
```

## 8. Estados de Publicación Comercial

| Estado | Descripción | CTA | Precio |
|---|---|---|---|
| Disponible | Plan activo, puede contratarse | ✅ Ver precios y contratar | Fuente Pay |
| Beta pública | Plan en pruebas abiertas | ⚠️ Acceso limitado, precios especiales | Fuente Pay |
| En desarrollo | Plan en construcción | ❌ No disponible para contratación | -- |
| No disponible | Plan discontinuado | ❌ Sin CTA | -- |
| Private Beta | Acceso restringido a seleccionados | ❌ Sin CTA pública | -- (solo por invitación) |

## 9. Mapeo de Productos y Planes Actual

| Producto | Subdominio | Categoría | Estado Actual | Precio Fuente |
|---|---|---|---|---|
| Moderno Access | access.moderno.com.ar | SaaS | Multiple states (conflicting) | Hardcoded in pricing page |
| Moderno Play | play.moderno.com.ar | Gaming | Multiple states (conflicting) | Hardcoded in pricing page |
| Moderno Cloud / Hosting | hosting.moderno.com.ar / host.moderno.com.ar | SaaS | Multiple states (conflicting) | Hardcoded in pricing page |
| Mercatto | mercado/modcatto.moderno.com.ar | Ecom | Multiple states (conflicting) | Hardcoded in pricing page |
| Academia Online | academy.moderno.com.ar | Edu | Multiple states (conflicting) | Hardcoded in pricing page |
| Moderno Pay | pay.moderno.com.ar | Commercial authority | Available | N/A (authority) |
| Moderno Suite Bundle | N/A | Bundle | Hardcoded | $15.99 / $19.99/mes |

## 10. Productos que NO Deben Mostrarse con CTA de Compra

Estos productos aparecen en catálogo/solo con información, pero **sin CTA de compra**:
- Cinema Studio AI (en desarrollo)
- Voice AI (en desarrollo)
- Nova Home (Coming Soon)
- Moderno Style & Tech (Private Beta)
- Moderno Diffusion, Moderno FaceSwap AI (Coming Soon)
- Moderno One (UNAVAILABLE - ERP modular)
- Moderno AI (UNAVAILABLE - IA aplicada)
- WaTicket CRM (UNAVAILABLE)
- Moderno AI Cleaner Pro (UNAVAILABLE)
- Moderno Weather (UNAVAILABLE)
- Academia Online (en products.ts UNAVAILABLE, pero disponible en ecosistema.ts - verificar)

## 11. Fuentes Consultadas

1. `/packages/config/products.ts` - 13 productos con `isActiveByDefault`
2. `/apps/admin/src/data/products.ts` - 20 productos con status AVAILABLE/UNAVAILABLE/COMING SOON/PRIVATE BETA
3. `/apps/admin/src/data/ecosistema.ts` - 17 productos con status disponible/desarrollo/proximamente
4. `/apps/admin/src/app/pricing/page.tsx` - Precios hardcodeados en componentes JSX
5. `/packages/dashboard/index.ts` - Cálculo de costos con lógica hardcoded
6. `/packages/billing/index.ts` - Interfaces de billing plan y history
7. `/packages/product-registry/index.ts` - Registro de productos enriquecido
8. `/packages/api-client/index.ts` - Cliente HTTP genérico sin endpoints comerciales
9. `/packages/auth/src/client.ts` - Funciones activateFreeProduct, deactivateProduct
10. `/packages/database/schema.sql` - Esquema DB con billing_invoices, user_product_entitlements
11. `AUDITORIA_ECOSISTEMA_MODERNO.md` - Inventario de dominios
12. `AUDITORIA_LANDING_ACTUAL.md` - Auditoría landing institucional
13. `AUDITORIA_MODERNO_FACTORY.md` - Auditoría factory
14. `INVENTARIO_PRODUCTOS_REALES.md` - Inventario productos verificados
15. `MATRIZ_COMERCIAL_MODERNO_PAY.md` (versión previa) - Matriz comercial anterior
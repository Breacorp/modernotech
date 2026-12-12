# PLAN DE UNIFICACIÓN COMERCIAL

## OBJETIVO

Establecer el plan para unificar precios, nombres, prestaciones y condiciones en todo el ecosistema Moderno, convirtiendo a Moderno Pay en la fuente única de verdad (single source of truth) y eliminando precios hardcodeados y datos inconsistentes entre dominios.

## 1. Principios Rectores

### 1.1. Single Source of Truth
- Moderno Pay es la autoridad única y exclusiva de precios, planes y condiciones comerciales
- Todos los dominios (moderno.com.ar, factory.moderno.com.ar, product pages) deben consumir datos de Moderno Pay, no al revés
- Eliminar toda lógica de precios duplicada o hardcodeada en componentes frontend

### 1.2. Separación de Roles
- **Moderno ID**: Autoridad de identidad y autenticación (sin modificación de precios ni planes)
- **Moderno Pay**: Autoridad comercial y financiera (precios, planes, suscripciones, facturación)
- **Frontend/Landing**: Consumidor de datos autorizados, no productora de información comercial

### 1.3. No Forzar Suscripciones Mensuales
- Distinguir claramente entre modalidades: SaaS (suscripción), productos únicos, consultoría, desarrollo a medida
- Cada modalidad tiene su propio esquema de precios y facturación
- No convertir todos los servicios en suscripciones mensuales por conveniencia

## 2. Arquitectura de Datos objetivo

### 2.1. Estructura de Plan Centralizada

```typescript
// Arquitectura propuesta: un único archivo de definición de planes
// que sea la fuente única de verdad para todo el ecosistema.

interface CommercialPlan {
  id: string;               // Ej: "access-pro", "cloud-family", "play-vip"
  productId: string;        // ID del producto en packages/config/products.ts
  name: string;             // Nombre tal como debe aparecer en todos los dominios
  description: string;      // Descripción corta para mostrar en CTA
  
  // Precios (en la moneda base, ej USD; los dominios ARS se convierten automáticamente)
  priceUsdMonthly: number;  // Precio en USD por mes
  priceUsdAnnual: number;   // Precio en USD anual (con descuento aplicado)
  currency: 'USD' | 'ARS';  // Moneda base
  
  // Periodicidad y límites
  periodicity: 'monthly' | 'annual' | 'one-time';
  limits?: {
    users?: number;
    storageGB?: number;
    transactionsPerMonth?: number;
    // ... otros límites específicos por producto
  };
  
  // Funcionalidades incluidas
  features: string[];       // Array de funcionalidades descritas
  
  // Estado y tier
  status: 'active' | 'inactive' | 'coming_soon' | 'private_beta';
  entitlementTier: 'free' | 'pro' | 'enterprise';
  
  // Modalidad comercial
  modality: 'saas' | 'add-on' | 'one-time' | 'custom' | 'consultancy';
  
  // ¿Requiere Moderno ID?
  requiresModernoId: boolean;
}
```

### 2.2. Ubicación de la Fuente Única
- **Archivo**: `packages/config/commercial-plans.ts` (o equivalente en el paquete de config)
- **Importación**: Todos los dominios y el frontend importan de este archivo
- **Versionado**: Los cambios requieren autorización comercial (Moderno Pay)

## 3. Migración de Precios Actuales

### 3.1. Precios a Migrar desde la Página de Pricing Actual

| Plan Actual | Precio Actual | Nueva Estructura Requerida |
|---|---|---|
| Moderno Suite Bundle | $15.99 ann / $19.99 monthly | Definir como plan bundle con sus incluidas |
| Moderno Cloud Individual | $2.99 ann / $3.99 monthly | productId: "hosting", features de almacenamiento |
| Moderno Cloud Family | $7.99 ann / $9.99 monthly | productId: "hosting", multi-tenant features |
| Moderno Cloud Pro Studio | $15.99 ann / $19.99 monthly | productId: "hosting", features potencia |
| Moderno Play VIP Pass | $3.99 ann / $4.99 monthly | productId: "play", features VIP gaming |
| Moderno Access Consorcios | $39.00 ann / $49.00 monthly | productId: "access", features consorcio |
| Moderno Access Enterprise | A Medida | modality: "custom", consultar cotización |
| Moderno AI Cleaner Pro | $49.99 lifetime | modality: "one-time", licencia perpetua |
| Moderno AI Cleaner Studio | $89.99/año | modality: "saas", anual |

### 3.2. Pasos de Migración

**Fase A - Definición (esta etapa)**:
1. Definir `packages/config/commercial-plans.ts` con todos los planes
2. Validar que nombres, prestaciones y precios sean consistentes
3. Mapear cada plan a su producto correspondiente en `packages/config/products.ts`
4. Documentar las modalidades comerciales para cada plan

**Fase B - Integración en Frontend**:
1. Modificar `apps/admin/src/app/pricing/page.tsx` para consumir datos de `commercial-plans.ts` en lugar de hardcodearlos
2. Actualizar filtros, cards y CTA para leer del catálogo central
3. Eliminar todos los precios hardcodeados (`$XX.XX`) de los componentes JSX
4. Implementar toggle de periodicidad (monthly/annual) desde el estado del plan

**Fase C - Consistencia entre Dominios**:
1. Actualizar `moderno.com.ar` / `#ecosistema` grid para leer planes del catálogo central
2. Actualizar `factory.moderno.com.ar` (cuando se implemente) para consumir el mismo catálogo
3. Actualizar páginas de productos individuales para mostrar precios y prestaciones del plan central
4. Verificar que `pay.moderno.com.ar` muestre la misma información

**Fase D - Desaparición de Duplicados**:
1. Revisar y eliminar cualquier precio hardcodeado en todo el códigobase
2. Verificar que no queden referencias a precios en archivos de datos locales
3. Documentar cualquier excepción autorizada (raros casos comerciales)

## 4. Flujo de Actualización de Precios

### 4.1. Cuando Moderno Pay autorice un cambio de precio:

1. Moderno Pay emite la autorización oficial (documento interno o API response)
2. El equipo actualiza `packages/config/commercial-plans.ts` con el nuevo precio
3. El cambio se propaga automáticamente a todos los dominios al recargar el frontend
4. Se actualiza el modulo de billing para reflejar el nuevo monto
5. Se emite un audit_log_event de `price.changed` en el sistema
6. Se notifica a los clientes afectados según las políticas de comunicación

### 4.2. Flujo de Creación de Nuevo Plan:

1. Definir el nuevo plan en `packages/config/commercial-plans.ts` con todos los campos
2. Asignar `productId` correspondiente o crear un nuevo producto si es necesario
3. Definir la modalidad comercial (saas, one-time, custom, etc.)
4. Definir los límites y features incluidos
5. Definir el estado inicial (active/incoming_soon/private_beta)
6. Actualizar RLS policies en Supabase si es necesario
7. Probar en staging que todos los dominios consumen el nuevo plan correctamente
8. Solicitar autorización para producción

## 5. Mapeo de Productos y Planes Actualmente Definidos

| Producto (config/products.ts) | Planes Actuales (hardcodeados) | Estado de Unificación |
|---|---|---|
| `access` (Moderno Access) | Access Personal (gratis con edificio), Access Consorcios ($39/$49/mo), Access Enterprise (a cotizar) | ❌ Precios hardcodeados, necesidad de unificar en catálogo |
| `moderno-play` (Moderno Play) | Play Free (gratis), Play VIP Pass ($3.99/$4.99/mo) | ❌ Precios hardcodeados |
| `hosting` (Hosting Premium) | Cloud Individual ($2.99/$3.99), Cloud Family ($7.99/$9.99), Cloud Pro Studio ($15.99/$19.99) | ❌ Precios hardcodeados |
| `academy` (Academia Online) | No hay planes hardcodeados visibles en pricing | ⚠️ Pueden necesitarse planes de suscripción |
| `pay` (Moderno Pay) | Autoridad, no tiene planes de compra propios | ✅ Ya es la autoridad |
| `moderno-suite` (Moderno Suite Bundle) | Suite Bundle ($15.99/$19.99 monthly) | ❌ Plan bundle, necesita definición formal |

### 5.1. Prioridad de Unificación

**Alta prioridad** (afectan más dominios y tienen más conflictos):
1. Moderno Access - multiple plans, multiple price points, conflicting states
2. Moderno Cloud/Hosting - three pricing tiers, multiple periodicities
3. Moderno Play - free vs VIP, clear tier differentiation
4. Moderno Suite Bundle - bundle conceptual, needs formal definition

**Media prioridad**:
5. Academia Online - definir si requiere planes de suscripción
6. Mercatto - definir modalidad de venta (una sola vez vs suscripción)

**Baja prioridad**:
7. Cualquier producto con estado "inactive" o "coming soon" - definirse cuando esté activo
8. Desarrollo a medida y consultoría - already documented as custom modalities

## 6. Implementación Técnica Requerida

### 6.1. Nuevo Archivo: `packages/config/commercial-plans.ts`

```typescript
// packages/config/commercial-plans.ts
import { ProductMetadata } from '@moderno/types';

export interface CommercialPlan {
  id: string;
  productId: string;
  name: string;
  description: string;
  priceUsdMonthly: number;
  priceUsdAnnual: number;
  currency: 'USD' | 'ARS';
  periodicity?: 'monthly' | 'annual'; // Default: monthly if one-time modality
  modality: 'saas' | 'one-time' | 'custom' | 'consultancy';
  status: 'active' | 'inactive' | 'coming_soon' | 'private_beta';
  entitlementTier: 'free' | 'pro' | 'enterprise';
  features: string[];
  limits?: {
    users?: number;
    storageGB?: number;
    [key: string]: any;
  };
}

// Catálogo completo de planes comerciales autorizados
export const COMMERCIAL_PLANS: CommercialPlan[] = [
  // Moderno Access plans
  {
    id: 'access-personal',
    productId: 'access',
    name: 'Access Personal',
    description: 'Credencial virtual para smartphone, generación de pases QR para visitas',
    priceUsdMonthly: 0,
    priceUsdAnnual: 0,
    currency: 'USD',
    modality: 'one-time',
    status: 'active',
    entitlementTier: 'free',
    features: [
      'Credencial virtual cifrada para smartphone',
      'Generación de pases QR para visitas',
      'Historial personal de entradas'
    ]
  },
  // ... más planes definidos aquí
];
```

### 6.2. Actualizar `apps/admin/src/app/pricing/page.tsx`

- Importar `COMMERCIAL_PLANS` en lugar de hardcodear precios
- Mapear `activeCategory` a los planes correspondientes
- Leer `priceUsdMonthly`/`priceUsdAnnual` del plan en lugar de valores literales
- Implementar conversión de moneda si es necesario (USD a ARS con tipo de cambio oficial)

### 6.3. Actualizar Componentes de Productos

Cada página de producto individual (access.moderno.com.ar, play.moderno.com.ar, etc.) debe:
- Importar la información del plan desde el catálogo central
- Mostrar nombre, precio y prestaciones consistentes con otros dominios
- No tener lógica de precios propia

### 6.4. Actualizar `factory.moderno.com.ar` (Fase B)

Cuando se implemente el dominio factory, debe:
- Consumir `COMMERCIAL_PLANS` en lugar de definir sus propios precios
- No duplicar información comercial
- Mostrar solo resumen de planes y enlaces a los productos respectivos

## 7. Validación y Consistencia

### 7.1. Checklist de Consistencia

Para cada plan, verificar que:
- [ ] El nombre es idéntico en moderno.com.ar, factory.moderno.com.ar, product pages, Moderno Pay
- [ ] El precio es idéntico en todos los canales (misma moneda, mismo valor)
- [ ] La moneda es la misma en todos los canales
- [ ] La periodicidad es la misma en todos los canales (mensual/anual/una vez)
- [ ] Las prestaciones/funcionalidades son idénticas en todos los canales
- [ ] Las condiciones (límites, tier) son idénticas en todos los canales
- [ ] El estado del plan (active/inactive/coming_soon) es consistente

### 7.2. Herramientas de Validación

1. **Script de comparación**: Ejecutar script que lea `COMMERCIAL_PLANS` y verifique que todos los dominios muestren los mismos datos
2. **Tests automatizados**: Tests unitarios que fallen si un precio en el frontend difiere del catálogo central
3. **Auditoría manual**: Revisión trimestral de que los precios en producción coincidan con el catálogo

### 7.3. Monitoreo

- Logs de cambios de precio en Moderno Pay -> propagación a frontend
- Alertas si algún dominio muestra un precio que no está en `COMMERCIAL_PLANS`
- Reporte mensual de consistencia entre canales

## 8. Pasos Inmediatos (Próximas 2 Sprint)

### Sprint 1: Definición y Migración Inicial
1. [ ] Crear `packages/config/commercial-plans.ts` con todos los planes actuales
2. [ ] Migrar `apps/admin/src/app/pricing/page.tsx` para consumir del catálogo central
3. [ ] Eliminar todos los precios hardcodeados (`$XX.XX`) del componente pricing
4. [ ] Probar que la página de pricing muestra los mismos valores después de la migración
5. [ ] Documentar el mapeo producto-plan en documentación interna

### Sprint 2: Consistencia entre Dominios
1. [ ] Actualizar grid de productos en `moderno.com.ar` `#ecosistema` para leer planes del catálogo
2. [ ] Verificar que `pay.moderno.com.ar` sea consistente con el catálogo
3. [ ] Revisar y eliminar cualquier otro precio hardcodeado en el códigobase
4. [ ] Implementar script de validación de consistencia entre canales
5. [ ] Capacitación al equipo sobre el nuevo flujo de actualización de precios

### Sprint 3: Validación y Desaparición de Duplicados
1. [ ] Ejecutar validación completa entre todos los dominios
2. [ ] Corregir cualquier inconsistencia encontrada
3. [ ] Eliminar archivos/locales con precios duplicados
4. [ ] Finalizar documentación del plan de unificación
5. [ ] Solicitar autorización para poner en producción los cambios

## 9. Restricciones y Prohibiciones

### 9.1. Durante la Fase de Auditoría/Desarrollo

**No modificar**:
- Precios en producción sin seguir el flujo de autorización de Moderno Pay
- Planes definidos en `packages/config/products.ts` (estados de active/inactive)
- Estructura de dominios o subdominios
- Lógica de RLS en Supabase
- Webhooks de pago existentes
- IDs de productos o sus existentes

**Prohibido**:
- Inventar nuevos endpoints de API
- Asumir que conexiones existen porque hay dominios o repositorios
- Forzar todos los servicios a suscripciones mensuales
- Modificar facturación o suscripciones reales en producción
- Commit ni push sin autorización expresa del área comercial

### 9.2. Después de la Implementación

- Cualquier cambio de precio debe pasar por Moderno Pay como autoridad
- Los cambios en el catálogo deben versionarse y tener fecha de efectividad
- Los precios en ARS deben mantenerse sincronizados con el tipo de cambio oficial USD/ARS
- Los descuentos autorizados deben documentarse con condiciones específicas

## 10. Éxito: Criterios de Aceptación

El plan de unificación comercial se considera exitoso cuando:

1. ✅ Existe un único archivo `COMMERCIAL_PLANS` que es la fuente de verdad
2. ✅ Todos los precios en moderno.com.ar, factory.moderno.com.ar y product pages son idénticos
3. ✅ No hay precios hardcodeados en componentes frontend (solo importados del catálogo)
4. ✅ El circuito de contratación documentado en MATRIZ_COMERCIAL_MODERNO_PAY.md es técfactible implementar
5. ✅ Cualquier nuevo plan requiere definición en `COMMERCIAL_PLANS` antes de aparecer en cualquier dominio
6. ✅ Los estados de producto son consistentes entre `products.ts`, `ecosistema.ts` y `config/products.ts`
7. ✅ El equipo de desarrollo puede agregar un nuevo plan modificando solo un archivo
8. ✅ No se requieren modificaciones a Supabase ni migraciones de datos existentes para añadir nuevos planes
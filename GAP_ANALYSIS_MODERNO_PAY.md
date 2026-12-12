# GAP ANALYSIS: ESTADO ACTUAL vs ESTADO OBJETIVO MODERNO PAY

## Propósito
Documentar las brechas entre la situación actual del ecosistema comercial y el estado objetivo definido en los entregables anteriores. Este análisis sirve como base para la planificación de implementación posterior a la aprobación.

## 1. Brechas Principales Identificadas

### 1.1. Fuente Única de Datos (Single Source of Truth) ❌

| Aspecto | Estado Actual | Estado Objetivo | Brecha |
|---|---|---|---|
| Catálogo de planes | Hardcodeado en múltiples archivos JSX | `packages/config/commercial-plans.ts` como fuente única | **Crítica** - No existe archivo central de planes comerciales |
| Precios por plan | 9 valores hardcodeados en `pricing/page.tsx` | Precios leídos de `COMMERCIAL_PLANS` | **Crítica** - Lógica de precios duplicada en frontend |
| Identificadores de planes | Ausentes (names como "Basic", "Pro" calculados hardcodeado) | `planId`, `priceId`, `priceIdAnnual` definidos por plan | **Alta** - Falta esquema formal de IDs de planes |
| Estados de producto | 3 sources con estados inconsistentes | Un solo estado por producto en `products.ts` | **Alta** - Estados mezclados entre `products.ts`, `ecosistema.ts`, `config/products.ts` |

### 1.2. Consistencia entre Dominios ❌

| Dominio | Precio Actual | Fuente | Estado Objetivo |
|---|---|---|---|
| `moderno.com.ar` / `#ecosistema` | Precios hardcodeados en grid de cards | Componentes JSX locales | Leer de `COMMERCIAL_PLANS` central |
| `factory.moderno.com.ar` | No implementado | -- | Consumir `COMMERCIAL_PLANS` al implementarse |
| `access.moderno.com.ar` | Precios en landing | Lógica propia por subdominio | Consumir catálogo central |
| `cloud.moderno.com.ar` | Precios hardcodeados | `pricing/page.tsx` | Mismo precio que pricing page |
| `play.moderno.com.ar` | Precios hardcodeados | `pricing/page.tsx` | Mismo precio que pricing page |
| `pay.moderno.com.ar` | Autoridad, sin precios de venta definidos | Documentación Only | Definir planes y precios consistentes con fuente central |

### 1.3. Circuitos Comerciales ⚠️

| Componente | Estado Actual | Faltante | Impacto |
|---|---|---|---|
| APIs comerciales | `packages/api-client/` HTTP genérico | Endpoints API REST/GraphQL para consulta y creación de suscripciones | **Alta** - No hay forma programática de consultar planes ni crear operaciones |
| Webhooks de pago | No verificados | Endpoints de notificación de estado de pago (pending/approved/failed/refunded) | **Alta** - Sin trazabilidad de transacciones |
| Idempotencia | Por definir | Llaves idempotentes para operaciones de pago y suscripción | **Media** - Riesgo de doble cobro en reintentos |
| Estados de pago | No documentados | Estados: pending, approved, failed, refunded | **Alta** - No hay seguimiento de ciclo de vida de pago |
| Estados de suscripción | Por definir | Estados: active, cancelled, past_due, trial | **Alta** - No hay control de renovaciones y cancelaciones |
| Autenticaciones | Moderno ID operativo | ¿Quién puede crear suscripciones? | **Media** - Falta autorización de roles para operaciones comerciales |
| RLS (Row Level Security) | Documentado en schema.sql | Políticas consistentes aplicadas en producción | **Media** - Políticas existen pero ¿están activadas? |
| Trazabilidad transacción -> comprobante | Por verificar | Tabla `billing_invoices` con trigger de auditoría | **Media** - Capacidad existente pero ¿implementada? |

### 1.4. Modalidades Comerciales ⚠️

| Modalidad | Actualmente Tratada Como | Debería Ser | Comentario |
|---|---|---|---|
| SaaS (Hosting, Access, Academia) | Suscripción mensual/anual | Suscripción mensual/anual | **OK** - Ya tienen periodicidad definida |
| Cleaner Pro | Licencia única (lifetime) | Producto de pago único | **OK** - Ya está definido como lifetime |
| Development a medida | No definido en catálogo | Cotización única por proyecto | **Alta** - No aparece en catálogo de productos, requiere flujo manual |
| Consultoría | No definido en catálogo | Budget + hitos + pagos parciales | **Alta** - No tiene representación en sistema actual |
| Add-ons | Mencionados pero sin esquema | Módulos con precio adicional + requisito de plan principal | **Media** - Referenciados pero no estructurados |

### 1.5. Datos Faltantes en Esquemas ❌

| Campo | Documentado | Ejemplo Faltante | Impacto |
|---|---|---|---|
| `plan_id` | No | `"access-pro"`, `"cloud-family"`, `"play-vip"` | Necesario para mapa producto-plan |
| `price_id` | No | Identificador único por precio | Necesario para gateway de pago (Stripe/MercadoPago) |
| `currency` | Parcial | `USD` (some), `ARS` (some) | Inconsistencia entre dominios |
| `periodicity` | Parcial | `'monthly'`, `'annual'`, `'one-time'` | Hardcodeado en UI, no en datos |
| `features` | No | Array de funcionalidades por plan | Necesario para descripciones de CTA |
| `entitlement_tier` | Parcial | `'free'`, `'pro'`, `'enterprise'` | Usado en dashboard pero no en catálogo comercial |
| `modality` | No | `'saas'`, `'one-time'`, `'custom'`, `'consultancy'` | CRÍTICO para distinguir tipos de contrato |
| `limits` | Parcial | `users`, `storageGB`, `transactionsPerMonth` | Hardcodeado en lógica del dashboard |
| `status_publication` | Documentado en matriz | `'active'`, `'inactive'`, `'coming_soon'`, `'private_beta'` | No aplicado en interfaces de usuario |

## 2. Brechas por Categoría de Prioridad

### PRIORIDAD CRÍTICA (detener hasta resolver)
1. **Fuente única de planes**: No existe archivo central que sea autoridad de precios y condiciones
2. **Precios hardcodeados en frontend**: 9+ valores duplicados en `pricing/page.tsx` y páginas de producto
3. **Sin API comercial**: No hay endpoints para consulta de catálogo ni creación de suscripciones
4. **Estados de producto inconsistentes**: 3 fuentes con estados diferentes para los mismos productos

### PRIORIDAD ALTA (resolver en sprints 1-2)
5. **Esquema de plan metadata**: Faltan `plan_id`, `price_id`, `currency`, `periodicity`, `features`, `modality`, `entitlement_tier`
6. **Consistencia de estados**: Unificar estados entre `products.ts`, `ecosistema.ts`, `config/products.ts`
7. **Circuitos de pago**: Faltan webhooks, estados de pago y idempotencia

### PRIORIDAD MEDIA (resolver en sprints 3-4)
8. **Modalidades no definidas**: Desarrollo a medida y consultoría no tienen representación en catálogo
9. **RLS en producción**: Políticas existen en schema.sql pero ¿están aplicadas en la instancia Supabase?
10. **Trazabilidad completa**: Capacidad de rastrear transacción -> comprobante -> entitlement

### PRIORIDAD BAJA (mejoras continuas)
11. **Documentación de modalidades**: Add-ons, soluciones prediseñadas con esquemas formales
12. **Tipo de cambio USD/ARS**: Mecanismo oficial de conversión para precios en ARS
13. **Alertas de consistencia**: Scripts de validación entre dominios

## 3. Impacto en los Dominios Públicos

| Brecha | Impacto en usuario final | Riesgo |
|---|---|---|
| Precios diferentes en distintos dominios | Confusión, desconfianza, abandono de carrito | **Alto** - experiencia de marca fragmentada |
| Estado "available" en producto que es "unavailable" | CTA de compra que no funciona | **Alto** - mala experiencia de usuario |
| Circuitos de contratación incompletos | Usuario no sabe qué esperar al comprar | **Medio** - fricción en el proceso de venta |
| Falta de claridad en modalidades | Usuario no distingue suscripción vs compra única | **Medio** - expectativas incorrectas |
| Precios sin fuente autorizada | Posibilidad de errores de pricing en producción | **Medio** - difícil corregir consistencia después |

## 4. Dependencias para Resolución

### Dependencias Técnicas
1. Definir `packages/config/commercial-plans.ts` con todos los planes y sus metadatos
2. Actualizar `apps/admin/src/app/pricing/page.tsx` para consumir del catálogo central
3. Migrar páginas de producto individuales (access, play, cloud, etc.)
4. Actualizar `factory.moderno.com.ar` cuando se implemente
5. Verificar políticas RLS en instancia Supabase central
6. Validar tipo de cambio USD/ARS oficial para conversión de precios

### Dependencias Comerciales
1. Autorización de Moderno Pay para definir nuevos planes y precios
2. Definición de tipos de cambio oficiales ARS/USD
3. Definición de políticas de descuentos autorizados
4. Definición de modalidades de consultoría y desarrollo a medida en catálogo

### Dependencias de Dominio
1. `moderno.com.ar`: actualizar grid de ecosistema para leer planes centralizados
2. `factory.moderno.com.ar`: consumir catálogo al implementarse (no duplicar)
3. `pay.moderno.com.ar`: definir y exponer sus propios planes como autoridad
4. Subdominios individuales: alinear con catálogo central

## 5. Roadmap de Cierre de Brechas

### Fase 1 - Fundamento (Sprint 1)
- [ ] Crear `packages/config/commercial-plans.ts` con plano maestro de planes
- [ ] Mapear todos los planes actuales a estructura `CommercialPlan`
- [ ] Validar que nombres, prestaciones y condiciones sean consistentes
- [ ] **Objetivo**: Tener un solo archivo que sirva como fuente de verdad

### Fase 2 - Frontend (Sprint 2)
- [ ] Actualizar `pricing/page.tsx` para leer de `COMMERCIAL_PLANS`
- [ ] Eliminar todos los precios hardcodeados (`$XX.XX`) del frontend
- [ ] Actualizar grid de `#ecosistema` en moderno.com.ar
- [ ] Actualizar páginas de producto individuales
- [ ] **Objetivo**: Precios consistentes y provenientes de fuente única

### Fase 3 - Integración (Sprint 3)
- [ ] Implementar endpoints API básicos de consulta de catálogo
- [ ] Definir estados de pago y suscripción en esquema
- [ ] Configurar webhooks de notificación (pending diseño)
- [ ] Validar RLS políticas en producción
- [ ] **Objetivo**: Circuitos comerciales técnicamente factibles

### Fase 4 - Validación (Sprint 4)
- [ ] Ejecutar validación de consistencia entre todos los dominios
- [ ] Corregir cualquier inconsistencia restante
- [ ] Documentar modalidades no SaaS (consultoría, a medida)
- [ ] Capacitación al equipo sobre nuevo flujo de mantenimiento de precios
- [ ] **Objetivo**: Estado de producción consistente y mantenible

## 6. Métricas de Éxito

Una vez cerradas las brechas, se deberían alcanzar estos estados:

| Métrica | Objetivo | Medición |
|---|---|---|
| Precios consistentes entre dominios | 100% coincidencia | Script de comparación automática |
| Precios hardcodeados en frontend | 0 valores | Revisión de código estática |
| Estados de producto consistentes | 100% unificado | Validación contra `products.ts` |
| API de catálogo funcional | 100% endpoints operativos | Tests de integración |
| Circuitos de pago documentados | Flujo completo documentado | Revisión de documentación |
| Modalidades diferenciadas | Cada una con esquema propio | Revisión de catálogo comercial |

## 7. Próximos Pasos Inmediatos (Pre-Aprobación)

1. **Revisionaría por el equipo de Moderno Pay**: Validar que la estructura de `CommercialPlan` y los precios propuestos son comercialmente aceptables
2. **Revisión técnica**: Confirmar que el equipo de frontend puede consumir el nuevo catálogo sin breaking changes
3. **Aprobación de arquitectura**: Validar el plan de unified antes de iniciar implementación
4. **Priorización**: Definir qué brechas son bloqueantes vs. mejora continua

---
*Análisis generado a partir de la auditoría completa del ecosistema Moderno. Todos los hallazgos tienen evidencia en los archivos AUDITORIA_MODERNO_PAY.md, MATRIZ_COMERCIAL_MODERNO_PAY.md y PLAN_UNIFICACION_COMERCIAL.md.*
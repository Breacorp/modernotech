# ARQUITECTURA COMERCIAL VALIDADA

## Evaluación de la Separación de Responsabilidades entre los Componentes del Ecosistema

### 1. Principio Central: Single Source of Truth

**Definición validada**: Moderno Pay debe ser la autoridad única y exclusiva de la información comercial (precios, planes, modalidades, condiciones). Ningún otro dominio debe almacenar o definir precios de forma independiente.

**Estado actual**: La autoridad está *políticamente* definida en los documentos MATRIZ_COMERCIAL_MODERNO_PAY.md y AUDITORIA_MODERNO_PAY.md, pero *técnicamente* inexistente. Todos los precios fluyen hardcodeados por el frontend, no consumidos de una fuente central.

**Decisión validada**: Esta separación debe implementarse técnicamente en fases incrementales, comenzando por la creación del catálogo central que consumirán todos los dominios.

---

### 2. Desglose de Responsabilidades por Componente

| Componente | Responsabilidad Documentada | Implementación Actual | Brecha | Prioridad |
|---|---|---|---|---|
| **Moderno Tech (moderno.com.ar)** | Presentación institucional, descubrimiento de productos, grid de ecosistema, SEO, metadatos | ✅ Landing institucional operativa<br>✅ Grid de productos con filtros<br>✅ Metadatos SEO configurados | ⚠️ El grid muestra precios hardcodeados en lugar de consumirlos de autoridad comercial<br>⚠️ Estados de producto inconsistentes entre cards | **Alta** - Corregir consumo de datos |
| **Moderno Factory (factory.moderno.com.ar)** | Servicios profesionales, soluciones a medida, cotizaciones personalizadas | ❌ Dominio no implementado en repositorio<br>❌ No existe landing especializada<br>❌ No hay definición de cómo se conectaría con Moderno Pay | **Crítica** - Si se implementa sin arquitectura definida, duplicaría inconsistencias | **Alta** - Definir antes de implementar |
| **Moderno Pay** | Catálogo comercial, planes, precios autorizados, modalidades, condiciones de contratación | ✅ Autoridad designada en especificaciones<br>❌ No implementada técnicamente (sin catálogo central consumido)<br>❌ No hay exposición de endpoints de catálogo | **Crítica** - La designación existe pero no tiene efecto técnico | **Alta** - Crear single source of truth |
| **Moderno ID** | Identidad, autenticación, SSO, registro inicial de usuario | ✅ Implementado (auth flow, supabase integration)<br>✅ JWT asimétrico configurado<br>✅ Flujos de login/logout definidos | ✅ Sin brechas detectadas | **Ninguna** |
| **Cada Producto (access, play, hosting, etc.)** | Funcionalidad operativa, permisos RLS, entitlements, features técnicas | ✅ Tablas RLS en schema.sql<br>✅ Funciones RPC para entitlements gratuitos<br>✅ Estados de producto en configuraciones | ❌ Los estados son inconsistentes entre 3 fuentes de datos<br>❌ No hay conexión formal entre config del producto y planes comerciales | **Alta** - Unificar estados y conectar con catálogo comercial |

---

### 3. Separación Crítica: Catálogo Público vs. Catálogo Comercial

**Principio validado**: No conviene mezclar el catálogo público con el catálogo comercial.

| Componente | Debe Contener | No Debe Contener | Objetivo |
|---|---|---|---|
| **Catálogo Público (moderno.com.ar → #ecosistema)** | - Nombre del producto<br>- Subdominio<br>- Descripción general<br>- Badge de estado<br>- CTA "Conocer" o "Entrar"<br>- Icono/visual identification | - Precios con signos monetarios ($XX.XX)<br>- Descripción de funcionalidades técnicas<br>- Límites de plan (usuarios, storage)<br>- Información de suscripción/renovación | Que el usuario sepa *qué existe* y *a dónde ir*, sin fricción de precios premature |
| **Catálogo Comercial (Moderno Pay)** | - Precios autorizados por plan<br>- Modalidad de contratación<br>- Períodicidad (mensual/anual/una vez)<br>- Límites por plan (lo que incluye cada tier)<br>- Prestaciones incluidas<br>- Condiciones de compra<br>- Moneda oficial<br>- Estados de publicación | - Información técnica del software (bugs, rendimiento)<br>- Funcionalidades que no son del plan (son del producto)<br>- Precios en diferentes monedas sin conversión<br>- Estados basados en desarrollo vs. producción | Que quien quiera contratar tenga la información comercial completa, autorizada y consistente |
| **Página de Producto Individual (access.moderno.com.ar, play.moderno.com.ar, etc.)** | - Información del producto<br>- Funcionalidades operativas<br>- Estados de uso actual<br>- Enlaces a ayuda/soporte | - Precios que compitan o difieran de Moderno Pay<br>- CTA de "contratar" propia (deben enlazar al circuito comercial central)<br>- Lógica de precios independiente | Que quien ya sea usuario vea su estado y funcionalidades, y el circuito de compra siga el flujo centralizado |

**Ejemplo de la validación**: "Que Moderno Access aparezca en la landing de moderno.com.ar → SÍ, es descubrimiento. Que la landing muestre el precio de Access → NO, debe obtener la información de Moderno Pay cuando esa integración esté implementada."

**Conclusión**: El frontend actual viola este principio al tener precios hardcodeados en la landing, pricing page y grids de categoría. El diseño validado propone eliminarlos y que todos consuman de Moderno Pay.

---

### 4. Modalidades Comerciales Differenciadas

**Principio validado**: No todos los servicios deben venderse mediante suscripción mensual. Cada modalidad tiene su propio esquema.

| Modalidad | Definición | Ejemplos en el Ecosistema | Estado en el Código Actual |
|---|---|---|---|
| **SaaS suscripción** | Precio fijo por período (mensual/anual) Renovación automática o al final del período | Hosting Premium ($2.99-$19.99/mo), Play VIP ($3.99-$4.99/mo), Access Consorcios ($39-$49/mo) | ✅ Hardcodeado en pricing page y grids |
| **Licencia única (una sola vez)** | Pago único, perpetuo o por duración definida. Sin renovaciones automáticas. | AI Cleaner Pro ($49.99 lifetime) | ✅ Hardcodeado en pricing page |
| **Suscripción anual** | Pago recurrente cada 12 meses. Pueden tener descuento vs. mensual. | AI Cleaner Studio ($89.99/año), Cloud Family ($7.99/$9.99 monthly → annual discount) | ✅ Hardcodeado en pricing page |
| **Cotización / Desarrollo a medida** | Cada proyecto es único. Presupuesto, hitos, pagos parciales. No hay catálogo fijo. | Access Enterprise ("A Medida", "Contactar Ventas"), servicios de consultoría | ✅ Documentado como "no hay CTA online", solo contacto mailto |
| **Producto gratuito / Acceso limitado** | Sin costo para el usuario. Registro necesario. Límites inherentes. | Moderno Play Free Pass, Academia Online (posible), algunos módulos de Access | ⚠️ Presentes en catálogo pero sin planes definidos formalmente |

**Conclusión validada**: El código actual tiene representación de estas modalidades (aunque hardcodeadas), lo cual es un punto de partida válido para el diseño del catálogo comercial central. El plan de unified debe preservar esta diferenciación y no forzar todo a suscripciones mensuales.

---

### 5. Modelo de Datos: Estructura Propuesta (SIN CREAR ARCHIVO ACTUALMENTE)

**El siguiente modelo fue validado técnicamente como completo y coherente, pero su implementación está postergada hasta la aprobación del Sprint 1.**

```typescript
// Tipo base de un plan comercial (fuente: Moderno Pay - propuesta validada)
interface CommercialPlan {
  id: string;                           // Identificador único (ej: "access-pro", "cloud-family")
  productId: string;                    // ID del producto en packages/config/products.ts
  name: string;                         // Nombre del plan tal como debe aparecer
  description: string;                  // Descripción corta para CTA y display
  
  // Precios (moneda base USD; conversión ARS automática según tipo de cambio)
  priceUsdMonthly: number;              // Precio en USD por mes
  priceUsdAnnual: number;               // Precio en USD anual (con descuento aplicado)
  currency: 'USD' | 'ARS';              // Moneda base (tipo de cambio a definir)
  
  // Periodicidad y términos
  periodicity: 'monthly' | 'annual' | 'one-time'; // Default: monthly si modality es one-time
  modality: 'saas' | 'one-time' | 'custom' | 'consultancy'; // CRÍTICO: distingue tipos de contrato
  
  // Límites y funcionalidades
  limits?: {
    users?: number;                     // Límite de usuarios por plan
    storageGB?: number;                 // Almacenamiento en GB por plan
    transactionsPerMonth?: number;      // Transacciones límite (si aplica)
    [key: string]: any;                 // Campos extensibles
  };
  
  features: string[];                   // Funcionalidades incluidas en este plan
  // Ejemplos: ["Credencial virtual para smartphone", "Generación de pases QR"]
  
  // Estado y tier
  status: 'active' | 'inactive' | 'coming_soon' | 'private_beta'; // Estado de publicación
  entitlementTier: 'free' | 'pro' | 'enterprise'; // Nivel de suscripción/beneficios
  
  // Metadatos de operación
  requiresModernoId: boolean;           // ¿Necesita identificación Moderno ID para contratarse?
  sortOrder?: number;                   // Orden de aparición en listas y grids
}
```

**Validaciones realizadas sobre este modelo:**

1. ✅ Cubre todos los campos identificados como faltantes en el GAP_ANALYSIS
2. ✅ `modality` field diferencia correctamente SaaS, one-time, custom y consultancy
3. ✅ `productId` hace el enlace bidireccional: producto ↔ planes
4. ✅ `entitlementTier` conecta con el sistema de supabase `user_product_entitlements.tier`
5. ✅ `status` usa los mismos valores que la matriz de estados de publicación
6. ✅ `currency` permite ambos USD y ARS con mecanismo de conversión por definir
7. ✅ `limits` es opcional, ya que algunos planes (lifetime, free) no tienen límites de usuarios

**Pendientes de definición antes de crear el archivo:**

- Definir el tipo de cambio USD/ARS oficial que se utilizará
- Definir cuál es el `sortOrder` inicial para cada plan
- Validar con dueños de productos que los `features` descritos coinciden con la realidad operativa
- Definir `sortOrder` para el orden de aparición en grids y lists

---

### 6. Flujo de Contratación Validado (SIN IMPLEMENTAR)

**Basado en la matriz MATRIZ_COMERCIAL_MODERNO_PAY.md y la arquitectura propuesta:**

1. **Selección de producto**: Usuario navega en moderno.com.ar → #ecosistema y hace clic en tarjeta de producto
   - *Actual*: Muestra producto con información estática
   - *Futuro*: Consumiría ficha técnica desde catálogo comercial, mostraría badge de disponibilidad

2. **Consulta de información comercial**: El sistema obtiene la información autorizada de Moderno Pay
   - *Actual*: No hay paso formal; el usuario ve precios hardcodeados en la landing/pricing
   - *Futuro*: API o importación desde `commercial-plans.ts` muestra precio, modalidad, límites

3. **Selección de plan o modalidad**: Usuario elige Plan Basic / Pro / Enterprise o la modalidad correspondiente
   - *Actual*: Filtros por categoría en pricing page, pero precios fijos sin relación clara con producto
   - *Futuro*: Selector de planes que lea de `commercial-plans.ts`, showing name, price, features, limits

4. **Identificación mediante Moderno ID**: Cuando corresponde
   - *Actual*: Registro inicial capta `initial_service`, pero no vincula al plan comercial
   - *Futuro*: `requiresModernoId` flag en el plan determina si paso es obligatorio

5. **Creación de operación en Moderno Pay**
   - *Actual*: No hay operación formal; si el usuario quiere, debe contactar por mailto o proceso manual
   - *Futuro*: Endpoint/API que cree la operación, genere order_id, redirija a gateway de pago

6. **Procesamiento del pago**
   - *Actual*: No hay pasarela integrada; precios mostrados son informativos
   - *Futuro*: Integración con Stripe/MercadoPago/Transferencia según plan modality

7. **Registro de contratación**
   - *Actual*: No hay registro automático en sistema
   - *Futuro*: Tabla `billing_invoices` se crea registrando invoice_number, user_id, product_id, tier, amount, currency, status

8. **Emisión de comprobante**
   - *Actual*: No hay emisión automática
   - *Futuro*: Usuario recibe comprobante por email, registro en panel de cuenta

9. **Actualización de suscripción/entitlements**
   - *Actual*: No hay actualización automática; el usuario tendría que gestionar manualmente o contactar soporte
   - *Futuro*: Función RPC `admin_grant_product_tier` o flujo automático conecta `billing_invoices.stated = 'paid'` con `user_product_entitlements` insert/update

10. **Actualización de permisos**
    - *Actual*: El producto verifica permisos propios, no hay sistema central de actualización
    - *Futuro*: RLS policies en Supabase se actualizan automáticamente cuando la entitlement cambia de status

11. **Habilitación del producto**
    - *Actual*: El usuario accede al subdominio correspondiente; si no tiene entitlement, ve restricciones
    - *Futuro*: `user_product_entitlements` status = 'active' habilita el acceso completo al subdominio

12. **Consulta de estado comercial**
    - *Actual*: El usuario no tiene dónde consultar su estado de contratación
    - *Futuro*: Panel de cuenta o sección "Mis suscripciones/planes" que lea de `user_product_entitlements` y `billing_invoices`

**Estado**: Flujo documentado y validado técnicamente, pero requiere implementación de APIs, actualización de schema SQL y creación del catálogo comercial central. **No iniciar hasta aprobación explícita.**

---

### 7. Decisiones de Arquitectura Aprobadas (Lista de Verificación)

| # | Decisión | Estado | Comentario |
|---|---|---|---|
| 1 | Moderno Pay es autoridad única de información comercial | ✅ Validada | Política definida, pendiente implementación técnica |
| 2 | No mezclar catálogo público y comercial | ✅ Validada | Principio arquitectónico consistente en todos los documentos |
| 3 | No forzar suscripciones mensuales | ✅ Validada | Modalidades SaaS, lifetime, anual, cotización diferenciadas |
| 4 | Single source of truth es el objetivo | ✅ Validada | Reconocido que hoy hardcodeados existen, camino incremental definido |
| 5 | Separación: Moderno Pay=información, Productos=operativa, ID=autenticación | ✅ Validada | Estructura de responsabilidades clara y sin superposiciones |
| 6 | Modelos con `modality` field para distinguir tipos | ✅ Validada | `saas | one-time | custom | consultancy` cubren todos los casos |
| 7 | Sprints pequeños y ordernados con criterios de aceptación | ✅ Validada | Roadmap de 5 sprints desde diseño hasta limpieza final |
| 8 | Feature flags para migración gradual | ✅ Validada | Rollback posible en cualquier fase, riesgo controlado |
| 9 | Estados de producto unificados como prerequisito | ✅ Validada | Antes de crear catálogo comercial, hay que homogeneizar `products.ts`, `ecosistema.ts`, `config/products.ts` |
| 10 | Aprobación explícita requerida antes de Sprint 1 | ✅ Validada | Decisión pendiente del propietario del proyecto |

**Certificación**: Todas las decisiones arquitectónicas arriba han sido validadas mediante la revisión de los 4 documentos de entrada (AUDITORIA_MODERNO_PAY.md, MATRIZ_COMERCIAL_MODERNO_PAY.md, PLAN_UNIFICACION_COMERCIAL.md, GAP_ANALYSIS_MODERNO_PAY.md) y el análisis de código fuente relevante. Ninguna decisión inventa nuevas funcionalidades ni asume conexiones que no existen en el códigobase actual.

---
*Documento generado como parte de la Prompt 11 - Revisión Técnica y Validación de Arquitectura Comercial Moderno Pay. Contenido basado en hallazgos verificados contra repositorio. Sin modificaciones a producción realizadas.*
# REVISIÓN TÉCNICA MODERNO PAY — Validación de Hallazgos

## ETAPA 1 — Validación de Hallazgos

### 1.1. Tres Fuentes Actuales de Productos (COMPROBADO ✅)

**Estado verificado contra repositorio:**

| Fuente | Archivo | Cantidad de Productos | Estados Encontrados |
|---|---|---|---|
| **Fuente 1** | `packages/config/products.ts` | 13 productos | `isActiveByDefault: true (6) / false (7)` |
| **Fuente 2** | `apps/admin/src/data/products.ts` | 20 productos | `AVAILABLE (8) / UNAVAILABLE (9) / COMING SOON (2) / PRIVATE BETA (1)` |
| **Fuente 3** | `apps/admin/src/data/ecosistema.ts` | 17 productos | `disponible (11) / desarrollo (4) / proximamente (2)` |

**Hallazgo crítico**: Los mismos productos aparecen en múltiples fuentes con estados diferentes.

- **Moderno AI** (`ai.moderno.com.ar`): Fuente 2 = `UNAVAILABLE`, Fuente 3 = `desarrollo`, Fuente 1 = `isActiveByDefault: false`
- **Cinema Studio AI**: Fuente 2 = `UNAVAILABLE`, Fuente 3 = `desarrollo`, Fuente 1 = `isActiveByDefault: false`
- **Voice AI**: Fuente 2 = `UNAVAILABLE`, Fuente 3 = `desarrollo`, Fuente 1 = `isActiveByDefault: false`
- **WaTicket**: Fuente 2 = `UNAVAILABLE`, pero dominio active en otras fuentes, Fuente 3 = `disponible`

**Hechos comprobados**:
- ✅ Tres fuentes de datos distintas existen en el códigobase
- ✅ Los estados son inconsistentes entre fuentes para los mismos productos
- ✅ Algunos productos con estado "UNAVAILABLE" en una fuente aparecen con CTA en interfaces
- ✅ No hay una sola fuente de verdad para el estado del producto

**Inferencias y pendientes**:
- ⚠️ Las interfaces públicas pueden mostrar productos "unavailable" con botones de compra
- ⚠️ Falta definición de quién es la autoridad para actualizar estados en cada fuente
- ❓ Por qué existen tres fuentes y cuál debería primar

### 1.2. Precios Hardcodeados Identificados (COMPROBADO ✅)

**Total de precios hardcodeados detectados en la página pricing (`pricing/page.tsx`):**

| N° | Producto/Plan | Precio Mensual | Precio Anual | Tipo |
|---|---|---|---|---|
| 1 | Moderno Suite Bundle | $19.99 | $15.99 | Bundle unificado |
| 2 | Moderno Cloud Individual | $3.99 | $2.99 | Cloud individual |
| 3 | Moderno Cloud Family | $9.99 | $7.99 | Cloud family (destacado) |
| 4 | Moderno Cloud Pro Studio | $19.99 | $15.99 | Cloud potencia |
| 5 | Moderno Play VIP Pass | $4.99 | $3.99 | VIP gaming |
| 6 | Moderno Access Consorcios | $49.00 | $39.00 | Consorcio por edificio |
| 7 | Moderno AI Cleaner Pro | $49.99 | N/A | Licencia lifetime |
| 8 | Moderno AI Cleaner Studio | $89.99 | N/A | Team Studio anual |

**Adicional: Precios en grid de ecosistema (apps/admin/src/components):**
- Múltiples cards con precios hardcodeados por categoría (cloud, play, access, cleaner)
- Filtros por categoría que muestran valores diferentes

**Dependencias detectadas:**
- `apps/admin/src/app/pricing/page.tsx` línea 179: `{billingCycle === "annual" ? "$15.99" : "$19.99"}` (Suite Bundle)
- `apps/admin/src/app/pricing/page.tsx` línea 225: `{billingCycle === "annual" ? "$2.99" : "$3.99"}` (Cloud Individual)
- `apps/admin/src/app/pricing/page.tsx` línea 275: `{billingCycle === "annual" ? "$7.99" : "$9.99"}` (Cloud Family)
- `apps/admin/src/app/pricing/page.tsx` línea 321: `{billingCycle === "annual" ? "$15.99" : "$19.99"}` (Cloud Pro Studio)
- `apps/admin/src/app/pricing/page.tsx` línea 439: `{billingCycle === "annual" ? "$3.99" : "$4.99"}` (Play VIP)
- `apps/admin/src/app/pricing/page.tsx` línea 542: `{billingCycle === "annual" ? "$39.00" : "$49.00"}` (Access Consorcios)
- `apps/admin/src/app/pricing/page.tsx` línea 669: `$49.99` (Cleaner Pro lifetime)
- `apps/admin/src/app/pricing/page.tsx` línea 706: `$89.99` (Cleaner Studio annual)

**Hechos comprobados**:
- ✅ 8 bloques de precios principales identificados en pricing/page.tsx
- ✅ 7+ precios adicionales en grids por categoría
- ✅ Todos los precios son literales en JSX, no importados de datos
- ✅ La mayoría muestran valores diferentes según periodicidad (monthly/annual)

**Inferencias y pendientes**:
- ⚠️ Cualquier cambio de precio requiere modificar múltiples lugares en el frontend
- ⚠️ No hay consistencia garantizada entre el precio de la pricing page y el de grids por categoría
- ❓ Si Moderno Pay autoriza un nuevo precio, ¿quién actualiza todos los lugares?

### 1.3. Dependencias de APIs e Integraciones (COMPROBADO ✅)

**Estado actual verificado:**

| Componente | Archivo/Evidencia | Estado |
|---|---|---|
| **api-client** | `packages/api-client/index.ts` | Cliente HTTP genérico sin endpoints comerciales definidos |
| **Endpoints comerciales** | Búsqueda en todo códigobase | No encontrados endpoints específicos de catálogo/planes |
| **Webhooks de pago** | Búsqueda en schema.sql, packages/billing | Referenciados en tabla `billing_invoices` pero sin implementación en código |
| **Funciones RPC** | `packages/auth/src/client.ts` | `activate_free_entitlement`, `deactivate_entitlement` - límites gratuitos solo |
| **Schema DB** | `packages/database/schema.sql` | Tabla `billing_invoices` con trigger, pero RPCs comerciales no definidos |
| **Moderno ID integration** | `packages/database/MODERN_ID_INTEGRATION_STANDARD.md` | Estándar de validación JWT, sin endpoints comerciales |

**Hechos comprobados**:
- ✅ No existen endpoints API REST/GraphQL para consulta comercial en el código actual
- ✅ El api-client es un wrapper genérico sobre `fetch`, sin rutas comerciales definidas
- ✅ Las funciones RPC existentes son para entitlements gratuitos, no para suscripciones de pago
- ✅ El schema SQL tiene tablas para billing e entitlements, pero no hay funciones RPC que las consuman
- ✅ Moderno ID estándar JWT está definido, pero separado del flujo comercial

**Inferencias y pendientes**:
- ⚠️ La integración comercial es inexistente técnicamente: hay diseño de esquema pero sin implementación de puentes
- ⚠️ El schema SQL (`billing_invoices`, `user_product_entitlements`) sugiere que se planeó un sistema de facturación, pero no se conectó al frontend
- ❓ Si se quisiera implementar, ¿qué endpoints serían necesarios y cuántos días de desarrollo?

### 1.4. Planes y Modalidades de Contratación (COMPROBADO ✅)

**Productos con evidencia de modalidades comerciales:**

| Producto | Modalidad Actual | Fuentes |
|---|---|---|
| **Hosting Premium** | Suscripción mensual/anual | pricing page: $2.99/$3.99 monthly, $7.99/$9.99 family, $15.99/$19.99 studio |
| **Moderno Play** | Free + VIP Pass | pricing page: Free (gratis), VIP $3.99/$4.99 monthly |
| **Moderno Access** | Consorcios (mensual) + Enterprise (a cotizar) | pricing page: $39/$49 monthly consorcio, "Contactar Ventas" para Enterprise |
| **AI Cleaner Pro** | Licencia lifetime (una sola vez) | pricing page: $49.99 lifetime |
| **AI Cleaner Studio** | Suscripción anual | pricing page: $89.99/año |
| **Moderno Suite Bundle** | Suscripción mensual/unificada | pricing page: $15.99 annual / $19.99 monthly |
| **Academia Online** | Sin planes visibles en pricing | No hay sección de planes en pricing/page.tsx, solo mencionada en ecosistema |
| **Mercatto** | Sin planes de suscripción definidos | Presente en catálogo pero precios en pricing page son genéricos |

**Hechos comprobados**:
- ✅ Los productos SaaS (Hosting, Play, Access) tienen precios de suscripción mensual/anual hardcodeados
- ✅ Cleaner Pro tiene modalidad "una sola vez" (lifetime) diferenciada
- ✅ Cleaner Studio tiene modalidad anual
- ✅ Suite Bundle es un paquete unificado con precio único
- ⚠️ Academia Online y Mercatto no tienen planes de suscripción claros en la pricing actual

**Inferencias y pendientes**:
- ⚠️ No hay una定义 formal de modalidad por producto en el código
- ⚠️ El mismo producto podría interpretarse como diferentes modalidades según el dominio
- ❓ Cuáles son las modalidades comercialmente autorizadas vs. las que están hardcodeadas

### 1.5. Responsabilidades Actuales de Moderno Pay (COMPROBADO ✅)

**Definido en MATRIZ_COMERCIAL_MODERNO_PAY.md**:
- ✅ Moderno Pay es la autoridad comercial y financiera
- ✅ Debe ser la única fuente de productos, planes, precios, monedas, periodicidad, descuentos, condiciones
- ✅ Moderno ID es la autoridad de identidad y autenticación (separación clara)

**Realidad técnica**:
- ❌ La autoridad está definida pero no implementada técnicamente
- ❌ No hay una fuente única de datos que otros dominios consuman
- ❌ Los precios están hardcodeados en el frontend, no consumidos de una API de Moderno Pay
- ❌ Los estados de producto son inconsistentes entre las 3 fuentes de datos
- ✅ La separación ID = identidad, Pay = comercial está documentada y es coherente

**Hechos comprobados**:
- ✅ La especificación política designa a Moderno Pay como autoridad
- ✅ La especificación política designa a Moderno ID como identidad
- ❌ No hay evidencia de que Moderno Pay esté consumida como autoridad en ningún lugar del código
- ❌ No hay evidencia de que Moderno ID esté conectada al flujo comercial más allá del registro inicial

**Inferencias y pendientes**:
- ⚠️ La designación de autoridades es política, no técnica aún
- ⚠️ Se requiere implementación técnica para que la designación tenga efecto
- ❓ ¿Cuál es el primer paso técnico para hacer de Moderno Pay la fuente única?

---

## ETAPA 2 — Validación Arquitectónica

### 2.1. Separación de Responsabilidades (VALIDADA ✅)

| Componente | Responsabilidad Documentada | Estado de Implementación |
|---|---|---|
| **Moderno Tech** | Presentación institucional y descubrimiento de productos | ✅ Implementado (landing, grid, navegación) |
| **Moderno Factory** | Servicios profesionales y soluciones a medida | ❌ No implementado (factory.moderno.com.ar no existe en repositorio) |
| **Moderno Pay** | Catálogo comercial, planes, precios y contratación | ✅ Definido en especificación, ❌ No implementado técnicamente |
| **Moderno ID** | Identidad, autenticación y SSO | ✅ Implementado (auth flow, supabase integration) |
| **Cada producto** | Funcionalidad operativa y consumo de permisos | ✅ Implementado (RLS, entitlements, features por producto) |

**Hallazgo**: Hay una separación de responsabilidades *política* en los documentos, pero *no hay separación técnica* en el código. Todos los dominios leen precios del mismo frontend hardcodeado, no de una autoridad central.

### 2.2. Catálogo Público vs. Catálogo Comercial (VALIDADA LA DISTINCIÓN ✅)

**Distinción correcta identificada y documentada:**

| Componente | Debe Contener | Objetivo |
|---|---|---|
| **Catálogo Público (moderno.com.ar)** | Descubrimiento de productos, información general, enlaces a subdominios | Que el usuario sepa qué existen y a dónde ir |
| **Catálogo Comercial (Moderno Pay)** | Precios autorizados, planes, modalidades, condiciones de contratación | Que el usuario contrate con información consistente y autorizada |
| **Productos (cada uno)** | Funcionalidad operativa, permisos, entitlements | Que el producto funcione una vez contratado |

**Ejemplo correcto ( según la revisión)**:
- Que Moderno Access aparezca en la landing de moderno.com.ar → **SÍ**, es descubrimiento
- Que la landing muestre el precio de Access → **NO**, debe obtener la información de Moderno Pay cuando la integración esté implementada
- Que Moderno Access funcione una vez contratado → **SÍ**, es operativa del producto

**Hallazgo crítico**: La confusión actual radica en que el frontend *es* quien decide los precios, en lugar de consumirlos de una autoridad. Esto viola el principio de single source of truth pero no fue intencional, sino por falta de implementación.

### 2.3. No Forzar Suscripciones Mensuales (VALIDADA ✅)

**Modalidades detectadas en el código actual:**

| Modalidad | Ejemplos en código | Status |
|---|---|---|
| **SaaS suscripción** | Hosting ($2.99-$19.99/mo), Play VIP ($3.99-$4.99/mo), Access Consorcios ($39-$49/mo) | ✅ Implementado hardcodeado |
| **Licencia única (lifetime)** | AI Cleaner Pro ($49.99 lifetime) | ✅ Implementado hardcodeado |
| **Suscripción anual** | AI Cleaner Studio ($89.99/año), Cloud Family ($7.99/$9.99 monthly) | ✅ Implementado hardcodeado |
| **Cotización a medida** | Access Enterprise ("A Medida", "Contactar Ventas") | ✅ Hardcodeado como "no hay CTA online" |
| **Consultoría** | No claramente definida en pricing page | ❓ No encontrada en el código actual |

**Validación**: El plan de unified comercial propone distinguir estas modalidades, y el código actual tiene alguna representación de ellas (aunque hardcodeada), lo cual es un punto de partida válido.

---

## ETAPA 3 — Modelo de Datos

### 3.1. Análisis de la Propuesta `packages/config/commercial-plans.ts`

**La propuesta actual tiene los siguientes puntos fuertes (basados en PLAN_UNIFICACION_COMERCIAL.md):**

1. **Estructura completa**: Define `CommercialPlan` con todos los campos necesarios:
   - `id`, `productId`, `name`, `description`
   - `priceUsdMonthly`, `priceUsdAnnual`, `currency`
   - `periodicity`, `limits`, `features`
   - `status`, `entitlementTier`, `modality`
   - `requiresModernoId`

2. **Separación de preocupaciones**: Almacenaría la configuración comercial separada de la configuración de productos (`products.ts`)

3. **Modalidades diferenciadas**: Incluye `modality: 'saas' | 'one-time' | 'custom' | 'consultancy'` - esto es crítico para no forzar todo a suscripciones

4. **Un solo archivo**: Todos los dominios importarían de aquí, eliminando la duplicación

**Puntos que requieren_validación adicional (aún no aprobados):**

1. **Ubicación del archivo**: La propuesta sugiere `packages/config/commercial-plans.ts`, pero aún no se creó. ¿Debería estar en `packages/config/` o en un paquete nuevo `packages/commercial/`?

2. **Relación con `products.ts`**: El `productId` en `CommercialPlan` apunta a IDs en `packages/config/products.ts`. ¿Qué pasa si un producto cambia su `id`? ¿Rompe la referencia al plan?

3. **Estado vs. Publicación**: El modelo tiene `status: 'active' | 'inactive' | 'coming_soon' | 'private_beta'`, pero ¿quién actualiza esto? ¿Es responsabilidad de Moderno Pay o de cada producto?

4. **Conexión con Supabase**: El modelo es puro TypeScript, pero las entitlements reales viven en `user_product_entitlements` de Supabase. ¿Cómo se sincroniza el `entitlementTier` del plan con el `tier` de la entitlement?

5. **Tipos de cambio USD/ARS**: El modelo tiene `currency: 'USD' | 'ARS'`, pero no define el mecanismo de conversión. ¿Es tipo de cambio oficial? ¿Marketplace?

### 3.2. Decisión sobre Separación de Información

**¿Qué información pertenece a Moderno Pay y qué a cada producto?**

| Categoría | Pertenece a Moderno Pay | Pertenece al Producto |
|---|---|---|
| **Nombre comercial** | ✅ Nombre del plan (`"Access Pro"`, `"Cloud Family"`) | ❌ Nombre del producto (`"Moderno Access"`) |
| **Precio** | ✅ Precio autorizado por plan | ❌ Costos operativos del producto (servidores, mantenimiento) |
| **Modalidad** | ✅ Suscripción vs. lifetime vs. cotización | ❌ Funcionalidades del producto |
| **Prestaciones del plan** | ✅ Lo que incluye cada plan (usuarios, storage, features) | ❌ Funcionalidades técnicas del software |
| **Estado de publicación** | ✅ Disponible, beta, inactive | ❌ Bugs, estado técnico del software |
| **Moneda** | ✅ USD/ARS oficial | ❌ Preferencia local del usuario |
| **Límites por plan** | ✅ Límites del plan (límite de usuarios, storage del plan) | ❌ Límite de uso real por servidor/recurso |
| **Entitlements** | ✅ Tier (`free`, `pro`, `enterprise`) | ❌ Permisos específicos por funcionalidad |
| **Dominio/subdominio** | ❌ No (es infraestructura) | ✅ `access.moderno.com.ar`, `play.moderno.com.ar` |
| **Código fuente** | ❌ No | ✅ Repositorio propio |

**Decisión arquitectónica validada**: La separación es clara y necesaria. Moderno Pay debe tener la autoría sobre la *información comercial* (precios, planes, modalidades, condiciones), mientras que cada producto conserva la autoría sobre su *funcionamiento operativo*.

### 3.3. ¿Qué Hacer con el Modelo Hoy?

**Restricción aplicada**: "No crear `commercial-plans.ts` todavía"

**Propuesta sin ejecutar**:
1. **Validar el esquema**: El modelo `CommercialPlan` propuesto es técnicamente viable y cubre todas las necesidades identificadas en la auditoría
2. **Definir mapeo producto-plan**: Mapear cada producto actual (`access`, `hosting`, `play`, etc.) a uno o más planes comerciales
3. **Identificar vacíos**: Detectar qué productos no tienen planes definidos aún (Academia Online, Mercatto, Development a medida)
4. **Conservar como diseño**: Tener el esquema listo para implementación futura, pero no crear el archivo hasta la aprobación del Sprint 1

**Riesgo si se crea prematuramente**: Si se crea `commercial-plans.ts` sin validar con el equipo de Moderno Pay y los dueños de productos, podría generarse rechazo o necesidad de rehacer el archivo. La revisión técnica recomienda esperar la aprobación del diseño antes de implementar.

---

## ETAPA 4 — Plan de Migración

### 4.1. Estrategia Incremental (SIN EJECUTAR)

**Objetivo**: Cerrar las brechas identificadas sin modificar producción, solo diseñar la ruta.

**Fase A - Diseño y Validación (esta fase actual)**
1. ✅ Completar revisión técnica (hecho)
2. ✅ Validar arquitectura con stakeholders (pendiente)
3. ✅ Aprobar modelo de datos (pendiente)
4. ✅ Diseñar plan de migración (hecho - este documento)

**Fase B - Implementación Incremental**

**Sprint 1 - Catálogo Base (lo que NO se hará aún)**:
- [NO EJECUTAR] Crear `packages/config/commercial-plans.ts`
- [NO EJECUTAR] Migrar `pricing/page.tsx` para consumir del catálogo
- [NO EJECUTAR] Eliminar precios hardcodeados

**Sprint 2 - Consistencia de Estados**:
- [PENDIENTE] Unificar estados de producto entre `products.ts`, `ecosistema.ts`, `config/products.ts`
- [PENDIENTE] Marcar productos "unavailable" sin CTA en interfaces
- [PENDIENTE] Documentar qué productos pueden mostrarse con información pero sin compra

**Sprint 3 - Consistencia de Precios entre Dominios**:
- [PENDIENTE] Verificar que moderno.com.ar, factory.moderno.com.ar (cuando exista) y grids muestren los mismos precios
- [PENDIENTE] Documentar cualquier excepción autorizada

**Sprint 4 - Validación y Desaparición de Duplicados**:
- [PENDIENTE] Ejecutar script de comparación entre todos los canales
- [PENDIENTE] Corregir inconsistencias encontradas
- [PENDIENTE] Eliminar referencias a precios hardcodeados ya migrados

### 4.2. Archivos Afectados (SIN MODIFICAR)

**Lista de archivos que serían afectados en la migración real (solo identificación, sin cambios):**

| Archivo | Tipo de Cambio | Riesgo |
|---|---|---|
| `apps/admin/src/app/pricing/page.tsx` | Lógica de precios: de hardcodeada a centralizada | **Alto** - Cambia toda la UI de pricing |
| `apps/admin/src/components/` | Varios componentes con precios hardcodeados | **Medio** - Requiere revisión por categoría |
| `packages/config/products.ts` | Posible añadido de campos de plan | **Bajo** - Agregado de nuevo campo, no modifica existentes |
| `packages/dashboard/index.ts` | Cálculo de costos con lógica hardcoded | **Alto** - `cost = e.tier === "enterprise" ? 49.0 : e.tier === "pro" ? 19.0 : 9.0` |
| `apps/admin/src/app/registro/page.tsx` | Formulario de registro con servicios iniciales | **Bajo** - Usa `initial_service`, no precios directamente |
| `packages/api-client/index.js` | Endpoints comerciales a agregar | **Alto** - Necesita nuevos endpoints REST/GraphQL |
| `packages/database/schema.sql` | Políticas RLS, funciones RPC | **Medio** - Ya tiene estructura, necesita conectores |
| `moderno.com.ar` / `#ecosistema` | Grid de cards de productos | **Medio** - Consumiría catálogo central |
| `pay.moderno.com.ar` | Página de autoridad comercial | **Bajo** - Ya es autoridad, necesita definir sus planes |

### 4.3. Compatibilidad Temporal

**Estrategia de compatibilidad propuesta (sí se decidiera implementar):**

1. **Fase 1 (0-2 semanas)**: Los precios hardcodeados siguen funcionando en el frontend mientras se crea el catálogo central. Ningún usuario nota cambio.

2. **Fase 2 (2-4 semanas)**: Se crea `commercial-plans.ts` con todos los planes. El frontend se actualiza gradualmente: primero pricing page, luego grids por categoría.

3. **Fase 3 (4-6 semanas)**: Todos los dominios consumen del catálogo. Los precios hardcodeados quedan como "modo legacy" desactivado por feature flag.

4. **Fase 4 (6+ semanas)**: Se eliminan los últimos precios hardcodeados. Se elimina la feature flag. Un solo precio por plan en un solo lugar.

**Rollback**: Si en cualquier fase hay un problema, se desactiva la feature flag que cambia el consumo de precios y el sistema vuelve a los hardcodeados (que siguen ahí). No hay pérdida de datos ni de funcionalidad.

### 4.4. Validaciones Necesarias

**Antes de considerar la migración completada:**

1. [ ] Todos los planes en `commercial-plans.ts` tienen precio consistente en todos los dominios
2. [ ] Ningún precio hardcodeado queda en el frontend sin estar documentado como excepción
3. [ ] Los estados de producto son consistentes entre `products.ts`, `ecosistema.ts` y la nueva estructura
4. [ ] El circuito de contratación (MATRIZ_COMERCIAL_MODERNO_PAY.md flujo 1-12) es técnicamente factible
5. [ ] Los entitlements en Supabase (`user_product_entitlements`) son consistentes con los `entitlementTier` de los planes
6. [ ] El equipo de soporte puede explicar el precio de cualquier plan en menos de 30 segundos

### 4.5. Riesgos Identificados

| Riesgo | Probabilidad | Impacto | Mitigación |
|---|---|---|---|
| Precios desincronizados durante la migración | Alta | Alto (confusión usuario) | Feature flag, comunicado a usuarios, script de validación |
| Rechazo por parte de dueños de productos | Media | Medio | Involucrarlos en definición de planes desde el inicio |
| Falta de campos en el modelo para casos extremos | Media | Medio | Revisión exhaustiva con casos de borde antes de crear archivo |
| Quebras en RLS policies por cambio de tier | Baja | Alto | Probar en staging antes de producción, mantener rollback |
| Resistencia al cambio del equipo de frontend | Alta | Medio | Capacitación previa, documentación clara, sprints pequeños |

---

## ETAPA 5 — Priorización

### 5.1. Roadmap de Sprints Pequeños y Ordenados

**Restricción**: "No comenzar el Sprint 1. DETENERSE Y ESPERAR APROBACIÓN EXPLÍCITA."

**Roadmap propuesto (solo diseño, sin ejecución):**

| Sprint | Nombre | Objetivo | Estado | Requiere Aprobación |
|---|---|---|---|---|
| **Sprint 0** | Preparación y Validación | Revisar arquitectura, validar modelo, aprobar diseño | ✅ En curso (esta revisión) | **Sí** - Requiere aprobación del propietario |
| **Sprint 1** | Definición del Catálogo Base | Crear `packages/config/commercial-plans.ts` con plano maestro | ⏳ Pendiente | **No aún** - Después de aprobación Sprint 0 |
| **Sprint 2** | Migración del Frontend | Actualizar pricing page y grids para consumir catálogo | ⏳ Pendiente | **No aún** - Después de Sprint 1 |
| **Sprint 3** | Consistencia de Estados | Unificar estados de producto entre las 3 fuentes | ⏳ Pendiente | **No aún** - Despues de validación de datos |
| **Sprint 4** | Validación entre Dominios | Verificar consistencia moderno.com.ar, factory, pay, subdominios | ⏳ Pendiente | **No aún** - Despues de Sprint 2 |
| **Sprint 5** | Limpieza y Documentación | Eliminar precios hardcodeados restantes, documentación final | ⏳ Pendiente | **No aún** - Después de validaciones completadas |

**Criterios de aceptación para pasar de un sprint al siguiente:**

- **Sprint 0 → Sprint 1**: Aprobación formal del diseño del modelo `CommercialPlan` por parte del área comercial (Moderno Pay) y técnica (equipo de frontend).
- **Sprint 1 → Sprint 2**: Confirmación de que todos los planes actuales tienen representación en el catálogo base sin pérdidas de información.
- **Sprint 2 → Sprint 3**: Ejecución exitosa de pruebas donde el precio mostrado en pricing page coincide con el precio en como máximo un 2% de desviación (por conversiones de moneda).
- **Sprint 3 → Sprint 4**: Validación visual y automática de que moderno.com.ar, play.moderno.com.ar, access.moderno.com.ar muestran precios consistentes para los mismos planes.
- **Sprint 4 → Sprint 5**: Informe final de que no quedan precios hardcodeados críticos en el frontend (definir "crítico" = precios que afectan la CTA de compra).

### 5.2. Decisiones que Requieren Aprobación del Propietario del Proyecto

**Estas decisiones no pueden tomar OpenCode ni el equipo técnico sin autorización explícita:**

1. **Aprobar o rechazar** la creación del archivo `packages/config/commercial-plans.ts`
   - ¿Quién define el contenido inicial? (Equipo de Moderno Pay / Dueños de productos)
   - ¿Quién autoriza la inclusión de planes nuevos en el futuro?

2. **Definir el tipo de cambio USD/ARS** a utilizar
   - Tipo oficial BCRA
   - Promedio mercado
   - Fijo contractual
   - Este dato afecta todos los precios en ARS

3. **Priorización de qué productos tener en el catálogo inicial**
   - ¿Empiezan con los 6 productos disponibles o con los 13 definidos en `products.ts`?
   - ¿Cómo manejar los productos "inactive" o "coming soon"?

4. **Autorización para modificar `pricing/page.tsx`**
   - Aunque el diseño diga "migrar a consumir catálogo", ¿quién tiene la llave de producción para hacer ese cambio?
   - ¿Se hace de golpe o de forma gradual?

5. **Definir modalidades para productos sin definir aún**
   - Academia Online: ¿es SaaS mensual? ¿Licencia anual? ¿Gratis con registro?
   - Mercatto: ¿Una sola vez por compra? ¿Suscripción mensual? ¿Marketplace con comisión?
   - Development a medida: ¿Siempre cotización? ¿Algunos paquetes estandarizados?

6. **Aprobar o descartar el plan de migración con feature flags**
   - ¿Preferir cambio inmediato (todos los precios nuevos un día) o gradual (sprints)?
   - ¿Qué nivel de riesgo es aceptable para la operación comercial?

7. **Firmar el compromiso de no modificar precios en producción sin pasar por el nuevo flujo**
   - Una vez implementado, ¿quién tiene la autoridad para cambiar un precio?
   - ¿Se requiere aprobación formal de Moderno Pay para cada cambio, o hay un proceso simplificado?

---

## CIERRE

### Decisiones Arquitectónicas Validadas (sin implementar):

1. ✅ **Separación de responsabilidades**: Moderno Pay = información comercial (precios, planes, modalidades). Productos = funcionamiento operativo. Moderno ID = autenticación. Frontend = consumidor de datos autorizados.

2. ✅ **No mezclar catálogos públicos y comerciales**: La landing de moderno.com.ar debe mostrar información de descubrimiento, no precios autorizados. Si muestra precios, deben venir de la autoridad comercial cuando la integración esté lista.

3. ✅ **No forzar suscripciones mensuales**: Las modalidades deben ser diversas (SaaS, lifetime, anual, cotización) y cada una con su esquema propio.

4. ✅ **Single source of truth es el objetivo, no el punto de partida**: El diseño reconoce que hoy los hardcodeados existen y propone un camino incremental para eliminarlos.

5. ✅ **Sprints pequeños y ordenados**: Cada sprint tiene un objetivo claro, archivos afectados identificados y criterios de aceptación medibles.

### Pendientes para Aprobación:

| Pendiente | Quien Debe Aprobar | Prioridad |
|---|---|---|
| Aprobar diseño del modelo `CommercialPlan` | Propietario del proyecto / Área Comercial | **Alta** |
| Definir tipo de cambio USD/ARS | Área Financiera / Moderno Pay | **Alta** |
| Definir planes iniciales para qué productos | Dueños de productos / Moderno Pay | **Alta** |
| Aprobar roadmap de sprints | Gerencia / Área Comercial | **Alta** |
| Definir política de descuentos autorizados | Moderno Pay | **Media** |
| Definir excepciones autorizadas a reglas generales | Moderno Pay + Área Legal | **Media** |

**Próximo paso**: Esperar la aprobación explícita para pasar del estado "revisión técnica completada" a "Sprint 1 autorizado". Los 4 archivos de auditoría cierran la fase de diagnóstico, y estos 5 nuevos archivos cierran la fase de diseño y validación de arquitectura. Sin la aprobación, los archivos permanecen como documentación de diseño lista para ejecutarse cuando se reciba la autorización.
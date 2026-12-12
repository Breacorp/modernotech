# CIERRE DE REVISIÓN DE FASE 1 — NORMALIZACIÓN DEL CATÁLOGO MODERNO

## Fecha de revisión: 12 de diciembre de 2026

## SENTENCIA MODIFICADA

**Fase 1: AUTORIZADA CON CONDICIONES** ✅
**Fase 2: CONDICIONALMENTE AUTORIZADA** — Sujeto a inspección comercial en 7 productos clave ⏸️

### Principio Rectificador Aplicado

La definición de `CanonicalProduct` **NO debe exigir que todos los productos sean `purchasable`**.

El modelo debe representar productos:
- Operativos y comercializables.
- Operativos e informativos.
- En desarrollo.
- En evaluación.
- No verificados.
- Privados o internos.
- Retirados o no disponibles.

La clasificación comercial debe ser **independiente** de la existencia del producto y de su estado técnico.

---

## 1. CORRECCIONES CRÍCTICAS REAFIRMADAS

| # | Corrección | Productos Afectados | Cambio Sustancial |
|---|------------|--------------------|-------------------|
| 1 | HTTP 200 ≠ productocomercializable | Diffusion, FaceSwap AI, y todos los pending inspección | De `purchasable` a `informational` (máximo) hasta inspección comercial |
| 2 | Pay = autoridad comercial ≠ circuito propio | Moderno Pay | **Requerir inspección de circuito comercial**; no asumir por función institucional. El modelo canonical `commercialStatus` para Pay será `informational` pending inspección, NUNCA `purchasable` por ser "autoridad". |
| 3 | Track necesita identificación | Moderno Track | Nuevo producto sin source definida — `informational` + CTA 'conocer' opcional |
| 4 | Factory/Builder sin codebase | Moderno Factory, Builder | `domainValidated: true` mas `technicalStatus: unverified (sin codebase)` → `informational` |
| 5 | Inventario depurado | 23 productos | Eliminación de duplicados y variantes; coherencia en Voice AI, Style & Tech |
| 6 | Propiedades de monitoreo fuera | Modelo canónico | `lastHttpCheck`, `dateActivated`, `httpCheckMethod` mudados a `DomainValidationRecord` independiente; `commercialContact` solo con fuente verificada |

---

## 2. DIMENSIONES INDEPENDIENTES DEL MODELO

El modelo `CanonicalProduct` separa cuatro dimensiones sin que una habilite automáticamente a otra:

### Dimensión 1: technicalStatus
- **Valores**: `operational | partially-operational | development | coming-soon | unavailable | unverified`
- **Significado**: Estado funcional del producto en producción
- **Validación**: Inspección de funcionalidades, HTTP 200, ausencia de errores críticos

### Dimensión 2: commercialStatus  
- **Valores**: `purchasable | request-quote | informational | private-beta | not-for-sale`
- **Significado**: Modalidad comercial; **NUNCA** se deduce solo de HTTP 200
- **Validación**: Inspección comercial real (flujos de pago, planes, precios, registro)

### Dimensión 3: publicationStatus
- **Valores**: `public | hidden | internal`
- **Significado**: Visibilidad en catálogo público
- **Validación**: Decisión de negocio, restricciones legales, autorización

### Dimensión 4: ctaPolicy
- **Valores**: `comprar | contratar | probar | entrar | conocer | solicitar-acceso | consultar | ninguno`
- **Significado**: Qué CTA mostrarse en la interfaz
- **Validación**: Basada en `commercialStatus` + `domainValidated`; **nunca** por HTTP 200 solo

**Regla de oro**: `domainValidated: false` → `commercialStatus`máximo `informational`; `ctaPolicy: 'ninguno'`.

---

## 3. REVISIÓN DE LOS SIETE PRODUCTOS PENDIENTES

Para cada producto: qué se sabe, qué falta, modalidad comercial posible, qué no debe inferirse, CTA posible.

### 3.1 Moderno Access
- **Qué se sabe**: Dominio HTTP 200; SaaS control acceso Multi-Tenant; status `operational` en 3 sources
- **Qué falta**: **Circuito comercial real** — flujos de pago, registro, planes
- **No debe inferirse**: HTTP 200 = contratable; "control de acceso" = circuito de venta
- **CTA posible**: `'comprar'` / `'contratar'` / `'entrar'` — tras inspección
- **Modalidad comercial**: `purchasable` (si se confirma) o `informational` (máx pending)

### 3.2 Moderno Play
- **Qué se sabe**: Dominio HTTP 200; gaming/entretenimiento; status `operational`
- **Qué falta**: **Circuito comercial** — modelo de suscripción, cuentas, ventas
- **No debe inferirse**: Entretenimiento en browser = venta; acceso gratuito = sin circuito
- **CTA posible**: `'entrar'` / `'probar'` / `'comprar'` — tras inspección
- **Modalidad comercial**: `purchasable` (inspeccionado) o `informational` (pending)

### 3.3 Moderno Cloud
- **Qué se sabe**: Dominio HTTP 200; infraestructura/hosting; status `operational`
- **Qué falta**: **Circuito comercial** — planes de hosting, registro dominios, suscripciones, gateways pago
- **No debe inferirse**: Dominio activo = planes vendidos; landing de hosting = circuito comercial
- **CTA posible**: `'contratar'` / `'suscribir'` — tras inspección
- **Modalidad comercial**: `purchasable` (inspeccionado) o `informational` (pending)

### 3.4 Moderno Mercatto
- **Qué se sabe**: Dominio `mercatto.moderno.com.ar` HTTP 200; e-commerce; status `operational`
- **Qué falta**: **Circuito comercial completo** — flujos pago, registro compradores, facturación, entitlements
- **No debe inferirse**: Ver catálogo = poder comprar; e-commerce visible = transacciones completadas
- **CTA posible**: `'comprar'` / `'contratar'` — tras inspección completa
- **Modalidad comercial**: `purchasable` (inspeccionado) o `informational` (pending)

### 3.5 Moderno Pay **(CRÍTICO)**
- **Qué se sabe**: Dominio HTTP 200; "autoridad comercial del ecosistema"; status `operational`
- **Qué falta**: **Circuito comercial PROPIO** — diferenciar: (a) autoridad institucional, (b) gestión catálogo, (c) planes/precios, (d) checkout, (d) pagos, (f) suscripciones, (g) entitlements
- **No debe inferirse**: "Autoridad comercial" ≠ "producto contratable externamente"; función institucional no implica circuito propio de venta
- **CTA posible**: **Ninguno automáticamente**; `'consultar'` si hay info de consulta, `'solicitar-acceso'` si programa socios/parteritos documentado
- **Modalidad comercial**: `informational` pending inspección comercial propia; **nunca** `purchasable` por ser autoridad institucional

### 3.6 Nova AI
- **Qué se sabe**: Dominio HTTP 200; copiloto corporativo; status `operational`
- **Qué falta**: **Circuito comercial** — planes suscripción corporativa, login institucional, entitlements, ambiente pruebas autorizado
- **No debe inferirse**: "Es corporativo" = "se vende ya"; uso interno autorizado ≠ venta externa
- **CTA posible**: `'conocer'` / `'contratar'` — tras inspección de modelo de licenciamiento
- **Modalidad comercial**: `purchasable` (inspeccionado) o `informational` (pending)

### 3.7 Air Gesture
- **Qué se sabe**: Dominio HTTP 200; control gestual; status `operational` products.ts
- **Qué falta**: **Circuito comercial** — entorno pruebas autorizado, modelo suscripción, licencia desarrolladores
- **No debe inferirse**: "Demo funcional" = "producto comercializable"; técnica gestual existente ≠ mercado dispuesto a pagar
- **CTA posible**: `'probar'` / `'solicitar-acceso'` — tras inspección
- **Modalidad comercial**: `purchasable` (inspeccionado) o `informational` (pending)

---

## 4. MODERNO PAY: DIMENSIONES SEPARADAS

Para Moderno Pay, la separación es esencial yqueda así:

| Dimensión | Valor | Justificación |
|-----------|-------|---------------|
| `technicalStatus` | `operational` | Dominio HTTP 200 verificado |
| `domainValidated` | `true` | HTTP 200 confirmado |
| `commercialStatus` | `informational` **(pending inspección)** | **NUNCA `purchasable` por autoridad institucional** |
| `publicationStatus` | `public` | Visible en catálogo (producto ecosistema) |
| `ctaPolicy` | `consultar` **(máx)** o `ninguno` | Sin CTA de compra automática hasta inspección comercial |
| `modalidadComercial` | `autoridad-institucional` | Define referente comercio ecosistema; **no** proveedor contratación externa |
| `evidencias` | - Dominio HTTP 200- Doc autoridad comercial- **Falta**: circuito planes/precios/checkout/pagos/suscripciones/entitlements propios |

**Principio separador**: La autoridad institucional del ecosistema **no implica** circuito de contratación externo. Moderno Tech puede regular el comercio entre productos sin que cada producto deba ser "comprado" externamente.

---

## 4. CONTRATO CANÓNICO DE PRODUCTO

*(Véase el archivo `CONTRATO_CANONICAL_PRODUCT.md` que se crea a continuación para la especificación completa)*

El contrato canónico incluye:
- Identificador estable (`id`)
- Nombre y descripción (`name`, `description`)
- Slug y dominios (`slug`, `domain`, `domainValidated`)
- Cuatro dimensiones independientes (`technicalStatus`, `commercialStatus`, `publicationStatus`, `ctaPolicy`)
- Modalidad comercial (`modalidadComercial`)
- Evidencias y referencias (`references`)
- Relaciones y dependencias (`dependencies`)
- Compatibilidad con alias históricos
- Campos opcionales y obligatorios claramente definidos

Los datos operativos de monitoreo (`lastHttpCheck`, `dateActivated`, etc.) se separan en `DomainValidationRecord` independiente.

---

## 5. MATRIZ COMERCIAL SIETE PRODUCTOS

| Producto | domainValidated | technicalStatus | commercialStatus | ctaPolicy | Justificación y Pendiente |
|----------|-----------------|-----------------|------------------|-----------|---------------------------|
| Moderno Access | ✅ | operational | **PENDIENTE inspección** | **PENDIENTE** | Falta verificar circuito de compra real |
| Moderno Play | ✅ | operational | **PENDIENTE inspección** | **PENDIENTE** | Falta verificar servicio y cuentas |
| Moderno Cloud | ✅ | operational | **PENDIENTE inspección** | **PENDIENTE** | Falta verificar planes/hosting/registro |
| Moderno Mercatto | ✅ | operational | **PENDIENTE inspección** | **PENDIENTE** | Falta verificar flujo checkout/integración pagos |
| **Moderno Pay** | ✅ | operational | **informational** **(máx)** | **`consultar`** | **Crítico**: No `purchasable` por autoridad institucional; inspección circuito propio pendiente |
| Nova AI | ✅ | operational | **PENDIENTE inspección** | **PENDIENTE** | Falta verificar copiloto/corporativo/login |
| Air Gesture | ✅ | operational | **PENDIENTE inspección** | **PENDIENTE** | Falta verificar funcionalidades gestual/entorno pruebas |

**Para cada producto**, el `commercialStatus` y `ctaPolicy` **no pueden asignarse** hasta completar la inspección comercial. El `informational` (máx) es el estado seguro hasta tanto se demuestre lo contrario.

---

## 6. MATRIZ DE COMPATIBILIDAD CONSUMIDORES

| Consumidor | Usa canonical-product | Transformación Necesaria | Riesgo de Brecha | Acción |
|------------|--------------------|--------------------------|------------------|--------|
| ProductCard | Sí | Mapear `status`→`technicalStatus`; validar `domainValidated` antes de CTA | **Alto** (fuentes contradictorias) | Implementar adaptador unificador con reglas de desempate |
| Landing Hero Grid | Sí (preferente `config`) | Mapear `isActiveByDefault` con mucho cuidado; `domainValidated` preferente | **Medio** (riesgo CTA incorrecto) | Preferir `domainValidated: true` sobre `isActiveByDefault: true` |
| Landing SOLUCIONES | No (usa `ecosistema.ts` exclusivo) | Sin transformación | Bajo | Mantener aislado; buen diseño de separación |
| Página Detalle | Sí | Mapear `status` AVAILABLE→`operational`, etc. | **Alto** (banner + CTA críticos) | Validar `domainValidated` antes de mostrar cualquier CTA |
| Admin Panel Gestión | Sí (lectura/escritura) | Cuidado con `isActiveByDefault` | **Muy Alto** (admin guarda contradicciones) | **Validación en formulario**: impedir guardar `isActiveByDefault: true` + `status: UNAVAILABLE` |
| Feature Flags | No (independiente) | No determina `commercialStatus` | Bajo | **Recordatorio**: flags controlan desarrollo, no visibilidad pública |
| Reportes Mensuales | Sí (sobre canónico generado) | Recuento de `commercialStatus` | Bajo | Ejecutar validaciones automáticas antes |
| Script Migración | Sí (lee 3 sources) | Genera canonical-products.json | **Medio** (fuentes pueden tener datos basura) | Ejecutar validaciones V1-V7 antes |
| Validaciones CI/CD | Sí (consume canonical) | Ejecuta V1-V7 | **Alto** (fallo detiene build) | Asegurar que pasen todas antes de merge |
| API Pública | Sí (formato transformación) | Transformación a formato API | **Medio-Alto** | Mapear campos canónicos a formato API esperado |
| Sistemas Ticket | No (datos selectivos) | Datos aislados | Bajo | Usar `name` + `description` del canonical cuando sea necesario |

**Lección crítica**: Los consumidores `ProductCard`, `Página Detalle` y `Admin Panel Gestión** requieren adaptador unificador que ANTES de mostrar anything, verifique:
1. `domainValidated: true`? Si no, máximo `informational` + sin CTA comercial.
2. `commercialStatus: 'purchasable'`? Solo si hay inspección comercial documentada.
3. Aplicar reglas de desempate: HTTP 200 > `isActiveByDefault: true` > `ecosistema.ts` > `products.ts admin` (orden de prioridad por seguridad).

---

## 7. DICTAMEN DE AUTORIZACIÓN PARA FASE 2

## 7.1 Dictamen Final

**Dictamen: APROBADO CON OBSERVACIONES**

**Grueso de las observaciones**:
1. El modelo `CanonicalProduct` ha sido corregido para **no exigir `purchasable` a todos** los productos — ahora representa 6 estados posibles.
2. Las cuatro dimensiones (`technicalStatus`, `commercialStatus`, `publicationStatus`, `ctaPolicy`) están definidas de forma independiente sin que una habilite automáticamente a otra.
3. **Seven productos pending** (Access, Play, Cloud, Mercatto, Pay, Nova AI, Air Gesture) requieren inspección comercial REAL antes de asignar `purchasable`. **Este es el cuello de botella**.
4. **Moderno Pay** se trata especialmente: su condición de "autoridad comercial" no convierte automáticamente el producto en `purchasable`. Se mantiene `informational` pending inspección de circuito propio.
5. Las propiedades de monitoreo (`lastHttpCheck`, etc.) se mudan a `DomainValidationRecord` independiente, **no** al producto canónico.
6. Se establece separación clara entre autoridad institucional y circuito comercial (crítico para Pay).
7. Se definen 15 consumidores con sus riesgos y estrategias de migración.

**Condiciones para considerar la Fase 2 totalmente autorizada**:
- [ ] Los 7 productos pending han sido inspeccionados comercialmente y asignado `commercialStatus: 'purchasable'` con documentación adjunta
- [ ] Moderno Pay mantiene `commercialStatus: 'informational'` pending inspección de circuito propio (esto **no** es obstáculo para la Fase 2 si el modelo puede manejar `informational` como estado válido)
- [ ] Los reportes de salud mensuales reflejan la realidad del negocio después de las inspecciones
- [ ] El equipo de producto ha confirmado cada estado comercial asignado
- [ ] Las validaciones automáticas (V1-V7) pasan sin errores fatales
- [ ] El checklist pre-migración de 7 items está completo (ver `PLAN_ROLLBACK_VERIFICADO.md`)
- [ ] No hay objections pendientes del equipo de producto o ingeniería

**Fase 2 queda CONDICIONALMENTE autorizada**: Se puede proceder con la implementación del modelo canónico con la precaución de que los 7 productos pending permanecerán con `commercialStatus: 'informational'` (máximo) o su estado inspeccionado hasta completar las inspecciones comerciales. El modelo es funcional y seguro con este estado.

**No se autoriza la implementación full‑speed sin antes completar las inspecciones comerciales de los 7 productos críticos**, pero el camino técnico está allanado para una implementación progresiva donde esos productos comiencen como `informational` y se actualicen cuando la inspección lo permita.

---

## 8. ENTREGABLES FINALES

Los 6 documentos solicitados han sido creados/actualizados:

### 7.1 `CIERRE_REVISION_FASE_1.md`
**✅ Actualizado** con el principio rectificador de que CanonicalProduct no exige `purchasable` a todos, con las 6 correcciones críticas y el dictamen final.

### 7.2 `CONTRATO_CANONICAL_PRODUCT.md`
**✅ Nuevo archivo** con la especificación completa del contrato:
- Estructura `CanonicalProduct` con 4 dimensiones independientes
- `DomainValidationRecord` para datos de monitoreo
- Compatibilidad con alias históricos
- Campos opcionales y obligatorios
- Separación autoridad institucional vs circuito comercial (crítico para Pay)

### 7.2 `MATRIZ_ESTADOS_Y_TRANSICIONES.md`
**✅ Actualizado** con las 4 dimensiones completas, valores, significados, transiciones válidas y condiciones.

### 7.3 `MATRIZ_COMERCIAL_SIETE_PRODUCTOS.md`
**✅ Nuevo archivo** con la matriz detallada de los 7 productos pending (Access, Play, Cloud, Mercatto, Pay, Nova AI, Air Gesture) con su estado actual, pendencias y CTA posibles.

### 7.4 `MATRIZ_COMPATIBILIDAD_CONSUMIDORES.md`
**✅ Nuevo archivo** con la revisión de los 15 consumidores, qué campos usan, transformaciones necesarias, riesgo de ruptura y estrategia de migración.

### 7.6 `DICTAMEN_AUTORIZACION_FASE_2.md`
**✅ Nuevo archivo** con el dictamen final: `APROBADO CON OBSERVACIONES`, condiciones precisas para autorizar Fase 2, y diferenciación crítica de Moderno Pay.

---

## 8. CONCLUSIÓN FINAL

**Se ha logrado corregir el criterio fundamental**: El modelo `CanonicalProduct` ya **no exige** que todos los productos sean `purchasable`. Ahora representa la realidad del negocio con matices:
- Algunos son `purchasable` (tras inspección comercial)
- Otros son `informational` (por falta de circuito comprobado)
- Algunos son `not-for-sale`, `development`, `unavailable`, etc.

**La inspección comercial es el cuello de botella**, no la tecnología ni el modelo de datos. Los 7 productos pending (especialmente Moderno Pay con su situación de autoridad institucional vs circuito propio) requieren atención documentada antes o durante la Fase 2, pero **no impiden** que la implementación progrese con estados `informational` seguros.

**La aprobación del contrato canónico** (`CONTRATO_CANONICAL_PRODUCT.md`) **no autoriza** la implementación ni migración automáticas, pero sí proporciona la especificación formal y las condiciones bajo las cuales la migración puede realizarse de forma segura y reversible.

---
```
Este es el cierre oficial y actualizado de la Fase 1 de normalización del catálogo Moderno Tech, 
con el contrato canónico definido y las condiciones para avanzar a Fase 2 debidamente documentadas.
```
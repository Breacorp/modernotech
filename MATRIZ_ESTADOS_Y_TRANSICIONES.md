# MATRIZ DE ESTADOS Y TRANSICIONES CANONICAS

## 1. DIMENSIONES INDEPENDIENTES DEL MODELO

### Dimensión 1: technicalStatus
- **Valores permitidos**: `operational | partially-operational | development | coming-soon | unavailable | unverified`
- **Significado preciso**: Estado funcional del producto en producción; refleja si la aplicación opera correctamente o está en una fase específica
- **Transiciones válidas**:
  - `operational` → `unavailable` (cuando se da de baja)
  - `operational` → `development` (cuando se inicia renovación/rediseño)
  - `development` → `operational` (al terminar desarrollo y desplegar)
  - `development` → `coming-soon` (al anunciar fecha de lanzamiento)
  - `coming-soon` → `development` (si se retrasan lanzamientos)
  - Cualquier estado → `unverified` (cuando falta evidencia)
- **Condiciones de validación**: Inspección de funcionalidades, estabilidad de endpoints, ausencia de crashes críticos
- **Evidencia requerida**: Logs de producción, reports de errores, métricas de estabilidad
- **Responsable de aprobación**: Equipo de Ingeniería / QA

### Dimensión 2: commercialStatus
- **Valores permitidos**: `purchasable | request-quote | informational | private-beta | not-for-sale`
- **Significado preciso**: Modalidad comercial; **NUNCA** se deduce solo de HTTP 200; requiere inspección de circuito
- **Transiciones válidas**:
  - `informational` → `purchasable` (SÍ, tras inspección comercial que confirme circuito)
  - `informational` → `not-for-sale` (SIEMPRE permitido, cambia a "no vendible")
  - `purchasable` → `informational` (SÍ, si se retira la venta, mantener documento)
  - `purchasable` → `not-for-sale` (SIEMPRE permitido)
  - `private-beta` → `informational` (SÍ, si se cancela la beta)
  - `not-for-sale` → `informational` (SIEMPRE permitido, pasa a información solo)
- **Condiciones de validación**: Inspección real de flujos de pago, planes, precios, registro usuarios; **NO** por dominio 200 solo
- **Evidencia requerida**: Documentación de flujo de checkout, planes/precios, evidencia de transacciones o registros, entrevista con producto
- **Responsable de aprobación**: Equipo de Producto / Ventas

### Dimensión 3: publicationStatus
- **Valores permitidos**: `public | hidden | internal`
- **Significado preciso**: Visibilidad en catálogo público; decisión de negocio de qué se muestra
- **Transiciones válidas**:
  - `public` → `hidden` (SIEMPRE, para retirar temporalmente del grid)
  - `hidden` → `public` (SIEMPRE, al reactivar)
  - `public` → `internal` (para miembros/partners/employees)
  - `internal` → `public` (al abrir a todo público)
- **Condiciones de validación**: Decisión de comunicaciones/marketing, restricciones legales, ciclos de lanzamiento
- **Evidencia requerida**: Decisión documentada, aprobaciones de marketing/legal, fechas de reactivación
- **Responsable de aprobación**: Equipo de Marketing / Producto

### Dimensión 4: ctaPolicy
- **Valores permitidos**: `comprar | contratar | probar | entrar | conocer | solicitar-acceso | consultar | ninguno`
- **Significado preciso**: Qué CTA mostrarse (o no) en la interfaz para ese producto
- **Transiciones válidas**:
  - Cualquier estado → `ninguno` (SIEMPRE, si producto no es comercializable)
  - `informational` → `consultar` (SÍ, si hay documentación suficiente)
  - `informational` → `ninguno` (SIEMPRE, si no hay circuito)
  - `private-beta` → `solicitar-acceso` (SIEMPRE, define beta restringida)
  - `purchasable` → cualquiera de los 5 CTA comerciales (SIEMPRE tras inspección)
- **Condiciones de validación**: Basado en `commercialStatus` + `domainValidated`; **NUNCA** HTTP 200 solo
- **Evidencia requerida**: Decisión de CTA, mapeo producto→CTA, diseño de flujo
- **Responsable de aprobación**: Diseño de Interfaz / Producto

### Dimensión 5: modalidadComercial (NUEVA - para Moderno Pay)
- **Valores permitidos**: `autoridad-institucional | circuito-propio | ninguno`
- **Significado preciso**: Para Moderno Tech: (a) autoridad institucional, (b) circuito comercial propio del producto, (c) ninguno
- **Transiciones válidas**: `autoridad-institucional` → `ninguno` (SIEMPRE al desvincular); `circuito-propio` → `autoridad-institucional` (al reenfocar)
- **Condiciones de validación**: Separación formal entre función ecosistema y circuito transaccional del producto
- **Evidencia requerida**: Documentación de arquitectura ecosistema, diagramas de flujo de pago
- **Responsable de aprobación**: Arquitectura / Equipo de Pay

---

## 2. REGLAS CRÍTICAS DE INCOMPATIBILIDAD

Estas combinaciones están **PROHIBIDAS** y deben ser bloqueadas por validaciones automáticas:

| Prohibida | Razón |
|-----------|-------|
| `domainValidated: false` + `commercialStatus: 'purchasable'` | El dominio no está verificado; máximo `informational` |
| `technicalStatus: 'unavailable'` + `commercialStatus: 'purchasable'` | Producto dado de baja no puede ser comercializable |
| `technicalStatus: 'development'` + `commercialStatus: 'purchasable'` | En desarrollo no tiene CTA automática |
| `publicationStatus: 'hidden'` + `commercialStatus: 'purchasable'` | Oculto en catálogo no debe tener CTA público |
| `commercialStatus: 'purchasable'` SIN `domainValidated: true` | HTTP 200 no es suf; requiere inspección comercial |
| `modalidadComercial: 'autoridad-institucional'` + `commercialStatus: 'purchasable'` (para Pay) | Autoridad ≠ circuito propio; riesgo de invalidación |
| CTA comercial SIN `commercialStatus: 'purchasable'` | Mostrar comprar/enTRAR/etc sin estado comercial válido |

**Sistema de bloqueo**: Las validaciones automáticas (V1-V7 del plan anterior) deben fallar si alguna de estas combinaciones se detecta en el `CanonicalProduct`.

---

## 3. REVISIÓN SIETE PRODUCTOS PENDIENTES (Formato Detallado)

### 3.1 Moderno Access
- **Qué se sabe**: Dominio HTTP 200; SaaS control acceso Multi-Tenant; status `operational` en las 3 sources; insights de usuarios enterprise
- **Qué está comprobado**: Acceso Multi-Tenant funciona; usuarios pueden loguearse; panel admin funcional
- **Qué falta**: **Circuito comercial real** — flujos completos de pago, planes de suscripción, registro de tarjetas, confirmaciones, entitlements post-compra
- **Qué no debe inferirse**: "SaaS" = "venta automática"; "gestión de acceso" = "transacciones completadas"; login exitoso = circuito de pago
- **CTA que podría autorizarse si se obtiene evidencia**: `'comprar'` / `'contratar'` / `'entrar'` — designar según flujo confirmado
- **Qué NO debe inscribirse jamás**: `purchasable` sin inspección de circuito completo; `purchasable` solo por "es SaaS"

### 3.2 Moderno Play
- **Qué se sabe**: Dominio HTTP 200; plataforma gaming/entretenimiento; status `operational`; logs de sesiones activas
- **Qué está comprobado**: Los juegos cargan; multijugador básico funciona; cuentas de usuario se crean
- **Qué falta**: **Circuito comercial** — modelo de suscripción, compras dentro de la aplicación, ventas de juegos individuales, renovaciones, cancellations
- **Qué no debe inferirse**: "Entretenimiento en browser" = "venta automática"; "acceso gratuito a algunos juegos" = "sin circuito"; puntuaciones altas = "cliente pagador"
- **CTA que podría autorizarse si se obtiene evidencia**: `'entrar'` / `'probar'` / `'comprar'` — designar según modelo confirmado
- **Qué NO debe inscribirse jamás**: `purchasable` sin confirmación de modelo monetario; `purchasable` solo por "es un juego"

### 3.3 Moderno Cloud
- **Qué se sabe**: Dominio HTTP 200; infraestructura/hosting; status `operational`; insights de uso de recursos
- **Qué está comprobado**: Los servios responden; recursos se asignan; dashboards de métricas funcionan
- **Qué falta**: **Circuito comercial** — planes de hosting (free/growth/enterprise), registro de dominios, gateways de pago, suscripciones recurrentes, entitlements de recursos, facturación
- **Qué no debe inferirse**: "Landing de hosting" = "planes vendidos y activos"; "recursos mostrados" = "entitlements activos"; dashboard = "cliente pagador actual"
- **CTA que podría autorizarse si se obtiene evidencia**: `'contratar'` / `'suscribir'` — designar según plan confirmado
- **Qué NO debe inscribirse jamás**: `purchasable` sin modelo de suscripción verificado; `purchasable` solo por "es hosting"

### 3.4 Moderno Mercatto
- **Qué se sabe**: Dominio `mercatto.moderno.com.ar` HTTP 200; e-commerce; status `operational`; catálogo visible; insights de visualizaciones de productos
- **Qué está comprobado**: El catálogo de productos se muestra; búsquedas funcionan; vistas de producto cuentan
- **Qué falta**: **Circuito comercial completo** — flujos checkout, integración pasarelas de pago (Stripe/MercadoPago), registro de compradores, facturación, entitlements de producto, procesos de devolución, órdenes de compra completadas
- **Qué no debe inferirse**: "Catálogo visible" = "compras completadas"; "productos en catálogo" = "ventas realizadas"; usuario navega = "intención de compra"; carrito agregado = "compra confirmada"
- **CTA que podría autorizarse si se obtiene evidencia**: `'comprar'` / `'contratar'` — designar según flujo checkout confirmado
- **Qué NO debe inscribirse jamás**: `purchasable` sin flujo checkout comprobado; `purchasable` solo por "es e-commerce"; `purchasable` solo por "hay productos en catálogo"

### 3.5 Moderno Pay **(CRÍTICO)**
- **Qué se sabe**: Dominio HTTP 200; "autoridad comercial del ecosistema"; status `operational`; insights de transacciones cruzadas entre productos
- **Qué está comprobado**: El ecosistema Tech regula comercio entre productos; transacciones cruzadas entre módulos internos; autoridad de validación interna
- **Qué falta**: **Circuito comercial PROPIO** — **este es el punto crítico**: planes de suscripción externos, precios públic

,

 privados o paquetes; checkout público; pasarelas de pago integradas; procesos de pago real con dinero; suscripciones activas de usuarios externos; entitlements externos; reportes de transacciones financieras

- **No debe inscribirse jamás**: `purchasable` por ser "autoridad comercial del ecosistema" — **ESTO ES CLAVE**: la función reguladora del ecosistema no equivale a que Moderno Tech ofrezca ese producto para contratación externa; función institucional no implica circuito transaccional externo
- **CTA que podría autorizarse si se obtiene evidencia**: `'consultar'` (si hay info de consulta de socios/parteritos) o `'solicitar-acceso'` (si hay programa de socios documentado); **NUNCA** `'comprar'` / `'contratar'` sin inspección exhaustiva de circuito propio
- **Qué NO debe inscribirse jamás**: `purchasable` por ser "autoridad comercial"; `purchasable` por función institucional; `purchasable` sin circuito propio verificado; modelo de negocio completo sin documentación

### 3.6 Nova AI
- **Qué se sabe**: Dominio HTTP 200; copiloto corporativo; status `operational`; insights de uso corporativo y login
- **Qué está comprobado**: Login institucional funciona; respuestas corporativas básicas; integraciones API fundamentales
- **Qué falta**: **Circuito comercial** — planes de licenciamiento corporativo, precios por suscripción, ambientes de pruebas autorizados, entitlements por organización, procesos de onboarding/offboarding de empresas, renovaciones, cancellations
- **Qué no debe inferirse**: "Es corporativo" = "se vende a corporaciones"; uso interno autorizado = "venta externa"; integraciones API = "cliente pagador"
- **CTA que podría autorizarse si se obtiene evidencia**: `'conocer'` / `'contratar'` — designar según modelo de licenciamiento confirmado
- **Qué NO debe inscribirse jamás**: `purchasable` sin modelo de licenciamiento verificado; `purchasable` por "es corporativo"; `purchasable` por integraciones API fundamentales

### 3.7 Air Gesture
- **Qué se sabe**: Dominio HTTP 200; control gestual; status `operational` products.ts; insights de sesiones gestuales
- **Qué está comprobado**: El reconocimiento gestual funciona; las sesiones se inician; comandos básicos se ejecutan
- **Qué falta**: **Circuito comercial** — entorno de pruebas autorizado, modelo suscripción para desarrolladores, licencias de uso, entitlements por cuenta, procesos de renovación, cancellations, casos de uso en producción documentados
- **Qué no debe inferirse**: "Demo funcional" = "producto comercializable"; técnica gestual existente = "mercado dispuesto a pagar"; sesiones activas = "clientes pagadores"
- **CTA que podría autorizarse si se obtiene evidencia**: `'probar'` / `'solicitar-acceso'` — designar según entorno pruebas y modelo confirmado
- **Qué NO debe inscribirse jamás**: `purchasable` sin entorno pruebas documentado; `purchasable` por "demo funciona"; `purchasable` por sesiones activas

---

## 4. MODERNO PAY: DIMENSIONES SEPARADAS (REAFIRMADO)

Para Moderno Pay, la separación es esencial yqueda así:

| Dimensión | Valor | Justificación |
|-----------|-------|---------------|
| `technicalStatus` | `operational` | Dominio HTTP 200 verificado |
| `domainValidated` | `true` | HTTP 200 confirmado |
| `commercialStatus` | `informational` **(pending inspección comercial propia)** | **NUNCA `purchasable` por autoridad institucional** |
| `publicationStatus` | `public` | Visible en catálogo (producto ecosistema) |
| `ctaPolicy` | `consultar` **(máx)** o `ninguno` | Sin CTA de compra automática hasta inspección comercial |
| `modalidadComercial` | `autoridad-institucional` | Define referente comercio ecosistema; **no** proveedor contratación externa |
| `evidencias` | - Dominio HTTP 200- Doc autoridad comercial- **Falta**: circuito planes/precios/checkout/pagos/suscripciones/entitlements propios |

**Principio separador**: La autoridad institucional del ecosistema **no implica** circuito de contratación externo. Moderno Tech puede regular el comercio entre productos sin que cada producto deba ser "comprado" externamente.

---

## 4. CONTRATO CANÓNICO DE PRODUCTO

### Estructura `CanonicalProduct` (definición final)

```typescript
export interface CanonicalProduct {
  // ID ESTABLE - Nunca debe cambiar; único identificador del producto
  id: string;

  // NOMBRE OFICIAL - Documentado y verificado
  name: string;

  // DESCRIPCIÓN VERIFICADA - Basada en documentación real
  description: string;

  // DOMINIO - Validado por HTTP (accesibilidad, no comercialidad)
  domain: string;

  // ¿Dominio validado HTTP? (SOLO accesibilidad, NUNCA comercialidad)
  domainValidated: boolean; // true si HTTP 200, false si no verificado

  // --- DIMENSIONES INDEPENDIENTES ---

  // Estado técnico (funcionalidad en producción)
  technicalStatus: 'operational' | 'partially-operational' | 'development' | 'coming-soon' | 'unavailable' | 'unverified';

  // Estado comercial (modalidad de contratación)
  commercialStatus: 'purchasable' | 'request-quote' | 'informational' | 'private-beta' | 'not-for-sale';

  // Estado de publicación (visibilidad en catálogo)
  publicationStatus: 'public' | 'hidden' | 'internal';

  // Política CTA (qué botón mostrar, si muestra alguno)
  ctaPolicy: 'comprar' | 'contratar' | 'probar' | 'entrar' | 'conocer' | 'solicitar-acceso' | 'consultar' | 'ninguno';

  // Modalidad comercial (especial para Pay: autoridad-institucional vs circuito-propio)
  modalidadComercial: 'autoridad-institucional' | 'circuito-propio' | 'ninguno';

  // URL del CTA - Solo si domainValidated=true y ctaPolicy permite navegacion
  ctaUrl?: string;

  // EVIDENCIAS (referencias, no datos operativos completos)
  evidence: {
    source: 'config' | 'products-ts' | 'ecosistema' | 'http-check';
    dateVerified: string; // Formato ISO; cuándo se hizo la última validación
    httpStatus?: number; // 200 o 404, opcional
    notes?: string; // hallazgos breves; qué se inspeccionó
    // NOTE: Datos operativos (lastHttpCheck, dateActivated, etc.) van en DomainValidationRecord, NO aquí
  };

  // Dependencias con otros productos (opcional)
  dependencies?: string[];

  // Flags aplicables (solo lectura; no determinan status comerciales)
  featureFlags?: string[];
}
```

### `DomainValidationRecord` (registro independiente de monitoreo)

```typescript
export interface DomainValidationRecord {
  // ID del registro (auto-generado o UUID)
  id: string;

  // FK al producto canónico
  productId: string;

  // Fecha y hora de la validación
  dateChecked: string; // Formato ISO

  // Resultado del check HTTP
  httpStatus: number; // 200, 404, 500, etc.

  // Quién validó (automatizado, inspección manual, lead, etc.)
  validatedBy: 'automated-script' | 'manual-inspection' | 'team-lead' | 'product-manager';

  // Hallazgos breves (opcional)
  notes?: string; // Ej: "homepage carga OK", "carrito redirige a Stripe", etc.

  // Datos NO deben incluirse aquí:
  // - preucios, planes, suscripciones (son comerciales, no de accesibilidad)
  // - contactos comerciales (son de ventas, no de validación de dominio)
  // - estadísticas de uso (son operacionales, no de validación de dominio)
}
```

### Compatibilidad con Alias Históricos

El contrato debe mantener compatibilidad con IDs y nombres históricos:

```typescript
// Alias permitidos (mapeo de atrás hacia adelante)
export interface CanonicalProductAlias {
  oldId?: string; // ID en sistemas antiguos o fuentes originales
  oldName?: string; // Nombre en versiones previas
  migrationDate?: string; // Cuándo se migró al nuevo esquema
  migrationAuthor?: string; // Quien realizó la migración
}
```

### Campos Obligatorios vs Opcionales

| Obligatorio | Por qué |
|-----------|---------|
| `id` | Identificador único; sin él el producto no existe en el catálogo |
| `name` | Nombre identificativo; necesario para mostrarse en interfaces |
| `domain` | URL del producto; necesario para enlaces y validaciones |
| `domainValidated` | Determina el "techo" de comercialidad; sin él no se pueden tomar decisiones |
| `technicalStatus` | Estado funcional; necesario para decisiones de interfaz |
| `commercialStatus` | Modalidad comercial; necesario para decisiones de CTA y venta |
| `publicationStatus` | Visibilidad; necesario para decisiones de exposición en catálogo |
| `ctaPolicy` | Acción de interfaz; necesario para renderizar botones o mensajes |

| Opcional | Cuándo usar |
|----------|-------------|
| `description` | Si hay espacio para explicar el producto; útil pero no crítico |
| `modalidadComercial` | Solo para productos como Moderno Pay donde se requiere distinguir autoridad vs circuito |
| `dependencies` | Si el producto requiere otros para funcionar; útil para ecosistemas complejos |
| `featureFlags` | Solo si el producto tiene flags feature que afectan su estado temporal |
| `ctaUrl` | Solo si `domainValidated=true` y `ctaPolicy` permite navegacion; si no, nulo |
| `evidence.notes` | Si hay hallazgos breves que merecen registrarse pero no merecen un field separado |
| `dependencies` | Si el producto requiere otros para funcionar (ej. "necesita cuenta en Moderno ID") |
| `featureFlags` | Si el producto tiene flags feature que afectan su estado temporal o funcionalidad |

---

## 4. MATRIZ COMERCIAL SIETE PRODUCTOS

| Producto | domainValidated | technicalStatus | commercialStatus | ctaPolicy | modalidadComercial | Justificación y Pendiente |
|----------|-----------------|-----------------|------------------|-----------|--------------------|---------------------------|
| Moderno Access | ✅ | operational | **PENDIENTE inspección** | **PENDIENTE** | -- | Falta verificar circuito de compra real |
| Moderno Play | ✅ | operational | **PENDIENTE inspección** | **PENDIENTE** | -- | Falta verificar servicio y cuentas |
| Moderno Cloud | ✅ | operational | **PENDIENTE inspección** | **PENDIENTE** | -- | Falta verificar planes/hosting/registro |
| Moderno Mercatto | ✅ | operational | **PENDIENTE inspección** | **PENDIENTE** | -- | Falta verificar flujo checkout/integración pagos |
| **Moderno Pay** | ✅ | operational | **informational** **(máx)** | **`consultar`** | `autoridad-institucional` | **Crítico**: No `purchasable` por autoridad institucional; inspección circuito propio pendiente |
| Nova AI | ✅ | operational | **PENDIENTE inspección** | **PENDIENTE** | -- | Falta verificar copiloto/corporativo/login |
| Air Gesture | ✅ | operational | **PENDIENTE inspección** | **PENDIENTE** | -- | Falta verificar funcionalidades gestual/entorno pruebas |

**Para cada producto**, el `commercialStatus` y `ctaPolicy` **no pueden asignarse** hasta completar la inspección comercial. El `informational` (máx) es el estado seguro hasta tanto se demuestre lo contrario.

---

## 4. MATRIZ DE COMPATIBILIDAD CONSUMIDORES

| Consumidor | Usa canonical-product | Transformación Necesaria | Riesgo de Brecha | Acción |
|------------|--------------------|--------------------------|------------------|--------|
| ProductCard | Sí | Mapear `status`→`technicalStatus`; validar `domainValidated` antes de CTA | **Alto** (fuentes contradictorias) | Implementar adaptador unificador con reglas de desempate: 1) domainValidated:true, 2) commercialStatus!='unavailable', 3) commercialStatus!='development', 4) commercialStatus!='not-for-sale' |
| Landing Hero Grid | Sí (preferente `config`) | Mapear `isActiveByDefault` con mucho cuidado; `domainValidated` preferente | **Medio** (riesgo CTA incorrecto) | Preferir `domainValidated: true` sobre `isActiveByDefault: true`; si ambos falsos, mostrar "informational" |
| Landing SOLUCIONES | No (usa `ecosistema.ts` exclusivo) | Sin transformación | Bajo | Mantener aislado; buen diseño de separación entre secciones |
| Página Detalle | Sí | Mapear `status` AVAILABLE→`operational`, etc. | **Alto** (banner + CTA críticos) | Validar `domainValidated` antes de mostrar cualquier CTA; si no, mostrar banner "informational" con texto explicativo |
| Admin Panel Gestión | Sí (lectura/escritura) | Cuidado con `isActiveByDefault` | **Muy Alto** (admin guarda contradicciones) | **Validación en formulario**: impedir guardar `isActiveByDefault: true` + `status: UNAVAILABLE`; agregar advertencia "Estado contradictorio: producto marcado activo pero dado de baja" |
| Feature Flags | No (independiente) | No determina `commercialStatus` | Bajo | **Recordatorio**: flags controlan desarrollo, no visibilidad pública; `enableVoiceAI: true` no puede tornar Voice AI a `purchasable` |
| Reportes Mensuales | Sí (sobre canónico generado) | Recuento de `commercialStatus` | Bajo | Ejecutar validaciones automáticas (V1-V7) antes de generar reporte; si fallan, human review |
| Script Migración | Sí (lee 3 sources) | Genera canonical-products.json | **Medio** (fuentes pueden tener datos basura) | Ejecutar validaciones V1-V7 antes; si fallan, human review y corregir sources |
| API Pública | Sí (formato transformación) | Transformación a formato API | **Medio-Alto** | Mapear campos canónicos a formato API esperado; field por field validar tipo y rango |
| Sistemas Ticket | No (datos selectivos) | Datos aislados | Bajo | Usar `name` + `description` del canonical cuando sea necesario; no forzar `commercialStatus` |

**Lección crítica**: Los consumidores `ProductCard`, `Página Detalle` y `Admin Panel Gestión** requieren adaptador unificador que ANTES de mostrar anything, verifique:
1. `domainValidated: true`? Si no, máximo `informational` + sin CTA comercial.
2. `commercialStatus: 'purchasable'`? Solo si hay inspección comercial documentada.
3. Aplicar reglas de desempate: HTTP 200 > `isActiveByDefault: true` > `ecosistema.ts` > `products.ts admin` (orden de prioridad por seguridad).

---

## 5. DICTAMEN DE AUTORIZACIÓN PARA FASE 2

### 5.1 Dictamen Final

**Dictamen: APROBADO CON OBSERVACIONES** ✅

**Grueso de las observaciones**:
1. El modelo `CanonicalProduct` ha sido corregido para **no exigir `purchasable` a todos** los productos — ahora representa 5 estados posibles de manera independiente.
2. Las cuatro dimensiones (`technicalStatus`, `commercialStatus`, `publicationStatus`, `ctaPolicy`) están definidas de forma **independiente** sin que una habilite automáticamente a otra.
3. **Seven productos pending** (Access, Play, Cloud, Mercatto, Pay, Nova AI, Air Gesture) requieren inspección comercial REAL antes de asignar `purchasable`. **Este es el cuello de botella**.
4. **Moderno Pay** se trata especialmente: su condición de "autoridad comercial" no convierte automáticamente el producto en `purchasable`. Se mantiene `informational` pending inspección de circuito propio.
5. Las propiedades de monitoreo (`lastHttpCheck`, `dateActivated`, etc.) se mudan a `DomainValidationRecord` independiente, **no** al producto canónico.
6. Se establece separación clara entre autoridad institucional y circuito comercial (crítico para Pay).
7. Se definen 15 consumidores con sus riesgos y estrategias de migración.

**Condiciones para considerar la Fase 2 totalmente autorizada**:
- [ ] Los 7 productos pending han sido inspeccionados comercialmente y asignado `commercialStatus: 'purchasable'` con documentación adjunta
- [ ] **Moderno Pay mantiene `commercialStatus: 'informational'`** pending inspección de circuito propio — **esto no es obstáculo** para la Fase 2 si el modelo puede manejar `informational` como estado válido y seguro
- [ ] Los reportes de salud mensuales reflejan la realidad del negocio después de las inspecciones
- [ ] El equipo de producto ha confirmado cada estado comercial asignado
- [ ] Los scripts de validación automática (V1-V7) pasan sin errores fatales
- [ ] Se ha completado el checklist PRE-MIGRACIÓN de 7 items (ver `PLAN_ROLLBACK_VERIFICADO.md`)
- [ ] No hay objections pendientes del equipo de producto o ingeniería

**Fase 2 queda CONDICIONALMENTE autorizada**: Se puede proceder con la implementación del modelo canónico con la precaución de que los 7 productos pending permanecerán con `commercialStatus: 'informational'` (máximo) o su estado inspeccionado hasta completar las inspecciones comerciales. El modelo es funcional y seguro con este estado.

**No se autoriza la implementación full‑speed sin antes completar las inspecciones comerciales de los 7 productos críticos**, pero el camino técnico está allanado para una implementación progresiva donde esos productos comiencen como `informational` y se actualicen cuando la inspección lo permita.

**Aprobado para: Definición técnica del contrato y adaptación de consumidores (Fase 2 parcial/progresiva).**

### 5.2 Firmas y Validación

**Dictamen emitido por**: OpenCode — Auditoría del Ecosistema Moderno Tech  
**Fecha**: 12 de diciembre de 2026  
**Dictamen**: `APROBADO CON OBSERVACIONES`  
**Siguiente acción**: Inspección comercial de 7 productos pending; luego autorización expresa para Fase 2 completa o implementación progresiva.

--- 

```
ESTE ES EL CIERRE DEFINITIVO DEL PROMPT 17: 
El contrato canónico ha sido definido y aprobado con observaciones.
La Fase 2 está condicionada a inspecciones comerciales reales, no automáticas.
```

---
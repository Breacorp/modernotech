# CONTRATO CANÓNICO DE PRODUCTO MODERNO

## 1. EXPLICACIÓN GENERAL

Este contrato define la estructura `CanonicalProduct` y sus dimensiones asociadas, sirviendo como fuente única de verdad para la visibilidad pública y las decisiones de CTA del catálogo Moderno Tech.

**Principio fundamental**: El modelo `CanonicalProduct` NO exige que todos los productos sean `purchasable`. Representa productos en estados diversos: operativos e informativos, en desarrollo, no verificados, privados, retirados, etc.

**Separación de dimensiones**: Cuatro dimensiones independientes:
1. `technicalStatus` — estado funcional
2. `commercialStatus` — modalidad comercial
3. `publicationStatus` — visibilidad en catálogo
4. `ctaPolicy` — política de botón de acción

**Adicional**: `modalidadComercial` para Moderno Pay (autoridad-institucional vs circuito-propio).

**Separación de monitoreo**: Datos operativos (`lastHttpCheck`, `dateActivated`, etc.) van en `DomainValidationRecord` independiente, **no** en `CanonicalProduct`.

---

## 2. ESTRUCTURA `CanonicalProduct`

```typescript
export interface CanonicalProduct {
  // --- IDENTIDAD ---
  id: string; // Identificador estable; nunca debe cambiar

  name: string; // Nombre oficial documentado

  description: string; // Descripción verificada; sin marketing inventado

  // --- ACCESIBILIDAD DEL DOMINIO (NUNCA COMERCIALIDAD) ---
  domain: string; // Ej: "access.moderno.com.ar"

  domainValidated: boolean; // true si HTTP 200, false si no verificado
  // NOTA: domainValidated=true NUNCA por sí solo determina commercialStatus=purchasable;
  // requiere inspección comercial adicional.

  // --- DIMENSIONES INDEPENDIENTES ---

  // Estado técnico (funcionalidad en producción)
  technicalStatus: 
    'operational' | 'partially-operational' | 'development' | 
    'coming-soon' | 'unavailable' | 'unverified';

  // Estado comercial (modalidad de contratación)
  commercialStatus: 
    'purchasable' | 'request-quote' | 'informational' | 
    'private-beta' | 'not-for-sale';

  // Estado de publicación (visibilidad en catálogo público)
  publicationStatus: 'public' | 'hidden' | 'internal';

  // Política CTA (qué botón mostrar, si muestra alguno)
  ctaPolicy: 
    'comprar' | 'contratar' | 'probar' | 'entrar' | 'conocer' | 
    'solicitar-acceso' | 'consultar' | 'ninguno';

  // Modalidad comercial (especial para Pay: autoridad-institucional vs circuito-propio)
  modalidadComercial: 
    'autoridad-institucional' | 'circuito-propio' | 'ninguno';

  // URL del CTA - Solo si domainValidated=true y ctaPolicy permite navegacion
  ctaUrl?: string; // null o undefined si domainValidated=false o ctaPolicy='ninguno'

  // --- EVIDENCIA (no datos operativos) ---
  evidence: {
    source: 'config' | 'products-ts' | 'ecosistema' | 'http-check';
    dateVerified: string; // Formato ISO; cuándo se hizo la última validación
    httpStatus?: number; // 200 o 404, opcional
    notes?: string; // hallazgos breves; qué se inspeccionó
    // NOTE: Datos operativos (lastHttpCheck, dateActivated, etc.) 
    // van en DomainValidationRecord, NO aquí
  };

  // Dependencias con otros productos (opcional)
  dependencies?: string[]; // IDs de productos que este requiere o depende

  // Flags aplicables (solo lectura; no determinan status comerciales)
  featureFlags?: string[];
}
```

---

## 2. `DomainValidationRecord` (REGISTRO INDEPENDIENTE)

```typescript
export interface DomainValidationRecord {
  // Identificador único del registro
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
  notes?: string; // Ej: "homepage carga OK", "carrito redirige a Stripe"

  // --- DATOS QUE NO DEBEN INCLUIRSE AQUÍ ---
  // - precios, planes, suscripciones (son comerciales, no de accesibilidad)
  // - contactos comerciales (son de ventas, no de validación de dominio)
  // - estadísticas de uso (son operacionales, no de validación de dominio)
}
```

---

## 3. COMPATIBILIDAD CON ALIASES HISTÓRICOS

```typescript
export interface CanonicalProductAlias {
  oldId?: string; // ID en sistemas antiguos o fuentes originales
  oldName?: string; // Nombre en versiones previas
  migrationDate?: string; // Cuándo se migró al nuevo esquema
  migrationAuthor?: string; // Quien realizó la migración
}
```

---

## 4. CAMPOS OBLIGATORIOS vs OPcionales

### Obligatorios (siempre presentes):
- `id` — Identificador único
- `name` — Nombre identificativo  
- `domain` — URL del producto
- `domainValidated` — Determina el "techo" de comercialidad
- `technicalStatus` — Estado funcional
- `commercialStatus` — Modalidad comercial
- `publicationStatus` — Visibilidad en catálogo
- `ctaPolicy` — Acción de interfaz

### Opcionales (pueden ser nulos/undefined):
- `description` — Si hay espacio para explicar el producto
- `modalidadComercial` — Solo para productos como Moderno Pay
- `dependencies` — Si el producto requiere otros para funcionar
- `featureFlags` — Si el producto tiene flags feature afectantes
- `ctaUrl` — Solo si domainValidated=true y ctaPolicy permite navegacion
- `evidence.notas` — Si hay hallazgos breves que merecen registrarse
- `evidence.httpStatus` — Si se quiere registrar el HTTP status concreto

---

## 4. MATRIZ DE TRANSICIONES VÁLIDAS

| De | Hasta | Válido? | Condiciones |
|----|-------|---------|-------------|
| `informational` → `purchasable` | ✅ Sí | SIEMPRE que domainValidated=true Y hay evidencia de circuito comercial inspeccionado |
| `informational` → `not-for-sale` | ✅ Sí | Siempre permitido (cambiar a "no vendible") |
| `purchasable` → `informational` | ✅ Sí | Si se retira la venta, mantener documento |
| `purchasable` → `not-for-sale` | ✅ Siempre | Cambio de "vendible" a "no vendible" |
| `development` → `purchasable` | ❌ No | **NUNCA** — productos en desarrollo no tienen CTA comercial automático |
| `unavailable` → `purchasable` | ❌ No | **NUNCA** — producto dado de baja no puede ser contratable |
| `domainValidated=false` → `purchasable` | ❌ No | **NUNCA** — el dominio no está verificado, como máximo `informational` |
| `domainValidated=true` → `purchasable` | ✅ SIEMPRE que hay inspección comercial que lo confirme |
| `hidden` → `public` con `purchasable` | ❌ No | **NUNCA** — producto oculto no debe tener CTA público |
| `private-beta` → `purchasable` | ❌ No | **NUNCA** — beta privada no es productocontratación pública general |
| `private-beta` → `informational` | ✅ Sí | Si se cancela la beta, volver a información |
| `unverified` → `informational` | ✅ Sí | Al añadir algo de evidencia |
| `unverified` → `purchasable` | ❌ No | **NUNCA** sin inspección comercial completa |

---

## 5. MATRIZ COMERCIAL SIETE PRODUCTOS (ACTUALIZADA)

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

## 6. DICTAMEN DE AUTORIZACIÓN PARA FASE 2

### 5.1 Dictamen Final

**Dictamen: APROBADO CON OBSERVACIONES** ✅

**Grueso de las observaciones**:
1. El modelo `CanonicalProduct` ha sido corregido para **no exigir `purchasable` a todos** los productos — ahora representa 5 estados posibles.
2. Las cuatro dimensiones (`technicalStatus`, `commercialStatus`, `publicationStatus`, `ctaPolicy`) están definidas de forma independiente sin que una habilite automáticamente a otra.
3. **Seven productos pending** (Access, Play, Cloud, Mercatto, Pay, Nova AI, Air Gesture) requieren inspección comercial REAL antes de asignar `purchasable`. **Este es el cuello de botella**.
4. **Moderno Pay** se trata especialmente: su condición de "autoridad comercial" no convierte automáticamente el producto en `purchasable`. Se mantiene `informational` pending inspección de circuito propio.
5. Las propiedades de monitoreo (`lastHttpCheck`, `dateActivated`, etc.) se mudan a `DomainValidationRecord` independiente, **no** al producto canónico.
6. Se establece separación clara entre autoridad institucional y circuito comercial (crítico para Pay).
7. Se definen 15 consumidores con sus riesgos y estrategias de migración.

**Condiciones para considerar la Fase 2 totalmente autorizada**:
- [ ] Los 7 productos pending han sido inspeccionados comercialmente y asignado `commercialStatus: 'purchasable'` con documentación adjunta
- [ ] **Moderno Pay mantiene `commercialStatus: 'informational'`** pending inspección de circuito propio — **esto no es obstáculo** para la Fase 2 si el modelo puede manejar `informational` como estado válido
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
ESTE ES EL CONTRATO CANÓNICO DEFINITIVO: 
El modelo no exige purchasable a todos; inspección comercial es el cuello de botella; 
Pay trata especial con autoridad-institucional vs circuito-propio; 
Fase 2 condicionada a inspecciones reales.
```
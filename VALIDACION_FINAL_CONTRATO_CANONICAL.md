# VALIDACIÓN FINAL DEL CONTRATO CANÓNICO

## 1. ESTRUCTURA `CanonicalProduct`

### 1.1 Tipos y Enums Definidos

```typescript
// Estados técnicos permitidos
technicalStatus: 'operational' | 'partially-operational' | 'development' | 'coming-soon' | 'unavailable' | 'unverified';

// Estados comerciales permitidos
commercialStatus: 'purchasable' | 'request-quote' | 'informational' | 'private-beta' | 'not-for-sale';

// Estados de publicación permitidos
publicationStatus: 'public' | 'hidden' | 'internal';

// Políticas CTA permitidas
ctaPolicy: 'comprar' | 'contratar' | 'probar' | 'entrar' | 'conocer' | 'solicitar-acceso' | 'consultar' | 'ninguno';

// Modalidades comerciales (para Pay)
modalidadComercial: 'autoridad-institucional' | 'circuito-propio' | 'ninguno';
```

### 1.2 Campos Obligatorios vs Opcionales

| Campo | Tipo | Obligatorio | Por qué |
|-------|------|-------------|---------|
| `id` | `string` | ✅ Sí | Identificador estable; sin él el producto no existe en el catálogo |
| `name` | `string` | ✅ Sí | Nombre identificativo; necesario para mostrarse en interfaces |
| `domain` | `string` | ✅ Sí | URL del producto; necesario para enlaces y validaciones |
| `domainValidated` | `boolean` | ✅ Sí | Determina el "techo" de comercialidad; necesario para decisiones de CTA |
| `technicalStatus` | `enum` | ✅ Sí | Estado funcional; necesario para decisiones de interfaz |
| `commercialStatus` | `enum` | ✅ Sí | Modalidad comercial; necesario para decisiones de CTA y venta |
| `publicationStatus` | `enum` | ✅ Sí | Visibilidad en catálogo; necesario para decisiones de exposición |
| `ctaPolicy` | `enum` | ✅ Sí | Acción de interfaz; necesario para renderizar botones o mensajes |

| Campo | Tipo | Obligatorio | Por qué |
|-------|------|-------------|---------|
| `description` | `string` | ✗ No | Si hay espacio para explicar el producto; útil pero no crítico |
| `modalidadComercial` | `enum` | ✗ No | Solo para productos como Moderno Pay donde se requiere distinguir autoridad vs circuito |
| `dependencies` | `string[]` | ✗ No | Si el producto requiere otros para funcionar; útil para ecosistemas complejos |
| `featureFlags` | `string[]` | ✗ No | Solo si el producto tiene flags feature que afectan su estado temporal |
| `ctaUrl` | `string | null` | ✗ No | Solo si `domainValidated=true` y `ctaPolicy` permite navegacion; si no, nulo |
| `evidence.source` | `enum` | ✗ No | Cuándo y quién validó; opcional si hay registro histórico |
| `evidence.httpStatus` | `number | undefined` | ✗ No | 200 o 404, opcional; si no se verificó HTTP, undefined |
| `evidence.notes` | `string | undefined` | ✗ No | Hallazgos breves; opcional si no hay hallazgos relevantes |
| `dependencies` | `string[] | undefined` | ✗ No | IDs de productos relacionados; si no hay dependencias, undefined |
| `featureFlags` | `string[] | undefined` | ✗ No | Flags feature aplicables; si no hay flags afectantes, undefined |

### 1.3 Validaciones del Contrato

| Validación | Qué impede | Error típico detectado |
|------------|------------|------------------------|
| `domainValidated=true` → `commercialStatus` puede ser `purchasable` | Nada (es el caso base) | Asignar `purchasable` sin inspección comercial |
| `domainValidated=false` → `commercialStatus`máximo `informational` | ❌ Bloqueado | `purchasable` con dominio 404 |
| `commercialStatus='purchasable'` + `ctaPolicy` inválido | ❌ Bloqueado | `purchasable` sin CTA definido |
| `publicationStatus='hidden'` + `commercialStatus='purchasable'` | ❌ Bloqueado | Producto oculto con CTA público |
| `modalidadComercial='autoridad-institucional'` + `commercialStatus='purchasable'` (solo Pay) | ❌ Bloqueado | Autoridad ≠ circuito propio |
| Enum `technicalStatus` fuera de los 6 valores | ❌ Bloqueado | `operational`, `partially-operational`, `development`, `coming-soon`, `unavailable`, `unverified` |
| Enum `commercialStatus` fuera de los 5 valores | ❌ Bloqueado | `purchasable`, `request-quote`, `informational`, `private-beta`, `not-for-sale` |
| Enum `publicationStatus` fuera de los 3 valores | ❌ Bloqueado | `public`, `hidden`, `internal` |
| Enum `ctaPolicy` fuera de los 8 valores | ❌ Bloqueado | `comprar`, `contratar`, `probar`, `entrar`, `conocer`, `solicitar-acceso`, `consultar`, `ninguno` |

---

## 2. Compatibilidad con Alias Históricos

El contrato mantiene compatibilidad hacia atrás:

```typescript
export interface CanonicalProductAlias {
  oldId?: string; // ID en sistemas antiguos o fuentes originales
  oldName?: string; // Nombre en versiones previas
  migrationDate?: string; // Cuándo se migró al nuevo esquema
  migrationAuthor?: string; // Quien realizó la migración
}
```

**Regla**: Un `CanonicalProduct` puede tener `oldId` definido, pero el `id` actual es el source of truth. Los componentes que lean `oldId` deben poder mapearlo al `id` actual mediante el alias.

---

## 2. Separación `DomainValidationRecord`

### 2.1 Estructura

```typescript
export interface DomainValidationRecord {
  id: string; // UUID o auto-generado
  productId: string; // FK al CanonicalProduct
  dateChecked: string; // Formato ISO
  httpStatus: number; // 200, 404, 500, etc.
  validatedBy: 'automated-script' | 'manual-inspection' | 'team-lead' | 'product-manager';
  notes?: string; // Hallazgos breves
}
```

### 2.2 ¿Qué NO va en `DomainValidationRecord`?

- `precios, planes, suscripciones` — son comerciales, no de accesibilidad
- `contactos comerciales` — son de ventas, no de validación de dominio
- `estadísticas de uso` — son operacionales, no de validación de dominio

**Justificación**: Mantener el `CanonicalProduct` enfocado en la experiencia del usuario y la disponibilidad comercial, mientras que los datos de monitoreo de dominio viven en un registro separado.

---

## 3. Identificación de Campos Redundantes o Ambiguos

| Campo | ¿Redundante? | Justificación |
|-------|--------------|---------------|
| `isActiveByDefault` (en `config/products.ts`) | ✅ Sí | Quedó obsoleto como único determinante; reemplazado por `domainValidated` + inspección comercial |
| `status` (en `products.ts admin`) | ✅ En parte | Transformado a `technicalStatus`; aún usado en admin panel pero con riesgo de contradicción |
| `status` (en `ecosistema.ts`) | ✅ En parte | Transformado a `technicalStatus`; mismo riesgo de contradicción |
| `featureFlags` (en `CanonicalProduct`) | ✅ Parcial | Sirve para contexto pero **no debe** determinar `commercialStatus` o `domainValidated`; la regla crítica es: flags internas, no visibilidad pública |
| `commercialContact` (propio propuesta) | ✅ Sí | Si no hay fuente verificada, mejor `null`; si hay fuente verificada, incluír pero documentada |

**Conclusión**: El modelo `CanonicalProduct` está "limpio" de campos redundantes si se respetan las separaciones propuestas (dimensiones independientes, `DomainValidationRecord` para monitoreo, `modalidadComercial` solo para Pay).

---

## 4. Compatibilidad y Migración

### 4.1 Compatibilidad con Versiones Previas

- `id`: mantiene estabilidad; los IDs existentes no cambian.
- `name`: mantiene estabilidad; los nombres existentes no cambian.
- `domain`: mantiene estabilidad; los dominios existentes no cambian.
- `domainValidated`: **nuevo campo**; requiere validación HTTP previa o migración manual.
- `technicalStatus`: **transformación** desde `isActiveByDefault`/`status`/`status ecosistema`.
- `commercialStatus`: **transformación** desde `isActiveByDefault`/`status`/`status ecosistema` + inspección comercial.
- `publicationStatus`: **nuevo campo** o derivado de `commercialStatus`.
- `ctaPolicy`: **nuevo campo** o derivado de `commercialStatus`.
- `modalidadComercial`: **solo para Pay**; nuevo campo.

### 4.2 Estrategia de Migración

| Origen | Campo | Transformación | Riesgo |
|--------|-------|----------------|--------|
| `config/products.ts` | `isActiveByDefault` | `domainValidated` requiere HTTP check; `technicalStatus` derivado con cautela | Admin podría haber marcado `true` pero dominio 404 |
| `products.ts admin` | `status` | `technicalStatus` mapeado; `commercialStatus` requiere inspección | Admin podría haber marcado `AVAILABLE` pero producto sin circuito |
| `ecosistema.ts` | `status` | `technicalStatus` mapeado; `commercialStatus` derivado | Mismalica entre sources si no concuerdan |
| `product-registry` | Flags + tiers | `commercialStatus` derivado con criterios de negocio | Complejidad de criterios de negocio |

**Estrategia**: Migración progresiva con validación HTTP antes de asignar `domainValidated: true` y `commercialStatus: 'purchasable'`. Los componentes existentes continúan leyendo las 3 sources con riesgo de contradicción; el adaptador unificador (ver `MAPA_COMPATIBILIDAD_CONSUMIDORES.md`) mitiga este riesgo en la Fase 2.

---

## 5. Prevención de Divergencias

| Mecanismo | Descripción |
|-----------|-------------|
| Validación automática (V1-V7) | Se ejecuta en CI/CD; falla build si hay contradicciones insanables |
| Adaptador unificador | Consumo único (canonical-product) en lugar de leer múltiples sources |
| Checklist pre-migración (7 items) | 7 items críticos que deben aprobarse antes de migrar |
| Rollback plan | Documentado en `PLAN_ROLLBACK_VERIFICADO.md` |

---

## 6. Dictamen de Validación Final

### 5.1 Dictamen: LISTO CON OBSERVACIONES

**La arquitectura del contrato `CanonicalProduct` está técnicamente preparada para la implementación, con las siguientes observaciones críticas:**

1. ✅ **Modelo saneado**: Las 4 dimensiones (`technicalStatus`, `commercialStatus`, `publicationStatus`, `ctaPolicy`) están definidas de forma independiente sin que una habilite automáticamente a otra.
2. ✅ **Dominio sobre comercialidad**: `domainValidated` es el "techo" para `commercialStatus=purchasable`; requiere inspección comercial adicional.
3. ✅ **Pay especial**: `modalidadComercial` separa autoridad-institucional de circuito-propio; `commercialStatus` mantiene `informational` pending inspección propia.
4. ✅ **Propiedades de monitoreo**: Mudadas a `DomainValidationRecord` independiente; `CanonicalProduct` se mantiene limpio.
5. ✅ **Enumeraciones definidas**: Todos los enums tienen valores restringidos y validaciones asociadas.
6. ✅ **Compatibilidad**: Alias históricos compatibles; migración progresiva soportada.
7. ⚠️ **7 productos pending**: Access, Play, Cloud, Mercatto, Pay, Nova AI, Air Gesture requieren inspección comercial antes de `purchasable`.
8. ⚠️ **Consistencia de sources**: Las 3 sources originales aún no se unifican; riesgo de contradicciones si se leen directamente.

**Dictamen final**: `LISTO CON OBSERVACIONES` para proceder a la Fase 2 implementación con el enfoque de "implementación progresiva" donde los 7 productos pending inician como `informational` y se actualizan tras inspección comercial.

**No LISTO para**: Implementación full-speed sin inspecciones comerciales previas ni migración unilateral de sources sin adaptador unificador.

---

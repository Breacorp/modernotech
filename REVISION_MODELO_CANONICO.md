# REVISIÓN DEL MODELO CANÓNICO — FASE 1 REVISADA

## Contexto

Se revisa el modelo `CanonicalProduct` propuesto en el Prompt 10 contra los hallazgos de la auditoría y las 6 observaciones críticas del usuario. El objetivo no es defender el modelo existente, sino identificar qué necesita corregirse, qué propiedades mover a registro independiente y cómo ajustar las transiciones para evitar errores de diseño costosos después.

## 1. CRÍTICAS PRINCIPALES AL MODELO ACTUAL

### 1.1 HTTP 200 no es suficiente para `commercialStatus=purchasable`

**Crítica**: En la versión original del modelo, Diffusion y FaceSwap AI se asignaban `purchasable` únicamente porque sus dominios respondían HTTP 200. Esto es **insuficiente e incorrecto**.

**Corrección obligatoria**:
- `domainValidated: true` es **necesaria pero NO suficiente** para `commercialStatus=purchasable`
- Se requiere **inspección comercial adicional**: circuito de compra, planes, precios, registro de usuarios, página post-compra
- **Nueva regla**: Si `domainValidated=true` PERO no hay evidencia de circuito comercial → `commercialStatus: 'informational'` (máximo)
- **Ejemplo**: Diffusion y FaceSwap AI pasan de `purchasable` a `informational` en la matriz depurada

### 1.2 Moderno Pay: autoridad comercial ≠ circuito de contratación

**Crítica**: Clasificar a Moderno Pay automáticamente como `purchasable` porque es la "autoridad comercial del ecosistema" es un salto lógico injustificado.

**Corrección obligatoria**:
- `commercialStatus` de Pay debe definirse por **inspección real**, no por su función institucional
- Se requiere verificar: ¿Existen planes de suscripción? ¿Hay página de checkout? ¿Hay registro de usuarios pagantes?
- **Propuesta**: Mantener a Pay con `domainValidated: true` y `commercialStatus: 'PENDIENTE INSPECCIÓN'` hasta tanto se verifique el circuito comercial, igual que cualquier otro producto

### 1.3 Modelos `domainValidated`, `dateActivated`, `lastHttpCheck` en el producto canónico

**Crítica**: Propone incluirse `lastHttpCheck`, `dateActivated`, `httpCheckMethod` dentro de `CanonicalProduct`.

**Corrección obligatoria**:
- **ESTAS PROPIEDADES NO CORRESPONDEN al producto canónico**. Son métricas de monitoreo de operaciones/DNS que pertenecen a un `DomainValidationRegistry` o `ProductMonitoring` independiente.
- **Razón**: El modelo canónico de catálogo público debe mantenerse ligado a la **experiencia del usuario y la disponibilidad comercial**, no a los detalles técnicos de operación de dominio.
- **Solución**: Crear un esquema `DomainValidationRecord` separado que tenga:
  - `productId: string` (FK)
  - `dateChecked: string` (cuándo se hizo el check)
  - `httpStatus: number` (200/404/etc.)
  - `validatedBy: string` (quién verificó)
  - `notes?: string` (hallazgos)
  - Y **NO** formar parte de `CanonicalProduct`

**Corrección en el modelo**: Eliminar `lastHttpCheck`, `dateActivated`, `httpCheckMethod` de `CanonicalProduct`. Si se necesita el dato, crearlo en un registro independiente.

### 1.4 `commercialContact` ficticio o sin fuente

**Crítica**: Propone añadir `commercialContact?: { email: string; form: string }` al producto canónico.

**Corrección obligatoria**:
- **NUNCA** inventar datos de contacto comercial si no hay una fuente real documentada.
- Si el producto tiene información de contacto comercial comprobada, se debe añadir, pero **obligatoriamente debe venir de una fuente verificada** (documentación, panel de admin, comunicación oficial).
- **Si no hay fuente**: Usar `null` o `undefined`, no un contacto inventado.
- **Propuesta**: Sustituir por `commercialContact?: string` (solo texto libre si hay fuente) o suprimir la propiedad y remitir a `DomainValidationRecord` si es necesario rastrear quién contacto al producto.

### 1.5 `private-beta` sin evidencia restringida

**Crítica**: Asignar `private-beta` a productos sin evidencia de beta privada real.

**Corrección obligatoria**:
- `private-beta` solo debe asignarse cuando hay **evidencia documentada** de:
  - Programa beta cerrado con usuarios invitados
  - Formulario de solicitud de acceso con aprobación
  - Comunicación oficial de "solicita acceso para probar"
- **Si no hay evidencia**: Usar `informational` como máximo, o `development` si está en desarrollo, pero **nunca** `private-beta` suposicional.

## 2. AJUSTES AL MODELO `CanonicalProduct`

### 2.1 Modelo revisado (solo propiedades inherentes al producto catálogo):

```typescript
export interface CanonicalProduct {
  id: string;
  name: string;
  description: string;
  domain: string;
  domainValidated: boolean; // ← SOLO: ¿domain responde HTTP 200?
  technicalStatus: 'operational' | 'development' | 'coming-soon' | 'unavailable' | 'unverified';
  commercialStatus: 'purchasable' | 'informational' | 'private-beta' | 'not-for-sale' | 'unverified';
  publicationStatus: 'public' | 'hidden' | 'internal';
  cta: 'comprar' | 'contratar' | 'probar' | 'entrar' | 'conocer' | 'solicitar-acceso' | 'consultar' | null;
  ctaUrl?: string; // ← Solo si domainValidated=true y commercialStatus permite CTA
  evidence: {
    source: 'config' | 'products-ts' | 'ecosistema' | 'http-check';
    dateVerified: string; // cuándo se hizo la última validación
    httpStatus?: number; // 200 o 404, opcional
    notes?: string; // hallazgos breves, opcional
  };
  dependencies?: string[]; // IDs de productos relacionados (opcional, ej. "necesita cuenta en Moderno ID")
}
```

### 2.2 Propiedades mudadas a `DomainValidationRecord` (independiente):

```typescript
// En archivo separado: packages/domain-validation-registry/types.ts

export interface DomainValidationRecord {
  id: string; // UUID o auto-generado
  productId: string; // FK a CanonicalProduct
  dateChecked: string; // Ej: "2026-12-12"
  httpStatus: number; // 200, 404, 500, etc.
  validatedBy: 'automated-script' | 'manual-inspection' | 'team-lead';
  notes?: string; // Hallazgos: "homepage carga OK", "carrito redirige a Stripe", etc.
  // NOTA: NO poner commercialContact, price, ni nenhuma métrica de negocio aquí si
  // no tiene fuente verificada. Solo datos de accesibilidad técnica.
}
```

## 3. ACTUALIZACIÓN DE TRANSICIONES VÁLIDAS

Con el modelo corregido, estas transiciones ahora están bloqueadas o permitidas:

| De | Hasta | Válido? | Condiciones |
|----|-------|---------|-------------|
| `informational` | `purchasable` | ✅ Sí | **SIEMPRE que** `domainValidated=true` **Y** hay evidencia de circuito comercial inspeccionado |
| `informational` | `not-for-sale` | ✅ Sí | Siempre permitido (cambiar a "no vendible") |
| `not-for-sale` | `informational` | ✅ Sí | Cambio de "no vendible" a "información solo" |
| `development` | `purchasable` | ❌ No | **NUNCA** — productos en desarrollo no tienen CTA comercial automático |
| `unavailable` | `purchasable` | ❌ No | **NUNCA** — producto dado de baja no puede ser contratable |
| `domainValidated=false` → `purchasable` | ❌ No | **NUNCA** — el dominio NO está verificado, como máximo `informational` |
| `domainValidated=true` → `purchasable` | ✅ Sí | **SIEMPRE que** haya inspección comercial que lo confirme (ver paso 1.2 y 1.3) |
| `hidden` | `public` con `purchasable` | ❌ No | **NUNCA** — producto oculto no debe tener CTA público |
| `private-beta` | `purchasable` | ❌ No | **NUNCA** — beta privada no es productocontratación pública general |
| `private-beta` → `informational` | ✅ Sí | Si se cancela la beta, volver a información |
| `unverified` → `informational` | ✅ Sí | Al añadir algo de evidencia |
| `unverified` → `purchasable` | ❌ No | **NUNCA** sin inspección comercial completa |

## 3. ACTUALIZACIÓN DE LAS 5 PREGUNTAS CLAVE PARA DEFITIVAR ESTADOS

Para cada producto `PENDIENTE INSPECCIÓN` en la matriz de migración, se debe responder:

| # | Pregunta | Tipo de respuesta | Qué hace determinar |
|---|----------|-------------------|---------------------|
| 1 | ¿El dominio responde HTTP 200 de forma consistente? | `true/false/unknown` | Define `domainValidated` |
| 2 | ¿La aplicación carga sin errores críticos? | `true/false/unknown` | Ayuda a definir `technicalStatus` |
| 3 | ¿Existe un circuito de contratación real (planes, precios, checkout, registro)? | `true/false/unknown` | **Define `commercialStatus`** — ¡este es el paso crítico! |
| 4 | ¿El producto está autorizado para aparecer en catálogo público? | `true/false/unknown` | Define `publicationStatus` |
| 5 | ¿Qué CTA es apropiado ('comprar', 'contratar', 'probar', 'entrar', 'conocer', 'solicitar-acceso', 'ninguno')? | Elección entre opciones | Define el `cta` visible en interfaz |

**Flujo**: Si la respuesta a la pregunta 3 es `false` o `unknown`, el producto **no puede** tener `commercialStatus: 'purchasable'`. Point final.

## 4. checklist DE REVISIÓN PARA INCORPORAR AL MODELO

Antes de aceptar cualquier `CanonicalProduct` como definitivo, verificar:

- [ ] `domainValidated` ha sido determinado por check HTTP real, **no** por `isActiveByDefault` ni suposiciones
- [ ] `commercialStatus` ha sido determinado por inspección comercial, **no** por HTTP 200 solo ni por feature flags
- [ ] No hay propiedades de monitoreo (`lastHttpCheck`, `dateActivated`, etc.) en el modelo — están en registro independiente
- [ ] No hay `commercialContact` inventado — viene de fuente verificada o es `null`
- [ ] `private-beta` solo aparece con evidencia documentada de beta restringida
- [ ] Las transiciones entre states siguen la matriz de válidas (sección 2)
- [ ] Cada producto `purchasable` tiene documentación de inspección comercial adjunta

## 5. LINEAMIENTO PARA FUTURAS ACTUALIZACIONES DEL MODELO

1. **Nunca** añadas propiedades al `CanonicalProduct` sin demostrar que forman parte de la "verdad del producto catálogo público"
2. **Siempre** distingue: `accesibilidad del dominio` (HTTP) vs `disponibilidad comercial` (contratación) vs `funcionamiento técnico` (app operativa)
3. **Los feature flags** (`enableVoiceAI`, etc.) **nunca** son determinantes para `commercialStatus` o `domainValidated`. Son internas de desarrollo.
4. **Las inspecciones comerciales** son responsabilidad del equipo de producto, no del modelo TypeScript. El modelo solo debe reflejar decisiones ya tomadas.
5. **Si tienes duda**: mantén `informational` y agrega nota "inspección en curso" antes que arriesgar `purchasable` sin certeza.

## 6. CONCLUSIÓN REVISADA

El modelo canónico es una herramienta, no una verdad absoluta por sí mismo. Lo que determina si un producto es `purchasable` o no es la **evidencia comercial inspeccionada**, no la accesibilidad del dominio.

Los correcciones importantes son:
1. **Diffusion/FaceSwap**: De `purchasable` a `informational` (HTTP 200 ya no basta)
2. **Moderno Pay**: No asumir `purchasable` por ser autoridad comercial — inspeccionar circuito
3. **Propiedades de monitoreo**: Mudar `lastHttpCheck`, `dateActivated`, etc. a registro independiente `DomainValidationRecord`
4. **`commercialContact`**: Solo si hay fuente verificada, sino `null`
5. **`private-beta`**: Solo con evidencia documentada de beta restringida

**Estado final del modelo**: Aprobado con las correcciones de la sección 1 y la estructura actualizada de la sección 2. Listo para ser usado como base siempre y cuando se cumplan las inspecciones comerciales para cada producto antes de asignar `purchasable`.

---
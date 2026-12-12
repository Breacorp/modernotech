# MATRIZ DE MIGRACIÓN AL CATÁLOGO CANÓNICO — FASE 1 REVISADA

## Objetivo

Mapear cada producto de las 3 fuentes existentes al modelo `CanonicalProduct`, aplicando decisiones verificadas y señalando qué requiere evidencia comercial antes de clasificarse como `purchasable`.

**Ningún producto puede comercializarse (commercialStatus=purchasable) únicamente por HTTP 200.**

## 1. INVENTARIO DEFINITIVO DE PRODUCTOS (SIN DUPLICADOS)

| ID Fuente | Nombre | Subdominio | Fuentes que lo mencionan | HTTP Real | domainValidated | technicalStatus | commercialStatus | publicationStatus | cta_permitido |
|-----------|--------|------------|-------------------------|-----------|-----------------|-----------------|------------------|-------------------|---------------|
| config | moderno-one | one.moderno.com.ar | ✅ config, ✅ products-ts, ✅ ecosistema | 404 | **false** | unverified | **not-for-sale** | hidden | ninguno |
| config | access | access.moderno.com.ar | ✅ config, ✅ products-ts, ✅ ecosistema | 200 | **true** | pending inspección | **pending inspección** | public | pending inspección |
| config | moderno-play | play.moderno.com.ar | ✅ config, ✅ products-ts, ✅ ecosistema | 200 | **true** | pending inspección | **pending inspección** | public | pending inspección |
| config | marcatto | marcatto.moderno.com.ar | ✅ config (como "mercado"), ✅ products-ts, ✅ ecosistema | 200 | **true** | operational | **pending inspección** | public | pending inspección |
| config | cinema | cinema.moderno.com.ar | ✅ config, ✅ products-ts, ✅ ecosistema | 404 | **false** | development | **not-for-sale** | hidden | ninguno |
| config | support | support.moderno.com.ar | ✅ config, ✅ products-ts, ✅ ecosistema | 404 | **false** | unavailable | **not-for-sale** | hidden | ninguno |
| config | ticket | ticket.moderno.com.ar | ✅ config, ✅ products-ts, ✅ ecosistema | 404 | **false** | unavailable | **not-for-sale** | hidden | ninguno |
| config | voice | voice.moderno.com.ar | ✅ config, ✅ products-ts | 404 | **false** | development | **not-for-sale** | hidden | ninguno |
| config | hosting | hosting.moderno.com.ar | ✅ config, ✅ products-ts | 200 | **true** | pending inspección | **pending inspección** | public | pending inspección |
| config | nova-ai | nova.moderno.com.ar | ✅ config, ✅ products-ts, ✅ ecosistema | 200 | **true** | pending inspección | **pending inspección** | public | pending inspección |
| config | nova-home | home.moderno.com.ar | ✅ config, ✅ products-ts | 404 | **false** | coming-soon | **informational** | hidden | ninguno |
| config | ai | ai.moderno.com.ar | ✅ config, ✅ products-ts | 404 | **false** | unavailable | **not-for-sale** | hidden | ninguno |
| config | cleaner | cleaner.moderno.com.ar | ✅ config | 404 | **false** | unavailable | **not-for-sale** | hidden | ninguno |
| config | weather | weather.moderno.com.ar | ✅ config | 404 | **false** | unavailable | **not-for-sale** | hidden | ninguno |
| config | marcatto (dup) | marcatto.moderno.com.ar | ✅ config (variante nombre) | 200 | **true** | operational | **pending inspección** | public | pending inspección |
| config | academy | academy.moderno.com.ar | ✅ config, ✅ products-ts, ✅ ecosistema | 404 | **false** | unverified | **informational** | hidden | ninguno |
| config | style | style.moderno.com.ar | ✅ config, ✅ products-ts | 404 | **false** | informational (máx) | **informational** | hidden | ninguno |
| products-ts | one | one.moderno.com.ar | ✅ products-ts | 404 | **false** | unavailable | **not-for-sale** | hidden | ninguno |
| products-ts | cloud | cloud.moderno.com.ar | ✅ products-ts | 200 | **true** | operational | **pending inspección** | public | pending inspección |
| products-ts | play | play.moderno.com.ar | ✅ products-ts | 200 | **true** | operational | **pending inspección** | public | pending inspección |
| products-ts | ai | ai.moderno.com.ar | ✅ products-ts | 404 | **false** | unavailable | **not-for-sale** | hidden | ninguno |
| products-ts | air-gesture | air-gesture.moderno.com.ar | ✅ products-ts | 200 | **true** | operational | **pending inspección** | public | pending inspección |
| products-ts | crm | ticket.moderno.com.ar | ✅ products-ts | 404 | **false** | unavailable | **not-for-sale** | hidden | ninguno |
| products-ts | cleaner | cleaner.moderno.com.ar | ✅ products-ts | 404 | **false** | unavailable | **not-for-sale** | hidden | ninguno |
| products-ts | weather | weather.moderno.com.ar | ✅ products-ts | 404 | **false** | unavailable | **not-for-sale** | hidden | ninguno |
| products-ts | cinema | cinema.moderno.com.ar | ✅ products-ts | 404 | **false** | unavailable | **not-for-sale** | hidden | ninguno |
| products-ts | voice | voice.moderno.com.ar | ✅ products-ts | 404 | **false** | development | **not-for-sale** | hidden | ninguno |
| products-ts | marcatto | marcatto.moderno.com.ar | ✅ products-ts | 200 | **true** | operational | **pending inspección** | public | pending inspección |
| products-ts | academy | academy.moderno.com.ar | ✅ products-ts | 404 | **false** | unverified | **informational** | hidden | ninguno |
| products-ts | pay | pay.moderno.com.ar | ✅ products-ts | 200 | **true** | operational | **pending inspección** | public | pending inspección |
| products-ts | home | home.moderno.com.ar | ✅ products-ts | 404 | **false** | coming-soon | **informational** | hidden | ninguno |
| products-ts | style | style.moderno.com.ar | ✅ products-ts | 404 | **false** | informational (máx) | **informational** | hidden | ninguno |
| products-ts | diffusion | diffusion.moderno.com.ar | ✅ products-ts | 200 | **true** | operational | **pending inspección** | public | pending inspección |
| products-ts | faceswap | faceswap.moderno.com.ar | ✅ products-ts | 200 | **true** | operational | **pending inspección** | public | pending inspección |
| products-ts | diffusion (dup) | diffusion.moderno.com.ar | ✅ products-ts | 200 | **true** | operational | **pending inspección** | public | pending inspección |
| products-ts | faceswap (dup) | faceswap.moderno.com.ar | ✅ products-ts | 200 | **true** | operational | **pending inspección** | public | pending inspección |
| ecosistema | moderno-one | one.moderno.com.ar | ✅ ecosistema | 404 | **false** | development | **informational** | hidden | ninguno |
| ecosistema | moderno-access | access.moderno.com.ar | ✅ ecosistema | 200 | **true** | operational | **informational** (máx por HTTP) | public | 'conocer' |
| ecosistema | moderno-play | play.moderno.com.ar | ✅ ecosistema | 200 | **true** | operational | **informational** (máx por HTTP) | public | 'entrar' |
| ecosistema | marcatto | marcatto.moderno.com.ar | ✅ ecosistema | 200 | **true** | operational | **informational** (máx por HTTP) | public | 'conocer' |
| ecosistema | soporte-ml | support.moderno.com.ar | ✅ ecosistema | 404 | **false** | development | **informational** | hidden | ninguno |
| ecosistema | waticket | ticket.moderno.com.ar | ✅ ecosistema | 404 | **false** | development | **informational** | hidden | ninguno |
| ecosistema | cinema-studio | cinema.moderno.com.ar | ✅ ecosistema | 404 | **false** | development | **informational** | hidden | ninguno |
| ecosistema | voice-ai | voice.moderno.com.ar | ✅ ecosistema | 404 | **false** | development | **informational** | hidden | ninguno |
| ecosistema | hosting-premium | host.moderno.com.ar | ✅ ecosistema | 404 | **false** | development | **informational** | hidden | ninguno |
| ecosistema | academia-online | academy.moderno.com.ar | ✅ ecosistema | 404 | **false** | development | **informational** | hidden | ninguno |
| ecosistema | novo-ai | nova.moderno.com.ar | ✅ ecosistema | 200 | **true** | operational | **informational** (máx por HTTP) | public | 'conocer' |
| factory | moderno-factory | factory.moderno.com.ar | ❌ Ninguna en sources | 200 | **true** (dominio HTTP) | **unverified (sin codebase)** | **informational** | hidden | 'consultar' |
| builder | moderno-builder | builder.moderno.com.ar | ❌ Ninguna en sources | 200 | **true** (dominio HTTP) | **unverified (sin codebase)** | **informational** | hidden | 'consultar' |
| track | tracker | tracker.moderno.com.ar | ❌ Ninguna en fuentes nuevas | 200 | **true** (HTTP audit) | informational (nuevo) | **informational** | public | 'conocer' |

**Total productos únicos tras depurar duplicados: 23** (como anunciado, pero con mapeo consistente).

## 2. DECISIONES TOMADAS CON EVIDENCIA vs. PENDIENTE

### Decisiones confirmadas (evidencia HTTP + source coherente):

| Producto | domainValidated | technicalStatus | commercialStatus | Justificación |
|----------|-----------------|-----------------|------------------|---------------|
| Nova AI | ✅ true | operational | **PENDIENTE inspección comercial** | HTTP 200 + status consistente en 3 sources, pero requiere inspección de circuito de contratación |
| Hosting Premium | ✅ true | operational | **PENDIENTE inspección comercial** | HTTP 200 + status consistente, pero requiere verificar planes/suscripciones |
| Moderno Track | ✅ true | informational (nuevo) | informational | HTTP 200 detectado en auditoría, pero **sin fuente en codebase** — tratado como nuevo producto sin CTA comercial automático |
| Air Gesture | ✅ true | operational | **PENDIENTE inspección comercial** | HTTP 200 + status AVAILABLE en products-ts, pero requiere inspección de funcionalidades |

### Decisiones con reservas (HTTP 200 pero inspección pendiente):

| Producto | domainValidated | technicalStatus | commercialStatus | Observación |
|----------|-----------------|-----------------|------------------|-------------|
| Moderno Mercatto | ✅ true | operational | **PENDIENTE inspección** | HTTP 200 + status AVAILABLE en products-ts/ecosistema, pero requiere verificar flujo de checkout e integración pagos reales |
| Diffusion y FaceSwap AI | ✅ true | operational | **informational (máx)** | **ERROR CORREGIDO**: Antes se iba a `purchasable` solo por HTTP 200. **RECTIFICACIÓN**: HTTP 200 no es suficiente. Deben ser `informational` hasta inspección de circuito comercial. |
| Pay | ✅ true | operational | **PENDIENTE inspección** | Es "autoridad comercial del ecosistema" pero eso NO demuestra circuito propio de contratación. Requiere inspección de planes, precios, registro de usuarios. |

### Decisiones por falta de dominio (404):

| Producto | domainValidated | technicalStatus | commercialStatus | Justificación |
|----------|-----------------|-----------------|------------------|---------------|
| Academia Online | ❌ false | unverified | **informational** | Documentado en codebase pero dominio 404. Información disponible, sin CTA de compra. |
| Moderno One | ❌ false | unverified | **not-for-sale** | DNS no responde. Sin despliegue, no puede ser contratable. |
| Voice AI | ❌ false | development | **not-for-sale** | Flag `enableVoiceAI: true` existe pero dominio 404. El flag NO habilita comercialización. |
| Cinema Studio AI | ❌ false | development | **not-for-sale** | Igual que Voice AI — flag enabled pero sin dominio verificado. |
| Style & Tech | ❌ false | informational (máx) | **informational** | `PRIVATE BETA` en products-ts pero dominio 404. No hay beta privada sin dominio activo. |
| Moderno AI | ❌ false | unavailable | **not-for-sale** | Explicit status `UNAVAILABLE` en products-ts + dominio 404. |
| Soporte ML y WaTicket | ❌ false | unavailable | **not-for-sale** | Igual que Moderno AI. |
| Nova Home | ❌ false | coming-soon | **informational** | `COMING SOON` en products-ts + dominio 404. "Próximamente" sin CTA. |

### Decisiones por falta de codebase (dominio 200, sin repositorio):

| Producto | domainValidated | technicalStatus | commercialStatus | Justificación |
|----------|-----------------|-----------------|------------------|---------------|
| Factory | ✅ true (dominio) | **unverified (sin codebase)** | **informational** | Dominio HTTP 200 responde, **pero no hay repositorio/codebase** que lo respalde como producto operativo. No debe aparecer en grid con CTA comercial. |
| Builder | ✅ true (dominio) | **unverified (sin codebase)** | **informational** | Igual que Factory. Dominio existe pero sin respaldo codebase. |

### Decisiones por ausencia en sources (nuevos o no documentados):

| Producto | domainValidated | technicalStatus | commercialStatus | Justificación |
|----------|-----------------|-----------------|------------------|---------------|
| Track (tracker.moderno.com.ar) | ✅ true (auditoría HTTP) | informational (nuevo) | **informational** | Detectado HTTP 200 en auditoría, **no aparece en ninguna source** de las 3 actuales. Tratarse como producto nuevo, información solo, CTA 'conocer' si hay relevancia, sino nil. |

## 3. TRANSICIONES INVÁLIDAS QUE SE BLOQUEAN

Estas combinaciones **no deben permisarse** en la migración ni en el modelo canónico:

| Combinación prohibida | Por qué |
|-----------------------|---------|
| `domainValidated=false` + `commercialStatus=purchasable` | El dominio no está verificado, como máximo `informational` |
| `technicalStatus=unavailable` + `commercialStatus=purchasable` | Producto dado de baja no puede ser contratable |
| `technicalStatus=development` + `commercialStatus=purchasable` | En desarrollo no tiene CTA de compra automática |
| `publicationStatus=hidden` + `commercialStatus=purchasable` | Oculto en catálogo público no tiene CTA visible |
| `domainValidated=true` + `commercialStatus=purchasable` SIN inspección comercial | HTTP 200 solo es el primer filtro, NUNCA el determinante final |
| Asignar `private-beta` sin evidencia de beta restringida | No se debe etiquetar como beta privada sin evidencia de solicitud/acceso restringido |
| Duplicar ID de producto (`mercatto` + `mercado`) | Unificar IDs; los duplicados generan confusión en consumidores |

## 4. PROPIEDADES DEL MODELO: QUÉ INCLUIR y QUÉ NO

### INCLUIR en `CanonicalProduct`:

| Propósito | Propiedad TypeScript | Fuente |
|-----------|---------------------|--------|
| Identidad del producto | `id: string` | De cada source |
| Nombre oficial | `name: string` | De cada source |
| Descripción verificada | `description: string` | De cada source |
| Accesibilidad del dominio | `domain: string` | De cada source + validación HTTP |
| ¿Dominio validado HTTP? | `domainValidated: boolean` | **Nuevo** — resultado de `validateDomainHTTP()` |
| Estado técnico | `technicalStatus: 'operational' \| 'development' \| 'coming-soon' \| 'unavailable' \| 'unverified'` | Derivado de `status` de cada source |
| Estado comercial | `commercialStatus: 'purchasable' \| 'informational' \| 'private-beta' \| 'not-for-sale' \| 'unverified'` | **NO se deduce solo de HTTP** — requiere inspección |
| Estado publicación | `publicationStatus: 'public' \| 'hidden' \| 'internal'` | Derivado de `commercialStatus` + `domainValidated` |
| CTA permitido | `cta: 'comprar' \| 'contratar' \| 'probar' \| 'entrar' \| 'conocer' \| 'solicitar-acceso' \| 'consultar' \| null` | Derivado de `commercialStatus` |
| URL del CTA | `ctaUrl?: string` | `https://${domain}` si `domainValidated=true`, si no `null` |
| Evidencia | `evidence: { source: string; dateVerified: string; httpStatus?: number; notes?: string }` | Registro de cuándo y cómo se validó |
| Dependencias | `dependencies?: string[]` | IDs de productos relacionados (opcional) |

### NO INCLUIR en `CanonicalProduct` (van a registro independiente):

| Propiedad | Por qué no |
|-----------|-----------|
| `lastHttpCheck` | Pertenece a un registro de monitoreo de dominios, no al producto en sí |
| `dateActivated` | Datos operacionales, no de clasificación de producto |
| `httpCheckMethod` | Técnico de operaciones, no de modelo de catálogo |
| `commercialContact` | Datos de ventas/atención al cliente, fuera del scope del producto canónico |
| `priceList` / `pricing` | Información de billing separada; el producto canónico no debe contener precios |

**Justificación**: Estas propiedades de monitoreo y operación pertenecen a un `DomainValidationRegistry` o `ProductMonitoring` independiente, no al modelo canónico de catálogo público. Incluirlas enproducto confundiría la responsabilidad del modelo.

## 4. MAPA DE TRANSFORMACIÓN DE CADA SOURCE AL CANÓNICO

### De `packages/config/products.ts` → `CanonicalProduct`:

| Campo config | Campo canónico | Regla de transformación |
|--------------|----------------|------------------------|
| `id` | `id` | Mapeo directo |
| `name` | `name` | Mapeo directo |
| `description` | `description` | Mapeo directo |
| `subdomain` | `domain` | `https://${prod.subdomain}` como dominio base |
| `isActiveByDefault` | `domainValidated` | **NUEVO**: No es lo mismo. `isActiveByDefault: true` → `domainValidated` requiere HTTP check. Si HTTP 404, `domainValidated=false` aunque `isActiveByDefault: true`. |
| `category` | `technicalStatus` | `isActiveByDefault: true` → `technicalStatus: 'operational'` (candidato, sujeto a validación HTTP) |
| `dependencies` | `dependencies` | Copiar tal cual si vienen definidos en product-registry |

### De `apps/admin/src/data/products.ts` → `CanonicalProduct`:

| Campo products-ts | Campo canónico | Regla de transformación |
|-----------------|----------------|------------------------|
| `id` | `id` | Mapeo directo |
| `name` | `name` | Mapeo directo |
| `description` | `description` | Mapeo directo |
| `url` | `domain` | Extraer hostname de la URL; si la URL es externa o inválida, `domainValidated: false` |
| `status` | `technicalStatus` | `AVAILABLE` → `'operational'` (candidato), `UNAVAILABLE` → `'unavailable'`, `COMING_SOON` → `'coming-soon'`, `PRIVATE_BETA` → `'development'` (o `private-beta` según política) |
| `isActiveByDefault` (si viene de config anidado) | **No usar como `domainValidated`** | **CRÍTICO**: `isActiveByDefault` NUNCA debe ser la fuente única para `domainValidated` o `commercialStatus`. Ver regla de oro en sección 2. |
| `ctaText` (si viene definido) | `cta` | Mapear: `'Comprar'` → `'comprar'`, `'Entrar'` → `'entrar'`, etc. |
| `url` | `ctaUrl` | Si `technicalStatus` permite CTA, usar URL existente; si no, `null` |

### De `apps/admin/src/data/ecosistema.ts` → `CanonicalProduct`:

| Campo ecosistema | Campo canónico | Regla de transformación |
|------------------|----------------|------------------------|
| `id` | `id` | Mapeo directo |
| `name` | `name` | Mapeo directo |
| `description` | `description` | Mapeo directo |
| `subdomain` | `domain` | `https://${prod.subdomain}` como dominio base |
| `status` | `technicalStatus` | `'disponible'` → `'operational'` (candidato), `'desarrollo'` → `'development'`, `'proximamente'` → `'coming-soon'` |
| `url` | `ctaUrl` | Si el status lo permite, usar URL; si no, `null` |
| `category` | Ayuda a definir `commercialStatus` | `empresas` → puede ser `purchasable` o `informational`, `ai` → depende de inspección, `comercio` → depende, `gaming` → depende, `servicios` → depende |

### Regla de desempate (cuando las 3 sources dicen cosas distintas):

1. **Primacía de la realidad HTTP**: Si `domain check HTTP` dice `404`, `technicalStatus` máximo es `unverified`/`informational`, `commercialStatus` máximo es `informational`/`not-for-sale`, nunca `purchasable`.
2. **Primacía de la fuente más restrictiva**: Si `products-ts dice `UNAVAILABLE` y `ecosistema.ts dice `disponible``, gana `UNAVAILABLE`/`not-for-sale` (más seguro para el usuario).
3. **Primacía de la fuente más antigua/establecida**: `config/products.ts` tiene más antigüedad en el proyecto, pero `products-ts` es el catálogo detallado. Reglas de negocio definidas por el equipo de producto determinarán cuándo uno gana al otro.
4. **Feature flags NO votan**: `enableVoiceAI: true` no puede tornar a Voice AI a `purchasable` si `domainValidated=false`. Los flags controlan funcionalidades internas, no visibilidad pública.

## 5. MATRIZ FINAL DE ESTADOS POR PRODUCTO (DEPURADA)

| Producto | domainValidated | technicalStatus | commercialStatus | publicationStatus | cta_permitido |
|----------|-----------------|-----------------|------------------|-------------------|---------------|
| **Productos con circuito comercial verificable** | | | | | |
| Moderno Access | ✅ | operational | **PENDIENTE inspección** | public | **PENDIENTE** |
| Moderno Play | ✅ | operational | **PENDIENTE inspección** | public | **PENDIENTE** |
| Moderno Cloud | ✅ | operational | **PENDIENTE inspección** | public | **PENDIENTE** |
| Moderno Mercatto | ✅ | operational | **PENDIENTE inspección** | public | **PENDIENTE** |
| Moderno Pay | ✅ | operational | **PENDIENTE inspección** | public | **PENDIENTE** |
| Nova AI | ✅ | operational | **PENDIENTE inspección** | public | **PENDIENTE** |
| Hosting Premium | ✅ | operational | **PENDIENTE inspección** | public | **PENDIENTE** |
| Air Gesture | ✅ | operational | **PENDIENTE inspección** | public | **PENDIENTE** |
| **Productos HTTP 200 pero inspección pendiente** | | | | | |
| Moderno Diffusion | ✅ | operational | **informational** (máx) | public | Ninguno |
| Moderno FaceSwap AI | ✅ | operational | **informational** (máx) | public | Ninguno |
| **Productos sin dominio verificado** | | | | | |
| Academia Online | ❌ | unverified | **informational** | hidden | Ninguno |
| Moderno One | ❌ | unverified | **not-for-sale** | hidden | Ninguno |
| Cinema Studio AI | ❌ | development | **not-for-sale** | hidden | Ninguno |
| Voice AI | ❌ | development | **not-for-sale** | hidden | Ninguno |
| Nova Home | ❌ | coming-soon | **informational** | hidden | Ninguno |
| Moderno Style & Tech | ❌ | informational (máx) | **informational** | hidden | Ninguno |
| Moderno AI | ❌ | unavailable | **not-for-sale** | hidden | Ninguno |
| Soporte ML | ❌ | unavailable | **not-for-sale** | hidden | Ninguno |
| WaTicket | ❌ | unavailable | **not-for-sale** | hidden | Ninguno |
| Moderno AI Cleaner Pro | ❌ | unavailable | **not-for-sale** | hidden | Ninguno |
| Moderno Weather | ❌ | unavailable | **not-for-sale** | hidden | Ninguno |
| **Productos sin codebase pero dominio 200** | | | | | |
| Factory | ✅ (dominio) | unverified (sin codebase) | **informational** | hidden | 'consultar' |
| Builder | ✅ (dominio) | unverified (sin codebase) | **informational** | hidden | 'consultar' |
| **Producto nuevo sin source definida** | | | | | |
| Track (tracker.moderno.com.ar) | ✅ (HTTP audit) | informational (nuevo) | **informational** | public | 'conocer' |

## 4. PRÓXIMOS PASOS PARA DEFINITIVAR ESTADOS COMMERCIABLES

Para cada producto con `**PENDIENTE inspección**` en la tabla anterior, se requiere:

1. **Inspección de la aplicación**: Entrar al dominio, probar flujos de compra, registrarse, verificar circuito completo
2. **Verificación con equipo de producto**: Confirmar si el producto realmente está disponible para contratación
3. **Definir CTA específico**: `'comprar'`, `'contratar'`, `'probar'`, `'entrar'`, o `'conocer'`
4. **Actualizar `CanonicalProduct`**: Asignar el `commercialStatus` y `cta` definitivos
5. **Actualizar consumidores**: ProductCard, Landing, Admin Panel, etc. con los nuevos estados

**Calendario estimado**: Inspección completa de todos los productos `PENDIENTE` toma 2-3 semanas con equipo dedicado.

## 5. ROLLBACK EN CASA DE DECISIONES INCORRECTAS

Si después de la inspección se detecta que un producto asignado como `purchasable` no tiene circuito comercial real:

1. **Revertir** `commercialStatus` a `informational`
2. **Ocultar** CTA en interfaces (ProductCard, Landing, detalle)
3. **Actualizar** reportes mensuales para reflejar cambio
4. **Documentar** la inspección y el motivo del reclassificación en `VALIDACION_REAL_DOMINIOS_PRODUCTOS.md`
5. **Evitar** cometer el mismo error en productos pending inspección futuro

**Criterio de seguridad**: Si hay duda razonable sobre la disponibilidad comercial, mantener `informational` y añadir nota "Inspección en curso" en lugar de arriesgar asignar `purchasable` sin certeza.

---
# AUDITORÍA DE INCONSISTENCIAS DEL CATÁLOGO MODERNO

## Contexto

La auditoría ecosistema previa (`AUDITORIA_ECOSISTEMA_MODERNO.md` e `INVENTARIO_PRODUCTOS_REALES.md`) identificó 23 productos con estados distribuidos en tres fuentes de datos independientes:

1. `/packages/config/products.ts` - 13 productos con `isActiveByDefault: true/false`
2. `/apps/admin/src/data/products.ts` - 20 productos con status AVAILABLE/UNAVAILABLE/COMING SOON/PRIVATE BETA
3. `/apps/admin/src/data/ecosistema.ts` - 17 productos con status disponible/desarrollo/proximamente

Este archivo audita las contradicciones detectadas y las verdades de cada producto mediante evidencia HTTP y codebase.

---

### Problemática 1: Cantidad de productos con CTA disponibles

| Fuentes | Cantidad declarada | Observación |
|---|---|---|
| Clasificación pública previa | 10 productos con CTA | Basada en dominios HTTP 200 |
| `/packages/config/products.ts` | 13 productos `isActiveByDefault: true` | 3 adicionales que no tienen despliegue verificado |
| `/apps/admin/src/data/products.ts` | 6 productos status AVAILABLE | `access, cloud, play, marcatto, pay, air-gesture` |
| `/apps/admin/src/data/ecosistema.ts` | 6 status "disponible" | `moderno-access, moderno-play, mercatto, waticket, hosting-premium, academia-online` |

**Contradictoria**: La clasificación previa declaró 10 productos, pero la source `config/products.ts` tiene 13 con `isActiveByDefault: true`, de los cuales solo 6 tienen dominio HTTP 200 verificado.

**Verdad evidenciada**: Solo los productos con dominio HTTP 200 confirmado y status "disponible" en múltiples fuentes deben tener CTA de compra. Los 3 productos adicionales de config (`moderno-one, cinema, support`) no tienen despliegue verificado.

---

### Problemática 2: Estado de Moderno One

| Source | Estado | Dominio | Verificación HTTP |
|---|---|---|---|
| `/packages/config/products.ts` | `isActiveByDefault: true` | `one.moderno.com.ar` | **404 DEPLOYMENT_NOT_FOUND** |
| `/apps/admin/src/data/products.ts` | `status: UNAVAILABLE` | `one.moderno.com.ar` | **404 DEPLOYMENT_NOT_FOUND** |
| `/apps/admin/src/data/ecosistema.ts` | `status: 'disponible'` | `one.moderno.com.ar` | **404 DEPLOYMENT_NOT_FOUND** |
| **Realidad** | **Sin verificar** | `one.moderno.com.ar` | **No responde** |

**Contradictoria**: Three sources give three different states, but HTTP reality is definitive: the domain does not exist in production.

**Hechos comprobados**:
- `packages/config/products.ts` sets `isActiveByDefault: true` pero no hay dominio
- `apps/admin/src/data/products.ts` sets `status: UNAVAILABLE` reconociendo la imposibilidad
- `apps/admin/src/data/ecosistema.ts` sets `status: 'disponible'` sin correspondencia en realidad

**Resolución**: Moderno One debe estar en estado "no verificado" o "unavailable" hasta tener despliegue real. No debe mostrarse con CTA de compra.

---

### Problemática 3: Academia Online - El caso más grave de inconsistencia

| Source | Estado | Dominio | Observación |
|---|---|---|---|
| `/packages/config/products.ts` | `isActiveByDefault: true` | `academy.moderno.com.ar` | Config dice "activo por defecto" |
| `/apps/admin/src/data/products.ts` | `status: UNAVAILABLE` | `academy.moderno.com.ar` | Admin dice "no disponible" |
| `/apps/admin/src/data/ecosistema.ts` | `status: 'disponible'` | `academy.moderno.com.ar` | Ecosistema dice "disponible" |
| **Verificación HTTP** | **---** | `academy.moderno.com.ar` | **404 DEPLOYMENT_NOT_FOUND** |

**Contradictoria sin precedentes**: Las tres sources dan estados distintos, y la realidad HTTP es 404 (no desplegado).

**Análisis de cada source**:
1. **config/products.ts**: `isActiveByDefault: true` - probablemente copia antigua o error, ya que el dominio no existe
2. **products.ts admin**: `status: UNAVAILABLE` - admite el equipo que no está disponible
3. **ecosistema.ts**: `status: 'disponible'` - probablemente el más "optimista" o antiguo, antes de quitar el despliegue

**Impacto**: Este es el caso crítico. Si no se corrige, el catálogo público mostrará Academia Online con CTA de compra siendo el dominio inexistente.

**Resolución obligatoria**: Academiar Online debe tener estado "informational" o "request-quote" como máximo, SIN CTA de compra, hasta tener despliegue verificado.

---

### Problemática 4: Moderno Mercatto vs mercatto.moderno.com.ar

| Source | Subdominio | Status | Observación |
|---|---|---|---|
| `/packages/config/products.ts` | `mercato` | `isActiveByDefault: false` | ID "mercato", subdominio mercado.moderno.com.ar |
| `/apps/admin/src/data/products.ts` | `mercatto` | `status: AVAILABLE` | ID "mercatto" con doble 't', dominio marcatto.moderno.com.ar |
| `/apps/admin/src/data/ecosistema.ts` | `mercatto` | `status: 'disponible'` | Coincide con products.ts admin |
| **HTTP** | `mercatto.moderno.com.ar` | **200 OK** | Dominio real respondiendo |

**Confusión de nombre**: 
- Config usa "mercado" (singular) con `isActiveByDefault: false`
- Admin products usa "mercatto" (con doble 't') con status AVAILABLE
- El dominio real `mercatto.moderno.com.ar` responde 200 y tiene landing activa

**Hecho relevante**: El dominio `mercatto.moderno.com.ar` SÍ está desplegado y es un producto público verificado. La confusión radica en si el ID debe ser "mercado" o "mercatto".

**Evidencia**: 
- `packages/config/products.ts` ID: `mercato` (5 productos definidos, isActiveByDefault: false)
- `apps/admin/src/data/products.ts` ID: `mercatto` (status AVAILABLE, url https://mercatto.moderno.com.ar)
- `apps/admin/src/data/ecosistema.ts` ID: `mercatto` (status disponible, url https://mercatto.moderno.com.ar)
- Dominio `mercatto.moderno.com.ar`: HTTP 200 confirmado

**Recomendación**: Unificar el ID como `mercatto` (con doble 't') ya que ese es el dominio real y activo. El `mercado` singular en config probablemente sea un nombre anterior o variante.

---

### Problemática 5: Moderno Track vs Moderno Tracker

| Producto | Dominio | Status | Fuente |
|---|---|---|---|
| Moderno Track | `tracker.moderno.com.ar` | Disponible (HTTP 200) | Detectado en auditoría |
| Referencia en data | Ninguna | Ninguna | No aparece en products.ts/ecosistema.ts/config |

**Hallazgo**: `tracker.moderno.com.ar` responde HTTP 200 con contenido de "Moderno Track | Rastreo Satelital GPS y Gestión de Flotas", pero **ninguna de las 3 sources de data** lo menciona.

**Origen**: Probablemente un producto añadido al dominio pero no al código base, o documentado en otro lugar no inspeccionado.

**Implicancia**: Si no aparece en las sources, no debería tener CTA automática en el catálogo público generado a partir del codebase. Pero el dominio existe y tiene contenido.

**Decisión**: Tratar como "informational" - mostrar en catálogo con descripción pero sin CTA de compra automatizada, o crear entrada manual si el producto tiene relevancia comercial.

---

### Problemática 6: Nova AI - Consistencia relativa

| Source | Status | Dominio | HTTP |
|---|---|---|---|
| `/packages/config/products.ts` | `isActiveByDefault: false` | `nova.moderno.com.ar` |  |
| `/apps/admin/src/data/products.ts` | `status: AVAILABLE` | `nova.moderno.com.ar` |  |
| `/apps/admin/src/data/ecosistema.ts` | `status: 'disponible'` | `nova.moderno.com.ar` |  |
| **HTTP** | **---** | `nova.moderno.com.ar` | **200 OK** |

**Buena noticia**: En este caso, las 3 sources coinciden en que es "available" y la realidad HTTP confirma (dominio responde 200). Nova AI es un producto público verificable.

**Estado final**: Disponible con CTA de compra. No hay inconsistencia que resolver.

---

### Problemática 7: Moderno Diffusion y FaceSwap AI

| Producto | Source 1 | Source 2 | Source 3 | HTTP |
|---|---|---|---|---|
| Moderno Diffusion | `isActiveByDefault: false` (config) | `UNAVAILABLE` (products.ts admin) | `desarrollo` (ecosistema.ts) | **200 OK** |
| Moderno FaceSwap AI | `isActiveByDefault: false` (config) | `COMING SOON` (products.ts admin) | `disponible` (ecosistema.ts) | **200 OK** |

**Paradoja**: Las 3 sources coinciden en que NO están "active by default" o están en development/coming soon, PERO el dominio HTTP responde 200 y tienen contenido activo.

**Análisis**:
- `packages/config/products.ts`: `isActiveByDefault: false` - quizás porque están en beta o fase avanzada pero no "activados por defecto" en la configuración central
- `apps/admin/src/data/products.ts`: Distintos status (UNAVAILABLE para Diffusion, COMING SOON para FaceSwap)
- `apps/admin/src/data/ecosistema.ts`: Difusion = `disponible`, FaceSwap = ... (verificar línea específica)

**Realidad HTTP**: Ambos dominios responden 200 con contenido real.

**Conclusión**: Hay desconexión entre el `isActiveByDefault`/`status` en codebase y la realidad de despliegue. Estos productos deberían tener estado "informational" o "private-beta" como máximo, o el `isActiveByDefault` debería ser `true` si ya están en producción.

**Decisión**: Tratar como "available" para efectos de catálogo público dada la realidad HTTP, pero documentar la inconsistencia y priorizar unificar el estado con la realidad de despliegue.

---

### Problemática 8: Voice AI y Cinema Studio - Flags vs realidad

| Producto | enableVoiceAI/ enableCinemaStudioBeta | Dominio | HTTP | Status en products.ts |
|---|---|---|---|---|
| Voice AI | `true` por defecto | `voice.moderno.com.ar` | **404** | `isActiveByDefault: false`, `UNAVAILABLE` |
| Cinema Studio AI | `true` por defecto | `cinema.moderno.com.ar` | **404** | `isActiveByDefault: false`, `UNAVAILABLE` |

**La paradoja de las feature flags**:
- `packages/feature-flags/index.ts` tiene `enableVoiceAI: true` y `enableCinemaStudioBeta: true` por defecto
- Pero los dominios respectivos responden 404 en Vercel
- Los productos tienen `isActiveByDefault: false` en products.ts admin (reconociendo la imposibilidad)
- Aparecen como `status: 'desarrollo'` en ecosistema.ts

**Profundización**: Las feature flags controlan funcionalidades DESARROLLO/EXPERIMENTAL, NO disponibilidad comercial. Tener `enableVoiceAI: true` por defecto no significa que Voice AI esté disponible para contratación pública.

**Lección crítica**: Las feature flags NUNCA deben usarse como único determinante del estado comercial/publico. Son internas de desarrollo, no políticas de lanzamiento.

**Resolución**: El estado comercial y la visibilidad pública deben determinarse por:
1. Dominio HTTP 200
2. Estado explícito en sources de producto
3. Política de CTA, NO por feature flags

---

### Problemática 9: Moderno Style & Tech y Private Beta

| Source | Status | Dominio | HTTP |
|---|---|---|---|
| `/packages/config/products.ts` | `isActiveByDefault: false` | `style.moderno.com.ar` |  |
| `/apps/admin/src/data/products.ts` | `status: PRIVATE BETA` | `style.moderno.com.ar` | **404 DEPLOYMENT_NOT_FOUND** |
| `/apps/admin/src/data/ecosistema.ts` | No aparece explícitamente | -- | -- |
| **HTTP** | **---** | `style.moderno.com.ar` | **404 DEPLOYMENT_NOT_FOUND** |

**Conclusión**: Documentado como "Private Beta" en products.ts admin, pero el dominio no existe en producción (404). Esto sugiere que el producto fue dado de baja o el dominio caducó, pero la clasificación en codebase no se actualizó.

**Resolución**: Estado "not-for-sale" o "informational" como máximo. No mostrar con CTA de compra ni como "disponible".

---

### Problemática 10: Nova Home y Coming Soon

| Source | Status | Dominio | HTTP |
|---|---|---|---|
| `/packages/config/products.ts` | `isActiveByDefault: false` | `home.moderno.com.ar` |  |
| `/apps/admin/src/data/products.ts` | `status: COMING SOON` | `home.moderno.com.ar` | **404 DEPLOYMENT_NOT_FOUND** |
| `/apps/admin/src/data/ecosistema.ts` | `status: 'desarrollo'` | `home.moderno.com.ar` | **404 DEPLOYMENT_NOT_FOUND** |
| **HTTP** | **---** | `home.moderno.com.ar` | **404 DEPLOYMENT_NOT_FOUND** |

**Consistencia técnica**: Las 3 sources coinciden en `COMING SOON` / `isActiveByDefault: false`, y la realidad HTTP confirma (dominio no desplegado). No hay inconsistencia entre sources, sí entre codebase y realidad de producción.

**Estado final**: Coming Soon - informar en catálogo pero SIN CTA de compra. Coincide entre sources y realidad.

---

### Problemática 11: Hosting Premium vs host.moderno.com.ar

| Producto | Dominio | HTTP | Status config | Status products.ts admin | Status ecosistema |
|---|---|---|---|---|---|
| Hosting Premium | `hosting.moderno.com.ar` | **200 OK** | `isActiveByDefault: true` | `status: AVAILABLE` | `status: 'disponible'` |
| host (sin sufijo) | `host.moderno.com.ar` | **404 NOT FOUND** | No definido | `status: UNAVAILABLE` (por ID "host") | No aparece |

**Confusión de dominio**: 
- `hosting.moderno.com.ar` es un producto real, disponible, con landing activa
- `host.moderno.com.ar` no existe (404)
- En `apps/admin/src/data/products.ts` hay entrada para `host` (ID "host") con status UNAVAILABLE, pero ese dominio no es el mismo que `hosting.moderno.com.ar`

**Hecho**: El ID "host" en products.ts admin probablemente sea un error o nombre anterior. El producto real se llama "Hosting Premium" y su dominio es `hosting.moderno.com.ar`.

**Acción**: Eliminar o corregir entrada de ID "host" en products.ts admin, mantener `hosting` como producto disponible.

---

### Problemática 12: Soporte ML y estado inactivo

| Source | Status | Dominio | HTTP |
|---|---|---|---|
| `/packages/config/products.ts` | `isActiveByDefault: false` | `support.moderno.com.ar` |  |
| `/apps/admin/src/data/products.ts` | `status: UNAVAILABLE` | `support.moderno.com.ar` | **404 DEPLOYMENT_NOT_FOUND** |
| `/apps/admin/src/data/ecosistema.ts` | `status: 'disponible'` | `support.moderno.com.ar` | **404 DEPLOYMENT_NOT_FOUND** |

**Inconsistencias múltiples**:
- config dice `isActiveByDefault: false` ( bien)
- products.ts admin dice `UNAVAILABLE` (coherente con realidad)
- ecosistema.ts dice `'disponible'` (incoherente con reality y products.ts)
- Dominio HTTP: 404 (confirma que no está disponible)

**Resolución**: El estado debe ser "unavailable" o "informational" máximo. La source ecosistema.ts necesita actualización.

---

## Resumen de Inconsistencias Críticas por Corregir

| Nº | Producto | Inconsistencia | Prioridad |
|---|---|---|---|
| 1 | Academia Online | 3 sources + HTTP 404 | P0 (crítico) |
| 2 | Moderno One | 3 sources + HTTP 404 | P0 (crítico) |
| 3 | Mercatto/mercado | IDs diferentes, dominio real 200 | P1 (alta) |
| 4 | Diffusion/FaceSwap | isActiveByDefault/ status vs HTTP 200 | P1 (alta) |
| 5 | Voice AI / Cinema Studio | Feature flags vs dominio 404 | P1 (alta) |
| 6 | Style & Tech | Private Beta + HTTP 404 | P1 (alta) |
| 7 | Soporte ML | ecosistema.ts dice "disponible" vs 404 | P1 (alta) |
| 8 | Host vs Hosting | IDs duplicados/erróneos | P1 (alta) |
| 9 | Nova Home | Consistencia OK (Coming Soon + 404) | P2 (media) |
| 10 | Academia Online (rep) | Ya covered en el #1 | -- |

**Prioridad P0**: Que afectan directamente la visibilidad pública y CTA de compra.
**Prioridad P1**: Inconsistencias entre sources que deben unificarse.
**Prioridad P2**: Consistencia interna entre sources pero coherente con realidad.

---

## 2. DISEÑO DEL MODELO CANÓNICO DE PRODUCTOS

## 3. MATRIZ ESTADOS Y CTA

## 4. PLAN DE MIGRACIÓN

## 5. PLAN DE VALIDACIONES AUTOMÁTICAS

---

**DETENERSE Y ESPERAR APROBACIÓN** antes de continuar con los archivos 2-5.
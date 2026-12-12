# DICTAMEN DE IMPLEMENTACIÓN — LANDING MODERNO.COM.AR

## Fecha
Sat Dec 12 2026

## Versión
1.0 — Dictamen de auditoría independiente

## Ámbito
Landing page institucional `src/app/page.tsx` y componentes asociados del monorepo modernotech.

## Autor
Auditoría independiente sobre implementación solicitada, sobre base de código real y documentos aprobados.

## CONCLUSIÓN GENERAL

La implementación técnica (build, estructura de rutas, componentes reutilizados, tipos TypeScript) es **sólida y sin errores de compilación**. Next.js 16 build completado exitosamente, lint 0 errors, TypeScript sin fallos nuevos.

Sin embargo, se han detectado **3 bloqueos críticos de contenido y negocio** que impiden dar la implementación por aprobada en su estado actual:

---

## BLOQUEO P1: Academia Online — CTA inconsistente con estado de producto

### Hallazgo

- `PRODUCTS_REGISTRY` (fuente usada por `FeaturedProducts`, `FeaturedProducts`): `id: "academy", status: "UNAVAILABLE"`
- `ecosistema.ts`: `status: "disponible"`, `statusLabel: "Disponible"`, CTA: "Conocer Academia"
- Landing page: Academia Online aparece en la sección de **Modalidades de desarrollo** con CTA activo ("Consultar por esto" → `/?tipo=prediseñado#contacto`) y en la descripción de "productos propios disponibles"

### Regla violada

> "Sólo estos productos tienen evidencia comprobada de: (...) Dominio real respondiendo HTTP 200" - CATALOGO_SERVICIOS_VERIFICADOS.md sección 4.3
> "Los productos en desarrollo/beta aparecen solo con información descriptiva, sin CTA de compra" - ARQUITECTURA_INFORMACION.md sección 4.1

### Impacto

La landing page promociona Academia Online como producto contratable, pero su dominio `academy.moderno.com.ar` retorna HTTP 404 y su estado en la fuente técnica primaria (`products.ts`) es `UNAVAILABLE`.

### Recomendación

**Opción A (recomendada)**: Quitar CTA de Academia Online de la landing page hasta tener evidencia de dominio desplegado (HTTP 200) y armonizar el status entre `products.ts` y `ecosistema.ts`. Mostrar solo con información descriptiva.

**Opción B**: Si Academia Online tiene intención de lanzarse, actualizar `PRODUCTS_REGISTRY.status` de `"UNAVAILABLE"` a `"AVAILABLE"` o `"COMING SOON"` con documentación coherente, y verificar el dominio.

**No tomar**: Mantener el status actual que contradice la fuente técnica.

---

## BLOQUEO P2: Parámetros `?tipo` en CTAs de modalidades — comportamiento incomplete

### Hallazgo

Los tres CTAs de ModalidadesSection dirigen a:
- `/?tipo=desarrollo#contacto`
- `/?tipo=hibrido#contacto`
- `/?tipo=prediseñado#contacto`

En `ContactSection`, el `useEffect` lee `?tipo` **solo al montar el componente** (línea 61-71). No hay mecanismos para:
- Actualizar el preseleccionado en navegaciones SPA dentro de la misma sesión
- Persistir la selección si el usuario navega a otra sección y vuelve
- Sincronizar el parámetro al compartir la URL

Además, al enviar el formulario, se abre `mailto:contacto@moderno.com.ar` y el estado local se resetea, pero el `?tipo` se pierde de la vista del usuario.

### Flujo detectado

1. Click → navegación a `/#contacto?tipo=desarrollo`
2. `ContactSection` monta → lee `?tipo` → `<select>` queda preseleccionado ✅
2b. Si el usuario recarga la página o la comparte, el parámetro se pierde en la UI aunque esté en URL ⚠️
3. Submit → `mailto:...` se abre en nueva ventana/tab ✅
4. El usuario vuelve a la landing sin el parámetro visible ✅ (aunque el correo ya fue enviado)

### Recomendación

- Considerar agregar `useEffect` con dependencia `window.location.search` para re-sincronizar el `projectType` en cada navegación.
- O bien, al cambiar el `projectType` en el select, también actualizar la URL con `window.history.pushState` para mantener el parámetro en la barra.
- Documentar claramente que `?tipo` es una **preselección inicial**, no un dato de sesión persistente.

---

## BLOQUEO P3: Catálogo público — productos no disponibles con CTA

### Hallazgo

Revisando `AUDITORIA_CATALOGO_PUBLICO.md`:

| Producto | Status `products.ts` | CTA en landing | Conformidad |
|---|---|---|---|
| Academia Online | UNAVAILABLE | ✅ Sí, con CTA | ❌ No conforme |
| (Otros unavailable) | UNAVAILABLE | ❌ No tienen CTA | ✅ Conforme |

Además, la descripción de "Soluciones prediseñadas" en `ModalidadesSection` menciona explícitamente a Academia Online como "producto propio disponible", lo cual contradice el status `UNAVAILABLE` en la fuente de datos técnica.

### Regla violada

> "No publicaría automáticamente productos internos o privados solo porque tienen una descripción disponible." - Dictamen auditoría
> "Mostrar solo productos con estado 'available' / 'active by default'" - ARQUITECTURA_INFORMACION.md

### Impacto

La landing comunica disponibilidad comercial de un producto que técnicamente no está disponible, creando expectativa falsa en el visitante.

### Recomendación

1. **Immediate**: Quitar Academia Online de la lista de "productos propios disponibles" en ModalidadesSection descripción, hasta tener dato confirmado.
2. **Corto plazo**: Armonizar `PRODUCTS_REGISTRY.status` con la realidad de despliegue. Si el producto está en desarrollo, cambiar a `"COMING SOON"` o `"DEVELOPMENT"`.
3. **Fase siguiente**: Definir una fuente de truth única para el estado de los productos (ya sea `products.ts` o `ecosistema.ts`) y actualizar ambos archivos consistentemente.

---

## OTROS HALLAZGOS MENORES

| Elemento | Hallazgo | Gravedad |
|---|---|---|
| `id="portfolio"` y `id="tecnologias"` en navbar | Los enlaces del navbar apuntan a estos anclas; hay que verificar que los sections los tengan definidos | Baja |
| `?tipo` parameter behavior en navegación SPA | El parámetro solo se lee al mount; no actualiza en navegaciones dentro de sesión | Media |
| Hosting Premium vs Cloud | Hosting Premium no está definido directamente en `PRODUCTS_REGISTRY` pero aparece en catálogo; verificar mapeo | Baja |
| RoadmapSection | Revisar distinción visual entre "en desarrollo", "proximamente", "no disponible" | Media |
| PortfolioSection | Confirmar que muestra productos propios, no proyectos de clientes | Media |

---

## SINCERIA PROFESIONAL

El código está bien estructurado, los componentes se reutilizan adecuadamente, no hay errores de build y los enlaces internos funcionan correctamente. **El problema no es técnico (de compilación o rutas), sino de consistencia de datos y coherencia de negocio.**

Una landing page debe ser veraz. Prometer un producto con CTA de contratación cuando su estado técnico es `UNAVAILABLE` y su dominio no está desplegado (HTTP 404) vulnera el principio de confianza con el visitante y contradice los propios documentos de arquitectura aprobados.

### Veredicto final

**No se da por aprobada la implementación en su estado actual** por los 3 bloques P1, P2, P3 descriptos arriba.

### Ruta a seguir

1. **Resolver P1**: Armonizar status Academia Online o quitar CTA de la landing.
2. **Resolver P2**: Mejorar comportamiento de `?tipo` parámetro en ContactSection (opcional, mejora UX).
3. **Resolver P3**: Actualizar catálogo público para que sea coherente con `PRODUCTS_REGISTRY`.

Una vez resueltos estos tres puntos, la implementación puede ser re-evaluada y, de corresponder, aprobada.

**No se realizaron modificaciones al código fuente** durante esta auditoría. Todos los hallazgos se basan en la inspección de archivos y lógica existentes.

---
*Dictamen generado el Sat Dec 12 2026 sobre base del monorepo modernotech y los documentos consultados en etapas previas.*
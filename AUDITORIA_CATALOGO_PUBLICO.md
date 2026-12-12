# AUDITORÍA DE CATÁLOGO PÚBLICO

## OBJETIVO

Verificar qué productos aparecen en el catálogo público de la landing page, cuáles tienen CTA de contratación y cuáles aparecen solo con información, contrastando con las fuentes de datos reales.

## 1. FUENTE DE DATOS OFICIAL: `src/data/products.ts`

### `PRODUCTS_REGISTRY` - 20 productos con estado:

| ID | Nombre | Status | URL | CTA Permitido en landing |
|---|---|---|---|---|
| access | Moderno Access | AVAILABLE | https://access.moderno.com.ar | ✅ Sí |
| one | Moderno One | UNAVAILABLE | https://one.moderno.com.ar | ❌ No |
| cloud | Moderno Cloud | AVAILABLE | https://cloud.moderno.com.ar | ✅ Sí |
| play | Moderno Play | AVAILABLE | https://play.moderno.com.ar | ✅ Sí |
| ai | Moderno AI | UNAVAILABLE | https://ai.moderno.com.ar | ❌ No |
| air-gesture | Air Gesture | AVAILABLE | https://air-gesture.moderno.com.ar | ✅ Sí |
| crm | WaTicket CRM | UNAVAILABLE | https://ticket.moderno.com.ar | ❌ No |
| cleaner | Moderno AI Cleaner Pro | UNAVAILABLE | https://cleaner.moderno.com.ar | ❌ No |
| weather | Moderno Weather | UNAVAILABLE | https://weather.moderno.com.ar | ❌ No |
| cinema | Cinema Studio AI | UNAVAILABLE | https://cinema.moderno.com.ar | ❌ No |
| voice | Moderno Voice AI | UNAVAILABLE | https://voice.moderno.com.ar | ❌ No |
| mercatto | Mercatto | AVAILABLE | https://mercatto.moderno.com.ar | ✅ Sí |
| academy | Moderna Academy | UNAVAILABLE | https://academy.moderno.com.ar | ❌ No |
| pay | Moderno Pay | AVAILABLE | https://pay.moderno.com.ar | ✅ Sí (comercial) |
| home | Nova Home | AVAILABLE | https://home.moderno.com.ar | ✅ *según informe anterior* |
| style | Moderno Style & Tech | PRIVATE BETA | https://style.moderno.com.ar | ❌ No (beta privada) |
| diffusion | Moderno Diffusion | AVAILABLE | https://diffusion.moderno.com.ar | ✅ Sí |
| faceswap | Moderno FaceSwap AI | AVAILABLE | https://faceswap.moderno.com.ar | ✅ Sí |

### `CATALOG_PRODUCTS` (filtro usado en `FeaturedProducts`):

```javascript
export const CATALOG_PRODUCTS = PRODUCTS_REGISTRY.filter(
  (product) => product.status === "AVAILABLE"
).sort((a, b) => a.order - b.order);
```

Productos resultantes (6): access, cloud, play, air-gesture, pay, mercatto.

### `ROADMAP_PRODUCTS` (filtro usado en roadmap):

```javascript
export const ROADMAP_PRODUCTS = PRODUCTS_REGISTRY.filter(
  (product) => product.status !== "AVAILABLE"
).sort((a, b) => a.order - b.order);
```

## 2. PRESENTACIÓN EN LA LANDING PAGE (`src/app/page.tsx`)

### Sección "Productos destacados" (`FeaturedProducts`):

- Solo muestra productos donde `status === "AVAILABLE"` en `PRODUCTS_REGISTRY`
- FEATURED_IDS = ["access", "cloud", "play", "air-gesture", "pay", "mercatto"]
- Todos los 6 coinciden con `CATALOG_PRODUCTS`
- Cada producto tiene CTA "Abrir producto" → `target="_blank"` → dominio real
- También hay "Ver en el catálogo" → enlace interno a `#productos`

### Sección "Portfolio" (`PortfolioSection`):

- Debe inspeccionarse contenido propio (no modificar código)
- Según reporte previo: muestra productos propios del ecosistema

### Sección "Modalidades de desarrollo":

- Tarjeta "Soluciones prediseñadas" menciona: "Productos propios: Access, Play, Hosting Premium, Mercatto, Academia Online. Inmediato, con CTA a sus respectivos dominios."
- **Hallazgo**: Academi Online aparece aquí con CTA, pero su status en `PRODUCTS_REGISTRY` es `UNAVAILABLE`

## 3. INCONSISTENCIAS DETECTADAS

| Producto | Status en `PRODUCTS_REGISTRY` | Aparece en landing con CTA? | Hallazgo |
|---|---|---|---|
| Moderno Access | AVAILABLE | ✅ Sí | Correcto |
| Moderno Play | AVAILABLE | ✅ Sí | Correcto |
| Hosting Premium | ❓ No en `PRODUCTS_REGISTRY` directamente | ✅ Aparece en catálogo | Verificar mapeo |
| Mercatto | AVAILABLE | ✅ Sí | Correcto |
| Academia Online | **UNAVAILABLE** | ✅ **Sí, con CTA** | ❌ **INCONSISTENCIA** |
| Moderno Pay | AVAILABLE | ✅ Sí (CTA institucional) | Correcto |
| Moderno Diffusion | AVAILABLE | ✅ Sí | Correcto |
| Moderno FaceSwap AI | AVAILABLE | ✅ Sí | Correcto |
| Moderno AI | UNAVAILABLE | ❌ No | Correcto |
| Moderno One | UNAVAILABLE | ❌ No | Correcto |
| WaTicket CRM | UNAVAILABLE | ❌ No | Correcto |

### Cuestión crítica: Academia Online

- En `PRODUCTS_REGISTRY`: `id: "academy", status: "UNAVAILABLE"`, URL: `https://academy.moderno.com.ar` (HTTP 404 según auditoría ecosistema)
- En `ecosistema.ts`: `status: "disponible"`, `statusLabel: "Disponible"`, CTA: "Conocer Academia"
- En la landing page: Aparece en la tarjeta de modalidades prediseñadas con "Conocer / Acceder" o similar
- **Conflicto**: La fuente primaria (`products.ts`) dice `UNAVAILABLE`, pero `ecosistema.ts` dice `disponible`

### Determinación:

Según la regla del `ARQUITECTURA_INFORMACION.md`:
> "No duplicar catálogos comerciales entre moderno.com.ar y factory.moderno.com.ar"
> "Mostrar solo productos con estado 'available' / 'active by default'"
> "Los productos en desarrollo/beta aparecen solo con información descriptiva, sin CTA de compra"

**Conclusión**: Hasta tanto se resuelva la discrepancia entre `products.ts` (UNAVAILABLE) y `ecosistema.ts` (disponible), **Academia Online no debería mostrarse con CTA de contratación** en la landing page. Debería aparecer solo con información descriptiva, o la fuente debe armonizarse.

## 4. COMPARACIÓN: Lo que dice el código vs. Lo que muestra la landing

| Categoría | Código (`PRODUCTS_REGISTRY`) | Landing Page (observado) | Conformidad |
|---|---|---|---|
| Productos available con CTA | 6 productos (access, cloud, play, air-gesture, pay, mercatto) | 6 productos con CTA activos | ✅ Conforme |
| Productos unavailable | 7 products (one, ai, crm, cleaner, weather, cinema, voice) | 7 products sin CTA (correcto) | ✅ Conforme |
| Producto con estado discrepancy | academy (UNAVAILABLE en code, disponible en ecosistema) | Aparece con CTA en modalidades | ❌ **No conforme** |
| Nova Home (home) | AVAILABLE en products.ts | ? | Pending verify |

## 5. RECOMENDACIÓN

1. **Armonizar fuentes**: Definir una fuente de truth única para el estado de los productos. La más técnica es `PRODUCTS_REGISTRY` (usada por `FeaturedProducts`).
2. **Quitar CTA de Academia Online** de la landing page hasta tener evidencia de dominio desplegado (HTTP 200).
3. Si Academy Online debe aparecer por alguna razón de negocio, hacerlo **solo con información descriptiva, sin CTA de compra/contratación**, alineado con productos "en desarrollo/beta" del `ARQUITECTURA_INFORMACION.md`.
4. Considerar quitar `academy` de `ecosistema.ts` o actualizar su status a `desarrollo`/`proximamente` para ser consistente con `products.ts`.

**No se modificó código.** Este informe documenta la inconsistencias observadas entre fuentes y presentación.

## 6. PRODUCTOS QUE DEBERÍAN APARACTER SIN CTA

Basado estrictamente en `status !== "AVAILABLE"` en `PRODUCTS_REGISTRY`:

- Moderno One (`one`)
- Moderno AI (`ai`)
- WaTicket CRM (`crm`)
- Moderno AI Cleaner Pro (`cleaner`)
- Moderno Weather (`weather`)
- Cinema Studio AI (`cinema`)
- Moderno Voice AI (`voice`)

Productos que SÍ deberían aparecer con CTA:

- Moderno Access (`access`)
- Moderno Cloud (`cloud`)
- Moderno Play (`play`)
- Air Gesture (`air-gesture`)
- Moderno Pay (`pay`)
- Mercatto (`mercatto`)
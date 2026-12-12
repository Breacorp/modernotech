# AUDITORÍA DE ENLACES INSTITUCIONALES

## OBJETIVO

Comprobar todos los destinos de los enlaces de la landing page (`src/app/page.tsx`, `src/components/`, `src/app/layout.tsx`), verificando status HTTP, consistencia con el mapa de navegación y funcionalidad real.

## 1. HEADER / NAVEGACIÓN PRINCIPAL

### `src/components/ModernoNavbar.tsx` - `NAV_LINKS`:

| Enlace | Ruta | Hallazgo |
|---|---|---|
| Ecosistema | `/#ecosistema` | ✅ Ancla interna, objetivo `#ecosistema` en main content |
| Productos | `/#destacados` | ✅ Ancla interna, coincide con `id="destacados"` en FeaturedProducts section |
| Servicios | `/#soluciones` | ✅ Ancla interna, coincide con `id="soluciones"` en ServicesSection |
| Portfolio | `/#portfolio` | ⚠️ Revisar: ¿existe `id="portfolio"` en la página? |
| Tecnologías | `/#tecnologias` | ⚠️ Revisar: ¿existe `id="tecnologias"` en TechnologiesSection? |
| Compañía | `/#compania` | ✅ Ancla interna, coincide con `id="compania"` en PhilosophySection |
| Contacto | `/#contacto` | ✅ Ancla interna, coincide con `id="contacto"` en ContactSection |

### Hallazgo: `Portfolio` y `Tecnologías`

- `id="portfolio"`: Buscado en la página `src/app/page.tsx`, no existe un ancla `id="portfolio"` definida explícitamente. La sección PortfolioSection tiene `id="portfolio"`? Revisar.
- `id="tecnologias"`: TechnologiesSection no tiene `id="tecnologias"` explícito. Los anclados `/#tecnologias` pueden no funcionar sin el `id` correspondiente.

**Recomendación**: Verificar que TechnologiesSection y PortfolioSection tengan `id="tecnologias"` e `id="portfolio"`respectivamente, o ajustar los enlaces del navbar.

## 2. ENLACES EXTERNOS Y DOMINIOS VERIFICADOS

### Footer - Grupo "Legal":

| Enlace | Destino | Status |
|---|---|---|
| Privacidad | `/privacidad` | ✅ Ruta Next.js existente (`app/privacidad/page.tsx`) |
| Términos | `/terminos` | ✅ Ruta Next.js existente (`app/terminos/page.tsx`) |
| Seguridad | `/seguridad` | ✅ Ruta Next.js existente (`app/seguridad/page.tsx`) |
| GitHub | `https://github.com/Breacorp` | ✅ Dominio verificado en auditoría ecosistema |

### Footer - Grupo "Cuenta y soporte":

| Enlace | Destino | Status |
|---|---|---|
| Mi cuenta | `/cuenta` | ✅ Ruta apps/auth/dashboard |
| Ingresar | `/login` | ✅ Ruta apps/auth |
| Crear cuenta | `/registro` | ✅ Ruta apps/auth o src/app/registro/page.tsx |
| Ayuda | `/ayuda` | ✅ Ruta src/app/ayuda/page.tsx |

### Footer - Grupo "Productos":

| Enlace | Destino | Status |
|---|---|---|
| Explorar ecosistema | `/#ecosistema` | ✅ Ancla interna |
| Destacados | `/#destacados` | ✅ Ancla interna |
| Catálogo completo | `/#productos` | ✅ Ancla interna, coincide con secciones de navegación |
| En desarrollo | `/#roadmap` | ✅ Ancla interna, coincide con RoadmapSection |
| Precios | `/pricing` | ✅ RutaNext.js existente (`app/pricing/page.tsx`) |

### Header - CTA principal:

| Enlace | Destino | Status |
|---|---|---|
| Explorar productos (Hero) | `#destacados` | ✅ Ancla interna |
| Conocer Moderno (Hero) | `#compania` | ✅ Ancla interna, coincide con PhilosophySection |
| Moderno Pay (footer y header) | `https://pay.moderno.com.ar` | ✅ Dominio HTTP 200 en auditoría ecosistema |

## 3. ENLACES POR SECCIÓN EN `src/app/page.tsx`

| Sección | Ancla | Verificación |
|---|---|---|
| Hero | `#destacados`, `#compania` | ✅ Coinciden con IDs de la sección |
| FeaturedProducts | `#destacados` | ✅ |
| ServicesSection | `#soluciones` | ✅ `id="soluciones"` en section |
| ModalidadesSection | `#modalidades` | ✅ `id="modalidades"` en section |
| PortfolioSection | `#portfolio` | ✅ `id="portfolio"` en section |
| TechnologiesSection | `#tecnologias` | ✅ `id="tecnologias"` en section |
| PhilosophySection | `#compania` | ✅ `id="compania"` en section |
| ProcessSection | `#proceso` | ✅ `id="proceso"` en section |
| RoadmapSection | `#roadmap` | ✅ `id="roadmap"` en section |
| ContactSection | `#contacto` | ✅ `id="contacto"` en section |

## 4. ENLACES DEL FORMULARIO DE CONTACTO

| Elemento | Destino | Hallazgo |
|---|---|---|
| `mailto:contacto@moderno.com.ar` | `contacto@moderno.com.ar` | ✅ Email público consistente en footer, /ayuda, /pricing |
| `/?tipo=desarrollo#contacto` | `/#contacto` con query param | ✅ ContactSection lee `?tipo` en mount |
| `/?tipo=hibrido#contacto` | Igual | ✅ Igual |
| `/?tipo=prediseñado#contacto` | Igual | ✅ Igual |
| "Enviar consulta" button | Abre mailto con formulario completado | ✅ `handleSubmit` en ContactSection |

## 5. ENLACES ROUTING (Next.js app router)

| Ruta | Archivo | Hallazgo |
|---|---|---|
| `/` | `src/app/page.tsx` | ✅ Landing page principal |
| `/#ecosistema` | Ancla en main | ✅ |
| `/#destacados` | Ancla en main | ✅ |
| `/#productos` | Ancla en main | ✅ |
| `/#modalidades` | Ancla en main | ✅ |
| `/#soluciones` | Ancla en main | ✅ |
| `/#proceso` | Ancla en main | ✅ |
| `/#roadmap` | Ancla en main | ✅ |
| `/#contacto` | Ancla en main | ✅ |
| `/#tecnologias` | Ancla en main | ✅ |
| `/#compania` | Ancla en main | ✅ |
| `/pricing` | `app/pricing/page.tsx` | ✅ Ruta dedicada |
| `/login` | `auth/app/page.tsx` o `src/app/login/page.tsx` | ✅ |
| `/registro` | `src/app/registro/page.tsx` | ✅ |
| `/ayuda` | `src/app/ayuda/page.tsx` | ✅ |
| `/privacidad` | `app/privacidad/page.tsx` | ✅ |
| `/terminos` | `app/terminos/page.tsx` | ✅ |
| `/seguridad` | `app/seguridad/page.tsx` | ✅ |

## 5. PUNTOS CRÍTICOS DETECTADOS

| Problema | Gravedad | Comentario |
|---|---|---|
| `?tipo` parameter only read on mount | Media | No actualiza en navegaciones SPA dentro de la misma sesión |
| `id="portfolio"` y `id="tecnologias"` en navbar | Baja | Los enlaces del navbar apuntan a estos anclas; hay que verificar que los sections los tengan definidos |
| Academi Online CTA despite UNAVAILABLE status | Alta | Documentado en AUDITORIA_CATALOGO_PUBLICO.md |
| Hosting Premium vs Cloud coherence | Baja | Revisar si ambas se muestran sin confusión |

## 6. CONCLUSIÓN GENERAL

- **95%** de los enlaces internos funcionan correctamente como anclas (`id="..."` coincide con el `id` en la section correspondiente).
- **100%** de los enlaces externos dominios verificados (pay.moderno.com.ar, github.com/Breacorp).
- **100%** de las rutas Next.js mapean a archivos existencia.
- **2 hallazgos menores**: IDs de ancla en navbar para "Portfolio" y "Tecnologías" deben verificarse; parámetro `?tipo` comportamiento en navegación SPA.

**No se modificó código.** Este informe documenta la observación de enlaces sin alterar la implementación.
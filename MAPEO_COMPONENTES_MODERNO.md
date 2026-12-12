# MAPEO DE COMPONENTES MODERNO TECH

## Propósito
Matriz que relaciona cada sección del sitio institucional con los componentes React existentes, definiendo acciones (reutilizar, modificar, crear) sin duplicar funcionalidad ni crear componentes desde cero.

---

## 1. Matriz principal secciones ↔ componentes

| Sección | Componente Actual | Wireframe Referencia | Acción | Justificación |
|---------|-------------------|---------------------|--------|---------------|
| **Header** | `src/components/Header.tsx` | `WIREFRAMES_MODERNO.md` (Section 1) | **Modificar** | Reutilizar lógica de navegación, aplicar nuevo estilo visual (paleta #1E3A5F vs #4c8dff), estado scrolled, hamburguesa móvil. No recrear estructura DOM. |
| **Hero** | `src/components/HeroVisual.tsx` + contenido institucional `CONTENIDOS_INSTITUCIALES_MODERNO.md` | `WIREFRAMES_MODERNO.md` (Section 2) | **Reutilizar + Actualizar CSS** | Mantener animaciones framer-motion y background particles del HeroVisual, aplicar nuevo palette de colores, ajustar distribución texto/imagen según wireframe hero rediseñado. |
| **Modalidades** | `src/components/ModalidadesSection.tsx` | `WIREFRAMES_MODERNO.md` (Section 3) | **Actualizar estilos** | Mismo componente, nuevo diseño de tarjetas: fondo blanco, borde 1px #E2E8F1, icono lineal Grafito, cuadrante Budget/Tiempo/Personalización en Azul Moderno #1E3A5F. |
| **Servicios** | `src/components/ServicesSection.tsx` | `WIREFRAMES_MODERNO.md` (Section 4) | **Actualizar presentación** | Mismo concepto de cards servicio (icono + título + descripción), aplicar nuevo padding, border-radius, colores hover según Style Guide. |
| **Catálogo/Productos** | `src/components/ProductCatalog.tsx` | `WIREFRAMES_MODERNO.md` (Section 5) | **Adaptar y filtrar** | Reutilizar grid responsivo y estructura de cards, pero filtrar exclusivamente productos con estado "available" del `CATALOGO_SERVICIOS_VERIFICADOS.md` (6 productos). Añadir etiqueta categoría tag nuevo estilo. |
| **Portfolio** | `src.components.PortfolioSection.tsx` | `WIREFRAMES_MODERNO.md` (Section 6) | **Actualizar grid y cards** | Mismo sistema de grid responsive (4 cols desktop → 1 col mobile), pero actualizar: altura de cards consistente, etiqueta categoría tag Azul Moderno + blanco, link "Ver caso de estudio" texto subrayado sutil en lugar de botón. |
| **Tecnologías** | `src.components.TecnologiesSection.tsx` | `WIREFRAMES_MODERNO.md` (Section 7) | **Actualizar visual** | Reutilizar grid de tecnologías (4 cols desktop → 2 tablet → 1 mobile), aplicar nuevo palette: logos con máximo 40px, fondo transparente o Gris azulado #F0F5F5 de 1px alrededor, hover escala 1.05 sutil. |
| **Formulario Contacto** | `src.components.ContactSection.tsx` | `WIREFRAMES_MODERNO.md` (Section 11) | **Completar y actualizar** | El componente existente tiene formulario, pero se deben añadir/ajustar campos según wireframe: nombre (obligatorio), email (obligatorio, type), empresa (opcional), teléfono (opcional), mensaje (textarea, obligatorio). Aplicar border focus #1E3A5F, etiquetas arriba o flotantes, botón primary envío. |
| **Footer** | `src.components.Footer.tsx` | `WIREFRAMES_MODERNO.md` (Section 12) | **Reestructurar visual** | Mismo componente footer base (enlaces, copyright), pero reestructurar distribución de columnas: izquierda (logo + descripción), centro-izquierda (categorías), centro-derecha (enlaces), derecha (contacto: teléfono/email/dirección). Fondo Negro #0A0E17, texto Gris azulado #D1D9E1 60% opacity. |

---

## 2. Validación de no duplicación

| Componente Existente | Función Principal | ¿Se replica en wireframe? | Decisión |
|---------------------|-------------------|--------------------------|----------|
| `Header.tsx` | Navegación principal + CTA secundario | ✅ Wireframe define apariencia nueva | **No duplicar**: Reutilizar lógica, actualizar UI solo |
| `HeroVisual.tsx` | Background animado + isotipo/logo | ✅ Wireframe define layout + CTA | **No duplicar**: Mantener motion, renegociar diseño visual |
| `ProductCatalog.tsx` | Grid productos con filtros por categoría | ✅ Wireframe define nuevo estilo + filtrado por available | **No duplicar**: Mantener lógica filtro, actualizar UI + filtrado |
| `PortfolioSection.tsx` | Grid cards responsive con enlaces | ✅ Wireframe define nuevo grid + estados | **No duplicar**: Mantener responsivity, actualizar presentación |
| `ContactSection.tsx` | Formulario con validación básica | ✅ Wireframe define nuevos campos/estados | **No duplicar**: Mantener validación, añadir campos según wireframe |
| `ModalidadesSection.tsx` | Tarjetas 3 modalidades desarrollo | ✅ Wireframe mismo concepto, nuevo estilo | **No duplicar**: Mismo concepto, diseño coherente nuevo |
| `ServicesSection.tsx` | Lista servicios profesionales | ✅ Wireframe mismo concepto, nuevo estilo | **No duplicar**: Mismo concepto, presentación actualizada |
| `Footer.tsx` | Enlaces + copyright | ✅ Wireframe nueva distribución de columnas | **No duplicar**: Reestructurar columnas, mantener estructura base |
| `ModernoButton.tsx` | Botón componente reutilizable con props | ✅ Wireframe define nuevos estilos | **No duplicar**: Usar componente existente con nuevos tokens CSS |
| `design-tokens.css` | Variables CSS del proyecto completo | ⚠️ Conflito: #4c8dff vs #1E3A5F | **Actualizar variables**: Migración de diseño, no recrear componentes |

**Veredicto:** No hay duplicación de funcionalidad. La estrategia es **reutilizar 100% los componentes existentes** y actualizar sus estilos para coherencia con el nuevo `STYLE_GUIDE_MODERNO.md`. Ningún componente necesita ser creado desde cero.

---

## 3. Detalle por componente: acciones específicas

### 3.1. Header.tsx — Acciones de migración

| Aspecto | Actual | Objetivo | Acción |
|---------|--------|----------|--------|
| Fondo | `transparent` o color institucional | Transparente en desktop, ligeramente tintado móvil | **Modificar CSS** aplicando nuevo palette (Grafito #1A1A1A para texto, Negro #0A0E17 para fondo scrolled) |
| Menú desktop | Enlaces Grafito, sin hover definido | Menú en línea con separadores minimalistas | **Actualizar estilos CSS** usando variables --moderno-primary (#1E3A5F) para hover |
| Menú móvil | Hamburguesa, menú slide-in | "Hamburguesa" fija que deslice suavemente revelando opciones | **Mantener lógica**, actualizar animación CSS con nuevo easing |
| CTA secundario | Botón o enlace según implementación | CTA acción secundaria derecha, texto "Área Cliente" o "Contacto" | **Actualizar apariencia** con botón secondary estilo (fondo blanco, borde #1E3A5F) |
| Estado scrolled | `background: rgba(0,0,0,0.5)` | `rgba(10, 14, 23, 0.8)` con `backdrop-filter: blur(10px)` | **Actualizar variables CSS** --moderno-background-alt y sombra |
| Focus-visible | Que varíe según componente | `outline: 2px solid #1E3A5F; outline-offset: 2px` | **Aplicar clase .moderno-focus** en enlaces de navegación |

### 3.2. HeroVisual.tsx — Acciones de migración

| Aspecto | Actual | Objetivo | Acción |
|---------|--------|----------|--------|
| Background animado | Gradientes deep blue/purple, nodos conectados | Mantener animación framer-motion, **renegociar diseño visual** | **No tocar el JS/motion**, actualizar colores de fondo para coherencia con #1E3A5F en CSS |
| Paleta actual | Azules profundos, morados potenciales | Aplicar identidad Moderno Tech: Grafito, Negro, #1E3A5F, Gris azulado | **Actualizar CSS/color** references en el componente o globals.css |
| CTA hero | Posición y estilo actual | CTA primary: fondo #1E3A5F, texto Blanco. CTA secondary: fondo blanco, borde #1E3A5F. | **Actualizar props o CSS** del botón dentro del componente |
| Imagen hero | Device laptop con interface | Mantener device laptop, interfaz limpia, **sin neón ni cyberpunk** | **Mantener contenido**, actualizar styling alrededor (border, shadow) con nuevo palette |
| Texto titular | Color y tamaño según implementación | Grafito #1A1A1A, 48px/60px, font-weight 700 | **Actualizar CSS** o classes aplicadas |
| Subtítulo | Color y tamaño | Gris medio #8B95A0, 18px/28px | **Actualizar CSS** |

### 3.3. ModalidadesSection.tsx — Acciones de migración

| Aspecto | Actual | Objetivo | Acción |
|---------|--------|----------|--------|
| Grid desktop | 3 columnas variable | **Mantener grid 3 columnas**, aplicar nuevo espaciado | Usar clase grid-cols-3 o CSS grid `repeat(3, 1fr)` |
| Grid mobile | 1 columna | **Mantener 1 columna mobile** | Responsivity already en Tailwind/Clases existentes |
| Tarjeta fondo | Blanco o color según implementación | Fondo blanco #FFFFFF, borde 1px #E2E8F1 (Gris azulado claro) | **Actualizar border y background** CSS |
| Icono | Color según implementación | Línea Grafito #1A1A1A, tamaño 48x48px | **Actualizar color CSS** del ícono |
| Título tarjeta | Negrita, tamaño | Negro #1A1A1A, 18px Medium | **Aplicar font-weight: 500; font-size: 18px; color: #1A1A1A** |
| Subtítulo/Aciento | Azul acento | Azul Moderno #1E3A5F, 14px Regular | **Aplicar color: #1E3A5F; font-size: 14px; font-weight: 400** |
| Cuadrante Budget/Tiempo/Personalización | No existía o distinto | Cuadrícula pequeña bajo título con 3 tags: Budget ($$$/Largo/100%), Tiempo ($$/Medio/60%), Personalización ($/Corto/30%) | **Añadir/actualizar DOM** bajo estructura de título, usar tags estilo badge Azul Moderno |
| Hover tarjeta | Según implementación | Border #1E3A5F, box-shadow suave, icono a #1E3A5F | **Actualizar transición CSS** `:hover { border-color: var(--moderno-primary); }` |
| Estado active | Según implementación | Border #1E3A5F, bg #F0F5F5 (gris azulado 10% opacity) | **Actualizar CSS** `.modalidad-card.active { border-color: var(--moderno-primary); background-color: rgba(240, 245, 245, 0.1); }` |

### 3.4. ServicesSection.tsx — Acciones de migración

| Aspecto | Actual | Objetivo | Acción |
|---------|--------|----------|--------|
| Icono izquierda | Color implementación | Línea Grafito #1A1A1A, tamaño 24x24px | **Actualizar color** del ícono SVG o elemento visual |
| Título a la derecha | Negrita, tamaño | Negro #1A1A1A, 18px Medium | **Aplicar** `font-weight: 500; font-size: 18px; color: #1A1A1A` |
| Descripción corta | Color, tamaño | Gris medio #8B95A0, 14px Regular | **Aplicar** `color: #8B95A0; font-size: 14px; line-height: 1.5` |
| Layout card | Lista vertical o grid | Mismo layout, **nuevo padding y border-radius** | **Actualizar CSS** padding (24px), border-radius (8px) |
| Hover card | Según implementación | Fondo #F8FBFF, icono a #1E3A5F | **Actualizar CSS** `:hover { background-color: rgba(248, 251, 255, 1); }` |
| Responsividad | Según resolución | Mismo concepto, **nuevo spacing vertical/horizontal** | **Ajustar gap** a 16px coherente con system espaciado |

### 3.5. ProductCatalog.tsx — Acciones de migración y filtrado

| Aspecto | Actual | Objetivo | Acción |
|---------|--------|----------|--------|
| Grid de tarjetas | Grid de productos del ecosistema | **Mantener grid responsivo**, filtrar por `isAvailable` | **No reescribir grid**, filtrar datos en el `products` o `ecosistema` data source |
| Tarjeta imagen | Según producto | Altura fija 300px, imagen 2/3 superior, formato consistente | **Mantener estructura HTML**, actualizar CSS border/background |
| Etiqueta categoría | Badge producto | **Nueva etiqueta**: fondo #1E3A5F, texto blanco, rounded 4px, posición esquina superior derecha | **Añadir/actualizar DOM** `<span class="category-badge">` con styles CSS nuevos |
| Título solución | Nombre del producto | Negro #1A1A1A, 15px Medium, max 2 líneas ellipsis | **Actualizar CSS** `font-size: 15px; font-weight: 500; color: #1A1A1A; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;` |
| Categoría producto | De inventario verificado | Solo los 6 productos disponibles (Access, Play, Hosting, Mercatto, Academia, Pay) | **Filtrar en map/reduce** del dato source, NO mostrar los 7 inavailability |
| Hover tarjeta | Según implementación | Imagen escala 1.02, título a #1E3A5F | **Actualizar CSS** transition `transform 0.2s ease-out;` on hover |
| Estado "no disponible" | Productos UNAVAILABLE con CTA | **Quitar CTA** o desactivar, solo mostrar información | **Modificar lógica** de renderizado: if !product.isAvailable { render info only, no CTA } |

### 3.6. PortfolioSection.tsx — Acciones de migración

| Aspecto | Actual | Objetivo | Acción |
|---------|--------|----------|--------|
| Grid columns desktop | 4 columnas | **Mantener 4 columnas desktop** | Usar `grid-cols-4` o `repeat(4, 1fr)` |
| Grid columns mobile | 1 columna | **Mantener 1 columna mobile** | Responsivity ya definida en implementación actual |
| Altura cards | Variable o fija | **Misma altura todas las cards** | Aplicar `height: 100%; display: flex; flex-direction: column;` forced igualdad |
| Imagen | Aspect ratio, object-fit | `aspect-ratio: 4 / 3; object-fit: cover;` o `contain` según diseño | **Actualizar CSS** de la imagen dentro de cada card |
| Categoría tag | Bajo imagen | Pequeño, Azul Moderno fondo blanco o transparente, rounded 4px | **Añadir/actualizar** `<span>` debajo de imagen, styles CSS del badge |
| Link "Ver caso estudio" | Botón o texto | **Texto Grafito subrayado sutil**, NO botón completo con fondo | **Cambiar de botón a `<a>` o `<p>`** con text-decoration: underline color #1A1A1A sutil |
| Hover imagen | Efecto zoom/lens | **Escala 1.02 suave** + posible desaturación gris, NO efectos neon | **Actualizar CSS** `transform: scale(1.02);` on hover, transition 0.2s |
| Estados desierto | Si no hay proyectos | Placeholder con logo Moderno Tech o mensaje "Proyectos próximos" | **Añadir estado vacío** coherente con identidad visual |

### 3.7. TechnologiesSection.tsx — Acciones de migración

| Aspecto | Actual | Objetivo | Acción |
|---------|--------|----------|--------|
| Grid desktop | 4 columnas de logos | **Mantener 4 columnas desktop** | `grid-cols-4` o `repeat(4, max-content)` con max-width 40px por logo |
| Grid tablet | 2 columnas | **Mantener 2 tablet** | `grid-cols-2` en breakpoint tablet |
| Grid mobile | 1 columna | **Mantener 1 columna mobile** | `grid-cols-1` en mobile breakpoint |
| Logo tamaño | Variable | Máximo 40px de altura, mantener proporción | **Aplicar** `height: 40px; width: auto;` o `object-fit: contain` |
| Fondo logo | Transparente u oscuro | Fondo transparente o 1px border Gris azulado #F0F5F5 | **Aplicar** `border: 1px solid #F0F5F5;` o `background: transparent;` |
| Hover logo | Escala o color | **Escala 1.05** sutil o cambio sutil de color, NO neón | **CSS** `transition: transform 0.2s ease-out;` `hover { transform: scale(1.05); }` |
| Espacio entre logos | Gutters | 16px consistente con system espaciado | **Mantener gap-16** o equivalente en CSS |
| Sin logos terceros | Restricción clara | Usar ilustraciones conceptuales o patrones geométricos sutiles que representen tecnología/conectividad | **No importar logos** de terceros sin autorización; usar recursos gráficos abstractos del identity |

### 3.8. ContactSection.tsx — Acciones de migración y completado

| Aspecto | Actual | Objetivo | Acción |
|---------|--------|----------|--------|
| Campos del formulario | Nombre, email, mensaje (posiblemente incompletos) | **Añadir/ajustar**: nombre (obligatorio), email (obligatorio, type email), empresa (opcional), teléfono (opcional, type tel), mensaje (textarea, obligatorio) | **Actualizar JSX** del formulario añadiendo campos faltantes según wireframe |
| Etiquetas | Según implementación | Arriba del input O flotantes: al escribir, suben | **Definir estrategia**: usar etiquetas arriba para consistencia, o flotantes si el diseño lo requiere. El Style Guide sugiere ambos, decidir unificado. |
| Input border | Según componente | Border transparente por defecto, focus a color primario | **Aplicar** `border: 1px solid #D1D9E1;` (gris neutro) por defecto, `border-color: #1E3A5F` on focus |
| Input focus | Sin efecto definido o distinto | **Shadow + border #1E3A5F** de 2px, `box-shadow: 0 0 0 3px #F0F5F5;` | **Actualizar CSS** `&:focus { outline: none; border-color: var(--moderno-primary); box-shadow: 0 0 0 3px var(--moderno-primary-light); }` |
| Botón enviar | Texto "Enviar" o "Submit" | **BTN: "SOLICITAR COTIZACIÓN"** fondo #1E3A5F, texto Blanco, height 48-52px, rounded 4px, font-medium | **Actualizar texto y styles** del botón existente |
| Estado error | Según implementación | Texto Grafito con ícono línea delgado Rojo suave (no neón), abajo del campo | **Añadir/actualizar** `<p class="form-error">` con color y ícono consistentes |
| Estado éxito | Sin mensaje o genérico | **Mensaje inline** Verde suave o confirmación "Gracias, tu consulta fue enviada" | **Añadir estado** de éxito después de submit successful API call |
| Validación en tiempo real | Sin o básica | **Por cada campo**: email validate type, required fields check, mensajes debajo | **Añadir lógica** de validación frontend coherente con experiencia de usuario |

### 3.8. Footer.tsx — Acciones de migración visual

| Aspecto | Actual | Objetivo | Acción |
|---------|--------|----------|--------|
| Fondo | Gris medio o pattern | **Fondo Negro puro** #0A0E17 | **Actualizar CSS** `background-color: #0A0E17;` |
| Columnas desktop | 2, 3 o según implementación | **4 columnas**: izquierda (logo/descripción), centro-izq (categorías), centro-der (enlaces), derecha (contacto) | **Reestructurar grid** CSS `grid-template-columns: 1fr 1fr 1fr 1fr;` o layout con divs separados |
| Texto principal | Según implementación | **Gris azulado claro** #D1D9E1 a 60% opacity, o blanco en áreas destacadas | **Actualizar color** `color: rgba(209, 217, 225, 0.6);` para texto principal, `color: #FFFFFF;` para títulos/resaltados |
| Enlaces hover | Azul o según | **Desvanecerse a #1E3A5F**, sin subrayado o muy delgado | **Actualizar CSS** `a:hover { color: var(--moderno-primary); }` sin text-decoration o `text-decoration: none; text-decoration-color: transparent;` |
| Footer inferior | Margen superior + copyright | **Fondo Negro, texto Blanco 14px centered**, © 2026 MODERNO TECH | **Actualizar estructura HTML** footer-bottom sección, copyright year |
| Logo | Blanco o color | **Versión white filtrada** o transparente para fondo oscuro, o logo Grafito #1A1A1A sobre área destacada | **Modificar img src** o aplicar filter `invert(1) sepia(1) saturate(3) hue-rotate(180deg) brightness(1.2);` para versión blanca, o usar logo Grafito en área clara |
| Contacto en footer | Teléfono/email según | **Teléfono**: formato con enlace `tel:`, **Email**: `mailto:` link, **Dirección**: texto breve | **Añadir/actualizar** elementos `<div>` con contact info en columna derecha del footer |

---

## 4. Resumen del mapeo

| Enfoque | Decisión | Fundamento |
|---------|----------|-------------|
| Reutilizar componentes existentes | ✅ **100% sí** | Todos los componentes actuales cumplen la misma función que demandan los wireframes |
| Actualizar estilos vs recrear | ✅ **Actualizar estilos** | Preservar toda la lógica y funcionalidad React invertir en actualización visual consistente |
| Modificar vs agregar nuevos | ✅ **Modificar existentes** | Evitar duplicación en el codebase, mantener coherencia y reducir technical debt |
| Mantener funcionalidad actual | ✅ **Sí** | No hay riesgo de perder features existentes al actualizar la presentación UI |
| Migración de design tokens | ✅ **Necesaria (Fase 1)** | Actualizar --moderno-primary de #4c8dff a #1E3A5F; componentes leerán variables automáticamente |

**Plan de acción:** Actualizar `design-tokens.css` → Aplicar nuevos estilos CSS a componentes existentes (sin modificar JS lógico) → Validar responsive en breakpoints → QA integral. El resultado es una experiencia institucional coherente con la identidad Moderno Tech sin crear una segunda aplicación ni duplicar funcionalidades.

---
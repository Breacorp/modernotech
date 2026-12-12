# PLAN DE IMPLEMENTACIÓN VISUAL MODERNO TECH

## Visión general
Dividir el desarrollo en etapas pequeñas y gestionables, preservando componentes existentes y actualizando su presentación visual para alinearse con el `STYLE_GUIDE_MODERNO.md`. El plan consta de 10 fases, cada una con criterios de aceptación y pruebas definidas.

**Restricciones clave (PROMPT 13):**
- No implementar todavía hasta la aprobación
- No modificar código más allá de design-tokens.css y estilos CSS
- No eliminar componentes existentes
- No hacer commits, pushes ni deploys
- No modificar Moderno Pay ni Moderno ID
- No modificar Supabase

---

## 1. Fase 1: Fundamentos visuales y design tokens

**Archivos objetivo:**
- `src/styles/design-tokens.css` — Actualizar variables CSS

**Acciones detalladas:**
1. Reemplazar `--moderno-primary: #4c8dff` por `--moderno-primary: #1E3A5F`
2. Derivar y reemplazar `--moderno-primary-light: #162D45` (80% de #1E3A5F)
3. Derivar y reemplazar `--moderno-primary-deep: #0F2537` (60% de #1E3A5F)
4. Reemplazar `--moderno-accent-strong: #245bdb` por `--moderno-accent-strong: #0F2537`
5. Reemplazar `--moderno-accent-hover: #2f6bff` por `--moderno-accent-hover: #0D212f`
6. Actualizar `--moderno-border: rgba(255, 255, 255, 0.085)` por `--moderno-border: rgba(30, 58, 95, 0.15)` (ajuste para nuevo azul)
7. Actualizar `--moderno-border-hover: rgba(168, 199, 255, 0.32)` por `--moderno-border-hover: rgba(22, 45, 69, 0.35)`
8. Actualizar `--moderno-border-access: rgba(76, 141, 255, 0.24)` por `--moderno-border-access: rgba(30, 58, 95, 0.24)`
9. Reemplazar `--moderno-glow: rgba(76, 141, 255, 0.18)` por `--moderno-glow: rgba(30, 58, 95, 0.18)`
10. Reemplazar `--moderno-glow-blue: rgba(36, 91, 219, 0.24)` por `--moderno-glow-blue: rgba(15, 37, 55, 0.24)`
11. Mantener todos los tokens estructurales (radii, shadows base, section padding, grid) sin cambios

**Criterios de aceptación:**
- [] `design-tokens.css` tiene `--moderno-primary: #1E3A5F` en lugar de `#4c8dff`
- [] El contraste WCAG AA se mantiene con el nuevo palette (verificar texto sobre fondos principales)
- [] `prefers-reduced-motion` sigue funcionando correctamente (media query intacta)
- [] Todos los componentes React compilan sin errores de CSS personalizado

**Pruebas:**
- Compilar el proyecto (`npm run build`) y verificar que no hay errores de Sass/CSS
- Verificar visualmente en modo normal y con DevTools device mode
- Probar contraste con la herramienta de Chrome (Rendering → Force paint overflowing rect)

**Dependencias:** Ninguna (todas las componentes leen variables CSS)

**Orden:** Primera fase — sentar las bases sobre las cuales todas las demás fases dependerán

---

## 2. Fase 2: Header y navegación

**Archivos objetivo:**
- `src/components/Header.tsx` — Aplicar nuevo estilo visual (no reescribir lógica)
- `src/styles/design-tokens.css` — Ya actualizado en Fase 1

**Acciones detalladas:**
1. Aplicar nuevo fondo header: `transparent` en desktop, `rgba(10, 14, 23, 0.8)` en móvil con `backdrop-filter: blur(10px)`
2. Actualizar color del logo/textos principales a `Grafito #1A1A1A`
3. Aplicar nuevo estilo al menú desktop: enlaces con hover que cambia a `--moderno-primary` (#1E3A5F), separadores minimalistas (1px línea o spacing)
4. Actualizar menú móvil: hamburguesa con span color `#1A1A1A`, animación de transformación al abrir/cerrar usando el easing del style guide (`cubic-bezier(0.4, 0, 0.2, 1)`)
5. Posicionar CTA secundario a la derecha con estilo botón secondary: fondo transparente, borde 2px `#1E3A5F`, texto `#1E3A5F`
6. Implementar estado "scrolled": cuando el usuario descienda, aplicar `background: rgba(10, 14, 23, 0.8)` con `backdrop-filter: blur(10px)`
7. Aplicar focus-visible a los enlaces: `outline: 2px solid #1E3A5F; outline-offset: 2px` usando clase `.moderno-focus`

**Criterios de aceptación:**
- [] Header tiene `position: fixed; top: 0; left: 0; right: 0; z-index: 1000;`
- [] Logo Moderno Tech visible, color Grafito #1A1A1A o Negro #0A0E17
- [] Menú desktop en línea con ítems separados por 32px mínimo
- [ ] Menú móvil "hamburguesa" fijo en top, width/height 32px, que al hacer click revela las opciones con transición suave
- [ ] CTA secundario posición derecha, altura 48px mínimo, estilo secondary (border 2px #1E3A5F)
- [ ] Estado scrolled aplica después de descender 1vh: fondo rgba(10,14,23,0.8) + backdrop-filter blur(10px)
- [ ] Focus-visible en enlaces de navegación: outline 2px #1E3A5F, offset 2px
- [ ] Testing reduced motion: animaciones del menú deben desactivarse o reducirse drásticamente

**Pruebas:**
- Probar en desktop 1440px y mobile 320px
- Verificar estado scrolled después de hacer scroll
- Navegar con teclado Tab (focus-visible debe ser #1E3A5F 2px)
- Testing reduces motion: preferencia de sistema debe detener animaciones

**Dependencias:** Fase 1 (design-tokens.css actualizada)

**Orden:** Segunda fase — el header es el primer elemento visual que ve el usuario y establece la identidad de toda la experiencia

---

## 3. Fase 3: Hero

**Archivos objetivo:**
- `src/components/HeroVisual.tsx` — Aplicar nuevo diseño hero (fondo, CTA, distribución), mantener animaciones
- `src/styles/design-tokens.css` — Ya actualizado

**Acciones detalladas:**
1. Aplicar nuevo fondo/background al hero usando los colores del palette (Grafito, Negro, Gris azulado #F0F5F5, sin gradients excesivos o neón)
2. Ajustar titular: `font-size: 48px; line-height: 60px; font-weight: 700; color: #1A1A1A;` (Grafito)
3. Ajustar subtítulo: `font-size: 18px; line-height: 28px; color: #5C6B7A;` (Gris medio)
4. Crear/actualizar CTA primary: `background-color: #1E3A5F; color: #FFFFFF; font-size: 16px; padding: 16px 32px; border-radius: 6px;`
5. Crear/actualizar CTA secondary: `background-color: transparent; color: #1E3A5F; font-size: 16px; padding: 16px 32px; border-radius: 6px; border: 2px solid #1E3A5F;`
6. Ajustar layout: texto a la izquierda, imagen a la derecha en desktop (`grid-template-columns: 1fr 1fr; gap: 48px`)
7. En mobile: layout apilado (texto arriba, imagen abajo o hero solo con texto)
8. Ajustar imagen: device laptop con interfaz limpia, sin neón ni efectos cyberpunk, `max-width: 100%; height: auto;`
9. Mantener animaciones framer-motion del background (no tocarlas), pero asegurar `prefers-reduced-motion` respete la preferencia del usuario

**Criterios de aceptación:**
- [ ] Min-height: 480px en desktop, layout apilado en mobile (1 columna)
- [ ] Titular Grafito (#1A1A1A) 48px/60px, font-weight 700/700
- [ ] Subtítulo Gris medio (#8B95A0 o #5C6B7A) 18px/28px
- [ ] CTA primary: fondo #1E3A5F, texto Blanco (#FFFFFF), height 48px mínimo, rounded 6px
- [ ] CTA secondary: fondo transparente, borde #1E3A5F, texto #1E3A5F
- [ ] Layout desktop: grid 2 columnas, gap 48px entre texto e imagen
- [ ] Layout mobile: apilado vertical (texto sobre imagen o imagen abajo)
- [ ] Imagen: dispositivo laptop, interfaz limpia, sin efectos de lente o zoom excesivo
- [ ] Testing reduced motion: animaciones del fondo hero deben respetar la preferencia del usuario

**Pruebas:**
- Verificar en desktop 1440px y mobile 320px
- Confirmar que CTA tenga altura mínima 56px en mobile (touch target)
- Testing reduced motion: preferencia de sistema debe detener/reescalar animaciones
- Confirmar que no haya layout-shift al cambiar de desktop a mobile

**Dependencias:** Fase 1 completada

**Orden:** Tercera fase — el hero es el elemento central de la landing y define la primera impresión visual

---

## 4. Fase 4: Modalidades y Servicios

**Archivos objetivo:**
- `src/components/ModalidadesSection.tsx` — Aplicar nuevo estilo de tarjetas
- `src/components/ServicesSection.tsx` — Aplicar nuevo estilo de cards

**Dependencias:** Fase 1 completada

**Acciones Modalidades:**
1. Aplicar grid: 3 columnas desktop (`grid-cols-3`), 1 columna mobile
2. Estilo tarjeta: fondo blanco `#FFFFFF`, borde 1px `#E2E8F1` (gris azulado claro), border-radius 8px
3. Ícono lineal: color Grafito `#1A1A1A`, tamaño 48x48px, margin 0 auto 1rem
4. Título tarjeta: `font-weight: 500; font-size: 18px; color: #1A1A1A; margin-bottom: 0.5rem;`
5. Subtítulo/acento: `color: #1E3A5F; font-size: 14px; font-weight: 400;` (Azul Moderno)
6. Cuadrante Budget/Tiempo/Personalización: tags bajo título con 3 estados:
   - Budget: `$$$` / `Largo` / `100%` (fondo/graphite o tag style)
   - Tiempo: `$$` / `Medio` / `60%`
   - Personalización: `$` / `Corto` / `30%`
   - Usar badge estilo: fondo `#F0F5F5` (gris azulado muy claro) con texto `#1E3A5F` o invertido
7. Hover tarjeta: `border-color: #1E3A5F;` con `box-shadow: 0 4px 12px rgba(30, 58, 95, 0.08);` e `icono a #1E3A5F`
8. Estado active: `border-color: #1E3A5F;` con `background-color: rgba(240, 245, 245, 0.1);` (gris azulado 10% opacity)

**Acciones Servicios:**
1. Mismo concepto de cards: icono izquierda (lineal, #1A1A1A, 24x24px) + título derecha + descripción debajo
2. Título: `font-weight: 500; font-size: 18px; color: #1A1A1A; margin-bottom: 0.25rem;`
3. Descripción: `color: #8B95A0; font-size: 14px; line-height: 1.5;`
4. Layout card: padding 24px, border-radius 8px, transition `all 0.2s ease-out`
5. Hover card: `background-color: rgba(248, 251, 255, 1);` (fondo muy suave), `border-color: rgba(22, 45, 69, 0.1);` o sutil, `icono a #1E3A5F`

**Criterios de aceptación - Modalidades:**
- [ ] Grid 3 columnas desktop, 1 columna mobile responsive
- [ ] Tarjeta fondo blanco, borde 1px #E2E8F1, rounded 8px
- [ ] Ícono tamaño 48x48px, color #1A1A1A
- [ ] Título Negro #1A1A1A 18px Medium
- [ ] Subtítulo Azul Moderno #1E3A5F 14px Regular
- [ ] Cuadrante Budget/Tiempo/Personalización bajo título
- [ ] Hover: border #1E3A5F, box-shadow suave, icono a #1E3A5F
- [ ] Active state border #1E3A5F, bg rgba(240,245,245,0.1)

**Criterios de aceptación - Servicios:**
- [ ] Layout card consistente con nuevo padding y border-radius
- [ ] Ícono + título + descripción con jerarquía visual clara
- [ ] Hover: fondo #F8FBFF (gris azulado muy suave), icono a #1E3A5F
- [ ] Mantener funcionalidad existente (no reescribir lógica de qué servicio es)

**Pruebas:**
- Grid responsive en desktop 1440px y mobile 320px
- Touch targets mínimo 44px × 44px en todos los elementos de tarjeta
- Focus order lógico Tab través de todas las tarjetas de ambas secciones
- Confirmar que no haya layout-shift al hover o active state

**Dependencias:** Fase 1 completada

**Orden:** Cuarta fase — estas secciones definen la propuesta de valor y capacidades técnicas

---

## 5. Fase 5: Ecosistema y catálogo de productos

**Archivos objetivo:**
- `src/components/ProductCatalog.tsx` — Aplicar nuevo estilo + filtrado de productos

**Dependencias:** Fase 1 completada

**Acciones:**
1. Mantener grid responsivo: 3 columnas desktop, 2 tablet, 1 mobile
2. Altura fija tarjeta: 300px, fondo blanco `#FFFFFF`, borde 1px `#E2E8F1` (gris azulado claro)
3. Imagen: ocupa 2/3 superior del container, formato consistente (no heights desproporcionadas)
4. **Nueva etiqueta categoría**: fondo `#1E3A5F`, texto blanco `#FFFFFF`, rounded 4px, posición esquina superior derecha, padding 4px 8px, font-size 11px
5. Título solución: `font-size: 15px; font-weight: 500; color: #1A1A1A;` máximo 2 líneas con `white-space: nowrap; overflow: hidden; text-overflow: ellipsis;`
6. **Filtrado exclusivo**: solo productos con estado "available" del `CATALOGO_SERVICIOS_VERIFICADOS.md` (6 productos: Moderno Access, Moderno Play, Hosting Premium, Mercatto, Academia Online, Moderno Pay)
7. **Quitar CTA** de productos UNAVAILABLE (Cinema Studio AI, Voice AI, Nova Home, etc.) o desactivarlos, mostrando solo información
8. Hover tarjeta: `transform: scale(1.02);` sobre la imagen, `color: #1E3A5F;` en título, transition `0.2s ease-out`

**Criterios de aceptación:**
- [ ] Grid 3 columnas desktop, 2 tablet, 1 mobile responsive
- [ ] Altura fija tarjeta 300px, consistente en todas
- [ ] Etiqueta categoría tag: #1E3A5F fondo, blanco texto, rounded 4px, esquina superior derecha
- [ ] Título solución Negro #1A1A1A 15px Medium, max 2 líneas ellipsis
- [ ] Solo productos "available" muestran CTA "Conocer producto"
- [ ] Productos UNAVAILABLE: información sin CTA activa (o ocultos del grid principal)
- [ ] Hover: imagen escala 1.02, título a #1E3A5F, transition 0.2s ease-out
- [ ] No mostrar productos que no están en el inventario verificado

**Pruebas:**
- Filtrar por categorías y confirmar que solo aparezcan productos disponibles
- Grid responsive en todos los breakpoints (320, 768, 1024, 1440)
- Confirmar que el CTA "Conocer producto" funcione y navegue a la ficha correspondiente
- Testing: no mostrar estados de carga con spinners neón o colores no definidos

**Dependencias:** Fase 1 completada

**Orden:** Quinta fase — muestra el ecosistema de productos verificables

---

## 6. Fase 6: Portfolio y tecnologías

**Archivos objetivo:**
- `src.components.PortfolioSection.tsx` — Actualizar grid y cards
- `src.components.TecnologiesSection.tsx` — Actualizar grid de logos

**Dependencias:** Fase 1 completada

**Acciones Portfolio:**
1. Grid: 4 columnas desktop, 1 columna mobile (todas las cards misma altura)
2. Altura cards: forzada igual (`height: 100%; display: flex; flex-direction: column;`)
3. Imagen: `aspect-ratio: 4 / 3;` o `object-fit: cover/contain` consistente
4. **Etiqueta categoría**: debajo de la imagen, pequeño, fondo `#1E3A5F` con texto blanco o transparente, rounded 4px
5. Link "Ver caso de estudio": **Texto Grafito `#1A1A1A`, subrayado sutil (`text-decoration: underline; text-decoration-color: #1A1A1A; text-decoration-thickness: 1px;`), NO botón completo** con fondo
6. Hover imagen: `transform: scale(1.02);` sutil + posible desaturación gris muy suave, transition `0.2s ease-out`, NO efectos de lente ni neon
7. Estados desierto: placeholder con logo Moderno Tech o mensaje "Proyectos próximos" coherente con identidad

**Acciones Tecnologías:**
1. Grid: 4 columnas desktop, 2 tablet, 1 mobile
2. Cada tecnología: logo máximo 40px de altura, `width: auto;` para mantener proporción, `object-fit: contain`
3. Fondo: transparente o 1px border `Gris azulado #F0F5F5`
4. Hover: **escala 1.05** sutil o cambio de color sutil, `transition: transform 0.2s ease-out;`, NO neón
5. Espacio entre logos: gutters 16px consistente con system espaciado
6. **Sin logos de terceros** sin autorización: usar ilustraciones conceptuales o patrones geométricos sutiles que representen tecnología/conectividad

**Criterios de aceptación - Portfolio:**
- [ ] Grid 4 columnas desktop, 1 columna mobile, todas cards misma altura
- [ ] Imágenes aspect-ratio 4:3 o cuadradas, object-fit consistente
- [ ] Categoría tag debajo imagen, pequeño, #1E3A5F fondo/blanco texto o transparente rounded 4px
- [ ] Link "Ver caso de estudio": texto #1A1A1A subrayado sutil, no botón fondo
- [ ] Hover imagen: escala 1.02 suave, sin efectos neon ni lens
- [ ] Estados desierto coherentes con identidad visual

**Criterios de aceptación - Tecnologías:**
- [ ] Grid 4 columnas desktop, 2 tablet, 1 mobile
- [ ] Logo max 40px altura, proporción mantenida
- [ ] Fondo transparente o 1px border #F0F5F5
- [ ] Hover escala 1.05 sutil, sin neón
- [ ] Sin logos terceros sin autorización

**Pruebas:**
- Grid en todos breakpoints, sin cards desparejas ni alturas inconsistentes
- Focus order coherente través de todo el grid
- Confirmar que no haya imágenes de stock con personas forzadas o situaciones poco profesionales
- Testing: hover effects deben ser sutiles, no distractoras

**Dependencias:** Fase 1 completada

**Orden:** sexta fase — muestra proyectos propios y capacidades técnicas

---

## 7. Fase 7: Formulario de contacto

**Archivos objetivo:**
- `src.components.ContactSection.tsx` — Añadir/ajustar campos y estilos

**Dependencias:** Fase 1 completada

**Acciones:**
1. Añadir campos del formulario según wireframe:
   - `nombre`: input text, **obligatorio**, label "Nombre"
   - `email`: input email, **obligatorio**, label "Email", type="email"
   - `empresa`: input text, **opcional**, label "Empresa"
   - `teléfono`: input tel, **opcional**, label "Teléfono o WhatsApp"
   - `mensaje`: textarea, **obligatorio**, label "Consulta", min-height 120px, resize: vertical
2. **Etiquetas**: definir posición unificada. Opción recomendada: **etiquetas arriba del input** (más legible en desktop y mobile, consistente con Style Guide). Si se usan flotantes, comportarse: al focuser/ escribir, suben arriba reducidas.
3. **Input border**: `border: 1px solid #D1D9E1;` (gris neutro) por defecto
4. **Input focus**: `outline: none; border-color: #1E3A5F; box-shadow: 0 0 0 3px #F0F5F5;` (seno sutil alrededor)
5. **Botón enviar**: `background-color: #1E3A5F; color: #FFFFFF; font-weight: 500; font-size: 16px; padding: 16px 32px; border-radius: 6px; border: none; cursor: pointer; width: 100%; height: 52px;` (o 56px en mobile para touch target)
6. **Estado error**: `<p class="form-error">` con color `#E04545` (rojo suave, no neón), ícono de línea delgado, font-size 12px, margin-top 8px, display block debajo del campo correspondiente
7. **Estado éxito**: mensaje inline `background: rgba(30, 58, 95, 0.05); color: #1A1A1A; padding: 12px 16px; border-radius: 6px; margin-top 16px; display: none;` que se muestra después de submit successful
8. **Validación en tiempo real**: para cada campo — email tipo validation, required fields check, mensajes de error debajo de cada campo con color consistente

**Criterios de aceptación:**
- [ ] Campos: nombre (obligatorio), email (obligatorio, type email), empresa (opcional), teléfono (opcional), mensaje (obligatorio, textarea)
- [ ] Etiquetas: posición unificada (arriba del input o flotantes consistentes)
- [ ] Input border: #D1D9E1 por defecto, #1E3A5F al focus
- [ ] Input focus: outline none, border #1E3A5F 2px, shadow #F0F5F5 3px
- [ ] Botón enviar: #1E3A5F fondo, blanco texto, height 52px (desktop) / 56px (mobile), rounded 6px, width 100%
- [ ] Estado error: texto #E04545 (rojo suave), ícono línea delgado, abajo del field
- [ ] Estado éxito: mensaje inline coherente, se muestra después de submit exitósito
- [ ] Validación en tiempo real: email, required fields, mensajes claros debajo de campos

**Pruebas:**
- Probar formulario con validación en tiempo real (email sin @, required fields vacíos)
- Enviar formulario y confirmar estado success/error
- Tamaño de toque mínimo 44px en todos los campos y botón mobile
- Confirmar que el formulario no acepte datos inválidos (email sin @, required vacíos)

**Dependencias:** Fase 1 completada

**Orden:** Séptima fase — elemento de conversión principal (lead capture)

---

## 8. Fase 8: Footer

**Archivos objetivo:**
- `src.components.Footer.tsx` — Reestructurar distribución visual

**Dependencias:** Fase 1 completada

**Acciones:**
1. Aplicar fondo `background-color: #0A0E17;` (Negro puro)
2. Reestructurar columnas desktop en 4 columnas iguales:
   - **Izquierda**: `text-align: center; margin-bottom: 24px;` con logo y descripción breve de 2 líneas Grafito #1A1A1A
   - **Centro-izquierda**: enlaces por categoría (Soluciones, Servicios, Portfolio, Recursos) en lista `<ul><li>` sin subrayado fuerte, hover a #1E3A5F
   - **Centro-derecha**: mismos tipos de enlaces pero quizás enfoque distinto (Portfolio, Blog, Contacto)
   - **Derecha**: contacto - `tel:+54 9 11 2405-5705` (link `href="tel:..."`), `mailto:hola@moderotech.com`, dirección física breve
3. Texto principal: `color: rgba(209, 217, 225, 0.6);` (Gris azulado 60% opacity) para párrafos normales, `color: #FFFFFF;` para títulos y áreas destacadas
4. Enlaces hover: `color: #1E3A5F;` sin subrayado o `text-decoration: none; text-decoration-color: transparent;`
5. Footer inferior: `border-top: 1px solid rgba(255, 255, 255, 0.1);` o `border-top: 1px solid #1A1A1A;` muy sutil, `padding-top: 32px; margin-top: 48px; display: flex; justify-content: center; align-items: center; color: rgba(209, 217, 225, 0.5);` font-size 13px; © 2026 MODERNO TECH. TODOS LOS DERECHOS RESERVADOS.
6. **Logo**: versión white filtrada o `filter: invert(1) sepia(1) saturate(3) hue-rotate(180deg) brightness(1.2);` para fondo negro, o usar logo Grafito #1A1A1A en área clara del footer

**Criterios de aceptación:**
- [ ] Fondo Negro #0A0E17
- [ ] 4 columnas desktop layout consistente
- [ ] Columna izquierda: logo + descripción 2 líneas Grafito
- [ ] Enlaces hover a #1E3A5F, sin subrayado fuerte
- [ ] Texto principal #D1D9E1 60% opacity (o blanco en títulos)
- [ ] Footer inferior: Negro fondo, texto blanco 14px centered, copyright 2026
- [ ] Logo versión adecuada para fondo oscuro

**Pruebas:**
- Footer en desktop 1440px y mobile 320px
- Enlaces focus-visible coherentes (outline 2px #1E3A5F)
- Testing reduced motion: animaciones footer deben respetarse
- Confirmar que el copyright no tenga fecha futura incorrecta (2026)

**Dependencias:** Fase 1 completada

**Orden:** Octava fase — cierra la experiencia institucional y proporciona información de contacto

---

## 9. Fase 9: Responsive y microinteracciones

**Tareas (transversales a todas las fases verificadas al final):**
- Verificar comportamiento responsive en todos los breakpoints definidos: 320px (mobile), 768px (tablet), 1024px (notebook), 1440px (desktop), 1920px (pantallas grandes)
- Implementar microinteracciones útiles respaldando accesibilidad y rendimiento:
  - Transiciones hover en botones y tarjetas: `transition: all 0.2s ease-out;` con `cubic-bezier(0.4, 0, 0.2, 1)` (ease-out suave del style guide)
  - Transiciones sección: `0.3s ease-out` para cambios entre estados de sección
  - Focus-visible en todos los elementos interactivos: `outline: 2px solid #1E3A5F; outline-offset: 2px;` usando clase `.moderno-focus`
  - Lazy load de imágenes con placeholder o efecto fade-in al cargarse
  - Reveal en scroll (Intersection Observer) para secciones en páginas largas
  - Estados `disabled` consistentes en todos los componentes (opacity 50%, cursor not-allowed)
  - **Respetar `prefers-reduced-motion`**: todas las animaciones deben desactivarse o reducirse drásticamente para usuarios que lo soliciten

**Criterios de aceptación:**
- [ ] Sitio funciona correctamente en 5 breakpoints definidos (320, 768, 1024, 1440, 1920)
- [ ] Microinteracciones son sutiles, no distractoras ni excesivas
- [ ] Performance: time-to-interactive no degrade significativamente respecto a baseline
- [ ] Accessibility score WCAG AA mantenido o mejorado (contraste, focus order, alt text)
- [ ] Testing en dispositivos reales o Chrome DevTools device mode en los 5 breakpoints
- [ ] `prefers-reduced-motion` test: animaciones deben detenerse/reescalarse cuando el usuario lo solicite

**Pruebas:**
- Lighthouse performance > 90 (o mejora respecto a baseline antes de iniciar)
- Accessibility score > 90
- Mobile viewport testing en Chrome DevTools (320, 768, 1440 píxeles)
- Confirmar que no haya errores de consola relacionados con el nuevo palette o las nuevas clases CSS
- Probar la preferencia de reduced motion en las configuraciones del sistema operativo

**Dependencias:** Todas las fases anteriores completadas (Fases 1-8)

**Orden:** Novena fase — verificación final y optimización de experiencia de usuario

---

## 10. Fase 10: QA integral y auditoría visual

**Archivos objetivo:**
- `MATRIZ_QA_VISUAL_MODERNO.md` — Matriz de verificación (no modificar código, solo documentar)

**Tareas:**
- Ejecutar QA completa en todas las páginas/sectios del sitio
- Verificar que no haya regresiones visuales comparando antes/después del palette change
- Confirmar que el nuevo palette (#1E3A5F) se aplicó coherentemente en TODO el sitio (no solo en algunos componentes)
- Validar que no se hay perdido funcionalidad existente (navlinks, form submit, grid responsiveness)
- Verificar en 3 dispositivos mínimo: desktop (1440px), tablet (768px), mobile (320px)

**Entregables finales (documentación, no code changes):**
1. `VALIDACION_UX_UI_MODERNO.md` — ✅ Ya creado (validación de consistencia)
2. `MAPEO_COMPONENTES_MODERNO.md` — ✅ Ya creado (matriz componentes)
3. `PLAN_IMPLEMENTACION_VISUAL_MODERNO.md` — ✅ Ya creado (este documento)
4. `MATRIZ_QA_VISUAL_MODERNO.md` — Por crear (ver abajo sección de creación)

**Criterios de aceptación finales:**
- [ ] Sitio coherente visualmente en todo el reach (header, hero, todas las sections, footer)
- [ ] No hay componentes rotos ni funcionalidades perdidas respecto a la landing anterior
- [ ] Nuevo palette (#1E3A5F) aplicado de forma consistente en todas las variables CSS y componentes
- [ ] Accesibilidad WCAG AA mantenida (contraste mínimo 4.5:1 para texto normal, 3:1 para texto grande)
- [ ] Performance acceptable (Lighthouse scores no degradados significativamente)
- [ ] Responsive en 5 breakpoints verificado (mobile, tablet, notebook, desktop, large)
- [ ] QA firmado y listo para producción (respeto total a restricciones: no commits, no pushes, no deploys)

**Matriz QA resumen (ejecutar al final de Fase 9):**

| Componente | Visual OK | Funcional OK | Accesibilidad OK | Comentario |
|------------|-----------|--------------|------------------|------------|
| Header | ⬜ | ⬜ | ⬜ | Pendiente verificar después de Fase 2 |
| Hero | ⬜ | ⬜ | ⬜ | Pendiente verificar después de Fase 3 |
| Modalidades | ⬜ | ⬜ | ⬜ | Pendiente verificar después de Fase 4 |
| Servicios | ⬜ | ⬜ | ⬜ | Pendiente verificar después de Fase 4 |
| Catálogo/Productos | ⬜ | ⬜ | ⬜ | Pendiente verificar después de Fase 5 |
| Portfolio | ⬜ | ⬜ | ⬜ | Pendiente verificar después de Fase 6 |
| Tecnologías | ⬜ | ⬜ | ⬜ | Pendiente verificar después de Fase 6 |
| Formulario Contacto | ⬜ | ⬜ | ⬜ | Pendiente verificar después de Fase 7 |
| Footer | ⬜ | ⬜ | ⬜ | Pendiente verificar después de Fase 8 |
| design-tokens.css | ⬜ | N/A | ⬜ | Verificar #1E3A5F en lugar de #4c8dff |

**Orden:** Décima y última fase — validación completa antes de considerar el proyecto visualmente concluido (aunque según restricciones, sin deploy commits hasta nueva orden)

---

## CIERRE DEL PLAN DE IMPLEMENTACIÓN

### Resumen de fases y estimación de tiempo

| Fase | Título | Tiempo estimado | Estado |
|------|--------|----------------|--------|
| 1 | Fundamentos visuales y design tokens | 1-2 horas | Por iniciar |
| 2 | Header y navegación | 3-4 horas | Por iniciar |
| 3 | Hero | 4-5 horas | Por iniciar |
| 4 | Modalidades y Servicios | 5-6 horas | Por iniciar |
| 5 | Ecosistema y catálogo | 6-7 horas | Por iniciar |
| 6 | Portfolio y tecnologías | 7-8 horas | Por iniciar |
| 7 | Formulario contacto | 8-9 horas | Por iniciar |
| 8 | Footer | 9-10 horas | Por iniciar |
| 9 | Responsive + microinteracciones | 10-11 horas | Por iniciar |
| 10 | QA integral y auditoría visual | 11-12 horas | Por iniciar |
| **Total** | **10 fases completas** | **aprox. 60-66 horas** | **Planificación completa, sin implementación todavía** |

### Próximos pasos (luego de aprobación):

1. **Aprobar VALIDACIÓN_UX_UI_MODERNO.md, MAPEO_COMPONENTES_MODERNO.md y PLAN_IMPLEMENTACIÓN_VISUAL_MODERNO.md**
2. **Fase 1:** Actualizar `src/styles/design-tokens.css` con nuevo palette (#1E3A5F)
3. **Fase 2-10:** Ejecutar en orden, validando cada fase antes de progresar
4. **QA final:** Ejecutar MATRIZ_QA_VISUAL_MODERNO.md y documentar resultados
5. **Entregable:** Cuatro documentos de validación y planificación (sin commits, pushes ni deploys según restricciones)

### Recordatorio de restricciones (PROMPT 13):
- ❌ No implementar todavía (solo planificar y validar)
- ❌ No modificar código más allá de design-tokens.css y estilos CSS orientados a actualización visual
- ❌ No eliminar componentes existentes
- ❌ No hacer commits, pushes ni deploys
- ❌ No modificar Moderno Pay ni Moderno ID
- ❌ No modificar Supabase
- ✅ Sí: actualizar variables CSS, aplicar estilos nuevos a componentes existentes, crear documentos devalidación
- ✅ Sí: documentación completa y coherente de la dirección visual

**El presente `PLAN_IMPLEMENTACION_VISUAL_MODERNO.md` define el roadmap completo para llevar la identidad visual de Moderno Tech al sitio institucional existente, preservando toda la funcionalidad y arquitectura actuales.**

---
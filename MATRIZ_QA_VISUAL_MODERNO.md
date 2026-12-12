# MATRIZ QA VISUAL MODERNO TECH

## Propósito
Matriz de verificación visual y funcional para auditar el sitio web de Moderno Tech después de la implementación del nuevo diseño. Para ser utilizada en la Fase 10 del plan de implementación. Documento de solo lectura, sin modificaciones de código.

---

## 1.estructura general de verificación

| Fase | Componente | Breakpoint | Visual Check | Functional Check | Accessibility | Status |
|------|-----------|------------|--------------|------------------|---------------|--------|
| 2 | Header | 320px (mobile) | - Logo visible en posición superior izquierda<br>- Menú hamburguesa fijo<br>- CTA secundario a la derecha<br>- Estado scrolled aplicado después de descender | - Links navegación funcional (href correctos)<br>- Focus-visible en enlaces Tab navigation<br>- Reduced motion respeta preferencia usuario | - Contraste Grafito/blanco ✅<br>- Focus ring visible ✅<br>- Text size readable ✅ | ⬜ Pendiente |
| 2 | Header | 1440px (desktop) | - Layout horizontal de menú<br>- Logo tamaño proporcional<br>- Estado scrolled con backdrop-filter blur<br>- CTA secundario visible a la derecha | - Menú desktop en línea<br>- Clic en cada link de navegación<br>- Focus-visible 2px #1E3A5F | - Mismo contraste que mobile ✅<br>- Focus ring ✅<br>- Lang="es" en html ✅ | ⬜ Pendiente |
| 3 | Hero | 320px (mobile) | - Layout apilado (texto sobre imagen o invertido)<br>- CTA height mínima 56px para touch<br>- Sin imágenes de stock forzadas<br>- Sin gradientes excesivos ni neón | - CTA primary clickable<br>- CTA secondary hover funcional<br>- Imagen no causa layout-shift | - Contrast título/background ✅<br>- Text size readable ✅<br>- Reduced motion test ✅ | ⬜ Pendiente |
| 3 | Hero | 1440px (desktop) | - Texto a la izquierda, imagen a la derecha<br>- CTA prominent (foco visual)<br>- Sin efectos de lente o zoom excesivo en imagen<br>- Fondo coherente con palette | - CTA primary hover functional<br>- Imagen scale hover 1.02 suave<br>- Lazy load con placeholder si aplica | - WCAG AA contrast ✅<br>- Textos no overflow ✅<br>- Focus order lógico ✅ | ⬜ Pendiente |
| 4 | Modalidades | 320px (mobile) | - 1 columna vertical<br>- Altura tarjeta consistente<br>- Espacio táctil mínimo 44px<br>- Cuadrante Budget/Tiempo/Personalización visible | - Hover en mobile (touch events)<br>- Active state keyboard navigation<br>- Grid no break en móvil | - Contrast icon/título ✅<br>- Text size readable ✅<br>- Focus order lógico ✅ | ⬜ Pendiente |
| 4 | Modalidades | 1440px (desktop) | - 3 columnas grid<br>- Cuadrante Budget/Tiempo/Personalización bajo título<br>- Hover border #1E3A5F visible<br>- Estado active bg rgba(240,245,245,0.1) | - Hover mouse over tarjeta funcional<br>- Active state via keyboard<br>- Transición 0.2s ease-out fluida | - Border color contrast ✅<br>- Focus order lógico ✅<br>- Shadow hover sutil ✅ | ⬜ Pendiente |
| 4 | Servicios | 320px (mobile) | - 1 card por fila vertical<br>- Ícono + título + descripción<br>- Sin diseño genérico o plantilla-appearance<br>- Espaciado coherente | - Hover funcional via touch<br>- Focus mediante Tab a través de todas<br>- Sin layout-shift al interaccionar | - Color contrast all elements ✅<br>- Error messages ausentes (solo visual) ✅<br>- Touch target 44px ✅ | ⬜ Pendiente |
| 4 | Servicios | 1440px (desktop) | - Grid definido (layout propio)<br>- Mismo estilo que modalidades (coherencia visual)<br>- Hover sutil fondo #F8FBFF<br>- Icono a #1E3A5F al hover | - Estados hover/active funcional<br>- Nav a otras secciones desde servicio | - Focus rings consistent ✅<br>- WCAG contraste ✅<br>- Sin elementos distractores ✅ | ⬜ Pendiente |
| 5 | Catálogo/Productos | 320px (mobile) | - 1 columna vertical<br>- Etiqueta categoría arriba/visible<br>- Título solución 2 líneas max ellipsis<br>- Solo productos "available" del inventario verificado (6) | - Filtrar productos available funcional<br>- CTA "Conocer producto" clickable<br>- Productos UNAVAILABLE: sin CTA activa | - Category tag contrast ✅<br>- Product title readable ✅<br>- Lazy load tested ✅ | ⬜ Pendiente |
| 5 | Catálogo/Productos | 1440px (desktop) | - Grid 3 columnas<br>- Imagen 2/3 superior del container<br>- Hover escala 1.02 suave<br>- Título solución max 2 líneas con ellipsis | - Hover animation fluida<br>- Lazy load con placeholder si aplica<br>- CTA "Conocer producto" navega a ficha | - Image aspect ratio consistent ✅<br>- Lazy load tested ✅<br>- No mostrar productos no available con CTA ✅ | ⬜ Pendiente |
| 6 | Portfolio | 320px (mobile) | - 1 columna vertical<br>- Mismas heights cards forzadas<br>- Etiqueta categoría debajo imagen<br>- Link "Ver caso de estudio" subrayado sutil (texto, no botón) | - Link funcional "Ver caso de estudio"<br>- Grid 1col responsivo<br>- No screenshots con datos sensibles | - Grid 1col ✅<br>- Link focus-visible ✅<br>- Alt text imágenes ✅<br>- No imagen con datos sensibles ✅ | ⬜ Pendiente |
| 6 | Portfolio | 1440px (desktop) | - 4 columnas grid<br>- Mismas heights todas las cards<br>- Categoría tag debajo imagen<br>- Link "Ver caso de estudio" subrayado sutil | - Grid 4columns consistente<br>- Hover gallery efecto suave (scale 1.02)<br>- Nav a detalle de proyecto | - Consistent grid ✅<br>- Focus visual ✅<br>- No imagen con datos sensibles ✅ | ⬜ Pendiente |
| 6 | Tecnologías | 320px (mobile) | - 1 columna de logos<br>- Logo max 40px altura<br>- Fondo transparente o 1px border #F0F5F5<br>- Hover escala 1.05 sutil | - Grid 1col responsivo<br>- Hover funcional via touch<br>- Sin logos terceros sin autorización | - Logo size consistent ✅<br>- Hover touch ✅<br>- Sin terceros sin auth ✅ | ⬜ Pendiente |
| 6 | Tecnologías | 1440px (desktop) | - 4 columnas grid de logos<br>- Cada tecnología logo max 40px<br>- Fondo transparente o 1px border #F0F5F5<br>- Hover escala 1.05 o color sutil | - Grid 4cols fluido<br>- Hover mouse funcional<br>- Sin logos terceros sin autorización | - Grid 4cols fluido ✅<br>- Hover mouse ✅<br>- Sin terceros sin auth ✅ | ⬜ Pendiente |
| 7 | Formulario Contacto | 320px (mobile) | - Campos verticales apilados<br>- Altura botón 56px para touch target<br>- Sin placeholders como única ayuda<br>- Validación en tiempo real debajo de cada campo | - Validación en tiempo real (email, required)<br>- Enviar form functional<br>- Estados success/error visibles<br>- Touch target mínimo 44px | - Required fields marked ✅<br>- Error messages clear ✅<br>- Touch target 44px ✅<br>- Form label association ✅ | ⬜ Pendiente |
| 7 | Formulario Contacto | 1440px (desktop) | - Layout posiblemente 2 columnas si aplica<br>- Todos los campos visibles sin overflow<br>- Botón submit funcional<br>- Estados error/success visibles | - Submit button funcional<br>- Validación preventiva<br>- Feedback visual success/error | - Form label association ✅<br>- Contrast error text ✅<br>- Focus order ✅ | ⬜ Pendiente |
| 8 | Footer | 320px (mobile) | - Logo + descripción en vertical<br>- Enlaces en lista vertical<br>- Contacto (tel/email) en línea<br>- Footer inferior con copyright 2026 | - Links footer clickables<br>- Footer inferior layout consistente<br>- Copyright año correcto | - Footer contrast ✅<br>- Links focus-visible ✅<br>- Lang="es" en html ✅ | ⬜ Pendiente |
| 8 | Footer | 1440px (desktop) | - 4 columnas layout consistente<br>- Footer inferior separado<br>- Enlaces hover a #1E3A5F<br>- Texto principal #D1D9E1 60% opacity | - Menú footer funcional<br>- Enlaces hover funcional<br>- Background Negro #0A0E17 ✅ | - Background Negro ✅<br>- Textos Gris claro ✅<br>- Legal links ✅ | ⬜ Pendiente |
| Diseño Tokens | Todos | Todos | - #1E3A5F como primary en lugar de #4c8dff<br>- Sin valores del palette antiguo restante<br>- Todos los tokens coherentes | - N/A (solo estilo)<br>- Compilación exitosa<br>- Variables CSS aplicadas globalmente | - Variable consistency ✅<br>- No deprecated values ✅ | ⬜ Pendiente |

---

## 2. Checklist de verificación por fase

### Fase 2 — Header
- [ ] Header fijo top 0, z-index 1000
- [ ] Logo Grafito #1A1A1A o Negro #0A0E17 visible
- [ ] Menú desktop horizontal con ítems separadores
- [ ] Menú móvil hamburguesa fija top, reveal suave
- [ ] CTA secundario derecha, estilo secondary
- [ ] Estado scrolled: rgba(10,14,23,0.8) + backdrop-filter blur(10px)
- [ ] Focus-visible enlaces: outline 2px #1E3A5F, offset 2px
- [ ] Reduced motion: animaciones se detienen/reescalan

### Fase 3 — Hero
- [ ] Min-height 480px desktop, apilado mobile
- [ ] Titular Grafito #1A1A1A 48px/60px
- [ ] Subtítulo Gris medio 18px/28px
- [ ] CTA primary: #1E3A5F fondo, blanco texto
- [ ] CTA secondary: borde #1E3A5F, texto #1E3A5F
- [ ] Layout desktop: texto izquierda, imagen derecha, gap 48px
- [ ] Layout mobile: apilado vertical
- [ ] Imagen device laptop, sin neón ni efectos cyberpunk
- [ ] Reduced motion: respeta prefers-reduced-motion

### Fase 4 — Modalidades y Servicios
- [ ] Modalidades: grid 3col desktop, 1col mobile
- [ ] Tarjetas fondo blanco, borde 1px #E2E8F1
- [ ] Ícono lineal Grafito #1A1A1A 48x48px
- [ ] Título Negro #1A1A1A 18px Medium
- [ ] Subtítulo Azul Moderno #1E3A5F 14px
- [ ] Cuadrante Budget/Tiempo/Personalización
- [ ] Hover: border #1E3A5F, box-shadow, icono a #1E3A5F
- [ ] Active state border #1E3A5F, bg rgba(240,245,245,0.1)
- [ ] Servicios: icono + título + descripción estilo consistente
- [ ] Hover servicios: fondo #F8FBFF, icono a #1E3A5F

### Fase 5 — Catálogo/Productos
- [ ] Grid 3col desktop, 2 tablet, 1 mobile
- [ ] Altura fija tarjeta 300px consistente
- [ ] Etiqueta categoría tag: #1E3A5F fondo, blanco texto, rounded 4px esquina SR
- [ ] Título solución Negro #1A1A1A 15px Medium, max 2 líneas ellipsis
- [ ] Solo productos "available" (6 del inventario verificado) con CTA
- [ ] Productos UNAVAILABLE: sin CTA activa o información solo
- [ ] Hover: imagen scale 1.02, título a #1E3A5F

### Fase 6 — Portfolio y Tecnologías
- [ ] Portfolio: grid 4col desktop, 1col mobile, cards misma altura
- [ ] Imágenes aspect-ratio 4:3 o cuadradas, object-fit consistente
- [ ] Categoría tag debajo imagen, pequeño, #1E3A5F
- [ ] Link "Ver caso de estudio": texto #1A1A1A subrayado sutil, NO botón
- [ ] Hover imagen: scale 1.02 suave, sin neon/lens
- [ ] Tecnologías: grid 4col desktop, 2 tablet, 1 mobile
- [ ] Logo max 40px altura, fondo #F0F5F5 1px o transparente
- [ ] Hover logo: scale 1.05 sutil, sin neón
- [ ] Sin logos terceros sin autorización

### Fase 7 — Formulario Contacto
- [ ] Campos: nombre (obligatorio), email (obligatorio type email), empresa (opcional), teléfono (opcional), mensaje (obligatorio textarea)
- [ ] Etiquetas: posición unificada arriba del input
- [ ] Input border: #D1D9E1 defecto, #1E3A5F al focus
- [ ] Input focus: outline none, border #1E3A5F 2px, shadow #F0F5F5 3px
- [ ] Botón enviar: #1E3A5F fondo, blanco texto, height 52px desktop / 56px mobile, rounded 6px, width 100%
- [ ] Estado error: texto #E04545 (rojo suave), ícono línea delgado, abajo field
- [ ] Estado éxito: mensaje inline coherente, después submit exitioso
- [ ] Validación tiempo real: email, required fields, mensajes claros

### Fase 8 — Footer
- [ ] Fondo Negro #0A0E17
- [ ] 4 columnas desktop layout consistente
- [ ] Columna izquierda: logo + descripción Grafito 2 líneas
- [ ] Enlaces hover a #1E3A5F, sin subrayado fuerte
- [ ] Texto principal #D1D9E1 60% opacity (o blanco en títulos)
- [ ] Footer inferior: Negro fondo, texto blanco 14px centered, © 2026
- [ ] Logo versión adecuada fondo oscuro

### Fase 9 — Responsive + microinteracciones
- [ ] Sitio OK en 5 breakpoints: 320, 768, 1024, 1440, 1920
- [ ] Microinteracciones sutiles, no distractoras
- [ ] Performance Lighthouse > 90 (o mejora baseline)
- [ ] Accessibility score > 90 WCAG AA
- [ ] Testing device mode Chrome: 320, 768, 1440 px
- [ ] prefers-reduced-motion: animaciones se detienen/reescalan

### Fase 10 — QA global
- [ ] Sitio coherente visualmente en todo reach
- [ ] No componentes rotos ni funcionalidades perdidas
- [ ] Nuevo palette #1E3A5F consistente en TODO
- [ ] Accesibilidad WCAG AA mantenida
- [ ] Performance no degradado significativamente
- [ ] Responsive 5 breakpoints verificado
- [ ] QA firmado documentado

---

## 3. Notas y consideraciones

### Colores críticos a verificar
- **#1E3A5F (Azul Moderno):** Debe aparecer en CTAs, focus states, hover states, border colors, badge categories, y como color principal del sistema
- **#1A1A1A (Grafito):** Debe aparecer en títulos, textos principales, elementos de navegación
- **#0A0E17 (Negro):** Fondo footer, estados premium, áreas de fuerte contraste
- **#F0F5F5 (Gris azulado):** Fonds de tarjetas, borders, inputs, fondos secundarios
- **#FFFFFF (Blanco):** Fondos principales, cards, formularios
- **#D1D9E1 (Gris azulado claro 60%):** Texto principal en footer, áreas secundarias

### Elementos que NUNCA deben aparecer
- Morado predominante en cualquier sección
- Neón o efectos de glow excesivos
- Gradientes que no formen parte de la paleta oficial
- Efectos gratuitos o cyberpunk
- Tarjetas genéricas con diseño de plantilla
- Logos de terceros sin autorización
- Estados disabled con color rojo neón
- CTA con tamaño táctil < 44px × 44px

### Elementos que SÍ deben aparecer
- Focus-visible 2px #1E3A5F en todos los elementos interactivos
- Estados hover con transición 0.2s ease-out cubic-bezier(0.4, 0, 0.2, 1)
- Reducir motion respeta prefers-reduced-motion media query
- Grid 12 columnas con gutters 16px consistente
- Altura de línea 1.4-1.6 para párrafos
- Tamaño de texto base 16px o mayor

### Devices de testeo obligatorio
1. **Desktop:** 1440px (Chrome/Firefox/Edge latest)
2. **Tablet:** 768px (iPad landscape/portrait mode en DevTools)
3. **Mobile:** 320px (iPhone reciente en DevTools device mode)

### Herramientas recomendadas para QA
- Chrome DevTools (Device mode, Rendering tab, Accessibility tab)
- Lighthouse (performance, accessibility, best practices, SEO)
- Color contrast checker (WCAG AA verification)
- Reduce motion system preference (Settings > Accessibility)
- Manual testing with keyboard only (Tab navigation)

---

## 4. Prioridad de reporte de incidencias

Si se detectan problemas durante el QA, priorizar en este orden:

1. **Crítico:** CTA principal/secondary no funcional, links rotos, formulario submission fallido, accessibility blockers (contrast < 4.5:1, focus invisible)
2. **Alto:** Visual desalineado en breakpoints clave, grid inconsistente, imágenes que overflow, hover states que no funcionen
3. **Mediano:** Microinteracciones lentas, animaciones que no respetan reduced motion, typography inconsistente entre breakpoints
4. **Bajo:** Espaciado menor, colores que varian levemente entre componentes, textos que podrían ser más claros/oscuros

## CIERRE

**Matriz QA completada para validar la implementación visual de Moderno Tech.**

**Objetivo:** Verificar que el nuevo diseño aplicando el palette #1E3A5F (Azul Moderno), los colores Grafito #1A1A1A, Negro #0A0E17, Gris azulado #F0F5F5 y Blanco #FFFFFF se haya aplicado de forma coherente en todo el sitio institucional, preservando funcionalidad existente y cumpliendo con accesibilidad WCAG AA.

**Próximo paso:** Ejecutar esta matriz en la Fase 10 después de completadas todas las fases de implementación (Fases 1-9). Documentar resultados y determinar si requieren ajustes menores o la implementación está lista para consideración final (respeto siempre a las restricciones: no commits, no pushes, no deploys sin aprobación explícita).
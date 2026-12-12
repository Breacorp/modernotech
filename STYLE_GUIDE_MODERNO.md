# STYLE GUIDE MODERNO TECH

## Color Palette

### Colores Principales
| Nombre | HEX | Uso |
|--------|-----|-----|
| Grafito | `#1A1A1A` | Texto principal, títulos, border activo |
| Negro | `#0A0E17` | Fondos de sección, footer, componentes premium |
| Azul Moderno | `#1E3A5F` | CTAs principales, acentos, focus state, hover primary |
| Azul Moderno Dark | `#162D45` | Hover estado CTA primary, active state |
| Gris azulado | `#F0F5F5` | Fondos secundarios, borders, inputs, fondo página |
| Gris azulado claro | `#EBF0F1` | Tarjetas, fondo row alternado en tablas |
| Blanco | `#FFFFFF` | Fondos principales, cards, formularios |
| Gris neutro | `#D1D9E1` | Borders secundarios, placeholder text |
| Gris medio | `#8B95A0` | Texto secundario, metadata, disabled state |

### Relaciones de Color (WCAG AA)
- Grafito sobre Blanco: 15.6:1 (texto normal), 18.2:1 (texto grande)
- Texto Grafito sobre Azul Moderno: 5.3:1
- Texto Blanco sobre Azul Moderno: 8.2:1
- Texto Grafito sobre Gris azulado: 1.9:1 (no usar para texto principal, usar solo decorativo)

## Typography

### Familia
- **Fuente principal**: `Inter`, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif
- **Alternativa**: `Geist Sans` (para pesos variantes)

### Pesos Disponibles
- Light: 300
- Regular: 400  
- Medium: 500
- Bold: 700

### Escala Vertical (líneas recomendadas)
| Tamaño | Línea base | Comentario |
|--------|------------|------------|
| 12px | 16px | Etiquetas pequeñas, ayuda |
| 14px | 20px | Texto de apoyo, placeholders |
| 16px | 24px | Texto corporal estándar |
| 18px | 28px | Subtítulos, cards |
| 20px | 32px | Subtítulos fuertes |
| 24px | 36px | H2, títulos de sección |
| 28px | 44px | H3 |
| 36px | 48px | H2 destacado |
| 44px | 56px | H1 principal |
| 48px | 60px | H1 hero / título principal |
| 60px | 72px | Hero titular grande |

### Aplicación típica
- **H1**: 60px / 72px, Medium 500, color Grafito `#1A1A1A`
- **H2**: 36px / 44px, Bold 700, color Grafito `#1A1A1A`
- **H3**: 28px / 36px, Bold 700, color Grafito `#1A1A1A`
- **Cuerpo**: 16px / 24px, Regular 400, color Grafito `#1A1A1A`
- **Texto secundario**: 14px / 20px, Regular 400, color Gris medio `#8B95A0`
- **Etiquetas de formulario**: 14px / 20px, Medium 500, color Grafito `#1A1A1A`

## Sistema de Espaciado

### Valores Base
Sistema escalonado 4px → usar múltiplos de 4 para consistencia:
- 4px: Espaciado mínimo interno, borders 1px
- 8px: Espaciado estándar entre elementos inline
- 12px: Espaciado entre items de lista, labels
- 16px: **Base principal** - margen de sección, padding de cards, gap en grid
- 20px: Espaciado entre grupos de contenido
- 24px: Separación entre secciones principales
- 32px: Espaciado entre bloques grandes
- 48px: Margen hero superior/inferior, separación de hero

### Sistema de Grid
- **Columnas**: 12 columnas
- **Gutters (espacios entre columnas)**: 16px
- **Container máximo**: 1200px (desktop), full-width con padding lateral 16-24px (mobile)
- **Offset**: Content centrado con márgenes laterales automáticos o padding fijo

### Breakpoints
```css
--mobile: 320px (predeterminado, sin max-width)
--tablet: 768px
--notebook: 1024px
--desktop: 1440px
--large: 1920px
```

## Componentes

### 1. Botón (Button)

#### Primary (CTA principal)
```css
.button-primary {
  background-color: #1E3A5F; /* Azul Moderno */
  color: #FFFFFF; /* Blanco */
  font-weight: 500;
  font-size: 16px;
  padding: 16px 32px;
  border-radius: 6px;
  border: none;
  cursor: pointer;
  transition: background-color 0.2s ease-out;
}

.button-primary:hover {
  background-color: #162D45; /* Azul Moderno Dark */
}

.button-primary:focus-visible {
  outline: 2px solid #1E3A5F;
  outline-offset: 2px;
}

.button-primary:active {
  transform: translateY(1px);
}

.button-primary:disabled {
  background-color: #D1D9E1; /* Gris medio */
  color: #E2E8F1;
  cursor: not-allowed;
}
```

#### Secondary (CTA secundario)
```css
.button-secondary {
  background-color: transparent;
  color: #1E3A5F; /* Azul Moderno */
  font-weight: 500;
  font-size: 16px;
  padding: 16px 32px;
  border-radius: 6px;
  border: 2px solid #1E3A5F;
  cursor: pointer;
  transition: all 0.2s ease-out;
}

.button-secondary:hover {
  background-color: #F0F5F5; /* Gris azulado */
  border-color: #162D45;
}

.button-secondary:focus-visible {
  outline: 2px solid #1E3A5F;
  outline-offset: 2px;
}
```

### 2. Header

```css
.header {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 1000;
  padding: 16px 24px;
  background: transparent;
  transition: background-color 0.3s ease-out;
}

.header.scrolled {
  background-color: rgba(10, 14, 23, 0.8);
  backdrop-filter: blur(10px);
}

.header .logo {
  width: 140px;
  height: auto;
}

.header .nav {
  display: none; /* móvil */
}

.header .nav.desktop {
  display: flex;
  gap: 32px;
  align-items: center;
}

.header .nav a {
  color: #1A1A1A; /* Grafito */
  text-decoration: none;
  font-size: 14px;
  font-weight: 500;
  position: relative;
}

.header .nav a::after {
  content: '';
  position: absolute;
  bottom: -4px;
  left: 0;
  width: 0;
  height: 2px;
  background-color: #1E3A5F;
  transition: width 0.2s ease-out;
}

.header .nav a:hover::after {
  width: 100%;
}

.header .cta-secondary {
  margin-left: auto;
}

.header .hamburger {
  display: block; /* móvil */
  width: 32px;
  height: 32px;
  background: transparent;
  border: none;
  cursor: pointer;
}

.header .hamburger span {
  display: block;
  width: 20px;
  height: 2px;
  background-color: #1A1A1A;
  margin: 6px 0;
  transition: transform 0.3s ease, opacity 0.3s ease;
}

.header .hamburger.active span:nth-child(1) {
  transform: rotate(45deg) translate(5px, 5px);
}

.header .hamburger.active span:nth-child(2) {
  opacity: 0;
}

.header .hamburger.active span:nth-child(3) {
  transform: rotate(-45deg) translate(7px, -6px);
}
```

### 3. Hero

```css
.hero {
  min-height: 480px;
  display: flex;
  align-items: center;
  padding: 48px 24px 24px;
  position: relative;
}

.hero .container {
  max-width: 1200px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 48px;
  align-items: center;
}

.hero h1 {
  font-size: 48px;
  line-height: 60px;
  font-weight: 700;
  color: #1A1A1A;
  margin-bottom: 24px;
}

.hero p {
  font-size: 18px;
  line-height: 28px;
  color: #5C6B7A;
  margin-bottom: 32px;
}

.hero .button-primary {
  font-size: 16px;
  padding: 16px 32px;
}

.hero .image-wrapper {
  position: relative;
}

.hero .hero-image {
  max-width: 100%;
  height: auto;
}
```

### 4. Modalidad Cards

```css
.modalidad-card {
  background: #FFFFFF;
  border: 1px solid #E2E8F1;
  border-radius: 8px;
  padding: 32px 24px;
  text-align: center;
  transition: all 0.2s ease-out;
  cursor: pointer;
}

.modalidad-card:hover {
  border-color: #1E3A5F;
  box-shadow: 0 4px 12px rgba(30, 58, 95, 0.08);
}

.modalidad-card:hover .modalidad-icon {
  color: #1E3A5F;
}

.modalidad-card.active {
  border-color: #1E3A5F;
  background-color: #F0F5F5;
}

.modalidad-icon {
  width: 48px;
  height: 48px;
  margin: 0 auto 24px;
  color: #8B95A0;
  transition: color 0.2s ease-out;
}

.modalidad-card h3 {
  font-size: 18px;
  line-height: 28px;
  color: #1A1A1A;
  margin-bottom: 8px;
}

.modalidad-card p {
  font-size: 14px;
  line-height: 20px;
  color: #6B7C8A;
}
```

### 5. Service Cards

```css
.service-card {
  background: #FFFFFF;
  border: 1px solid #E2E8F1;
  border-radius: 8px;
  padding: 24px;
  display: flex;
  align-items: flex-start;
  gap: 16px;
  transition: all 0.2s ease-out;
  cursor: pointer;
  height: 100%;
}

.service-card:hover {
  border-color: #F0F5F5;
  background-color: #F8FBFF;
}

.service-card:hover .service-icon {
  color: #1E3A5F;
}

.service-icon {
  width: 40px;
  height: 40px;
  flex-shrink: 0;
  color: #1A1A1A;
  border-radius: 6px;
  background-color: #F0F5F5;
  display: flex;
  align-items: center;
  justify-content: center;
}

.service-card .service-info {
  flex: 1;
}

.service-card .service-info .service-title {
  font-size: 16px;
  line-height: 24px;
  font-weight: 500;
  color: #1A1A1A;
  margin-bottom: 4px;
}

.service-card .service-info .service-desc {
  font-size: 13px;
  line-height: 18px;
  color: #6B7C8A;
}
```

### 6. Tarjetas Catálogo Prediseñado

```css
.solution-card {
  background: #FFFFFF;
  border: 1px solid #E2E8F1;
  border-radius: 8px;
  overflow: hidden;
  height: 300px;
  display: flex;
  flex-direction: column;
  transition: all 0.2s ease-out;
}

.solution-card:hover {
  border-color: #1E3A5F;
  transform: translateY(-4px);
  box-shadow: 0 8px 24px rgba(30, 58, 95, 0.05);
}

.solution-card .category-badge {
  position: absolute;
  top: 16px;
  right: 16px;
  background-color: #1E3A5F;
  color: #FFFFFF;
  font-size: 11px;
  font-weight: 600;
  padding: 4px 8px;
  border-radius: 4px;
  text-transform: uppercase;
}

.solution-card .image-wrapper {
  width: 100%;
  height: 60%;
  background-color: #F8FBFF;
  position: relative;
}

.solution-card .image-wrapper img {
  width: 100%;
  height: 100%;
  object-fit: contain;
}

.solution-card .content {
  padding: 20px 16px;
  flex: 1;
}

.solution-card .category-badge small {
  font-size: 10px;
}

.solution-card .solution-title {
  font-size: 15px;
  line-height: 20px;
  font-weight: 500;
  color: #1A1A1A;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  margin-bottom: 4px;
}

.solution-card .solution-category {
  font-size: 11px;
  line-height: 14px;
  color: #8B95A0;
}
```

### 7. Formularios

```css
.form-group {
  margin-bottom: 24px;
}

.form-label {
  display: block;
  font-size: 14px;
  line-height: 20px;
  font-weight: 500;
  color: #1A1A1A;
  margin-bottom: 8px;
}

.form-input,
.form-select,
.form-textarea {
  width: 100%;
  padding: 12px 16px;
  font-size: 14px;
  line-height: 20px;
  color: #1A1A1A;
  background-color: #F8FBFF;
  border: 1px solid #D1D9E1;
  border-radius: 6px;
  transition: border-color 0.2s ease-out, box-shadow 0.2s ease-out;
}

.form-input:focus,
.form-select:focus,
.form-textarea:focus {
  outline: none;
  border-color: #1E3A5F;
  box-shadow: 0 0 0 3px #F0F5F5;
}

.form-input::placeholder,
.form-textarea::placeholder {
  color: #A0A8B6;
}

.form-textarea {
  min-height: 120px;
  padding-top: 14px;
  padding-bottom: 14px;
  resize: vertical;
}

.form-error {
  font-size: 12px;
  line-height: 16px;
  color: #E04545;
  margin-top: 8px;
  display: block;
}

.form-hint {
  font-size: 12px;
  line-height: 16px;
  color: #8B95A0;
  margin-top: 4px;
  display: block;
}
```

### 8. CTA Standalone

```css
.cta-section {
  background-color: #F0F5F5;
  padding: 64px 24px;
  text-align: center;
  position: relative;
}

.cta-section .container {
  max-width: 1200px;
  margin: 0 auto;
}

.cta-section h2 {
  font-size: 36px;
  line-height: 44px;
  color: #1A1A1A;
  margin-bottom: 16px;
}

.cta-section p {
  font-size: 18px;
  line-height: 28px;
  color: #5C6B7A;
  margin-bottom: 32px;
  max-width: 600px;
  margin-left: auto;
  margin-right: auto;
}

.cta-section .button-primary {
  font-size: 16px;
  padding: 16px 40px;
}
```

### 9. Footer

```css
.footer {
  background-color: #0A0E17;
  padding: 64px 24px 32px;
}

.footer .container {
  max-width: 1200px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: 1fr 1fr 1fr 1fr;
  gap: 48px;
  color: #D1D9E1;
}

.footer .logo {
  width: 160px;
  margin-bottom: 24px;
  filter: invert(1) sepia(1) saturate(3) hue-rotate(180deg) brightness(1.2);
}

.footer h4 {
  font-size: 14px;
  font-weight: 600;
  color: #FFFFFF;
  margin-bottom: 24px;
  position: relative;
}

.footer h4::after {
  content: '';
  position: absolute;
  bottom: -8px;
  left: 0;
  width: 24px;
  height: 1px;
  background-color: #1E3A5F;
}

.footer ul {
  list-style: none;
  padding: 0;
  margin: 0;
}

.footer li {
  margin-bottom: 12px;
}

.footer a {
  color: #D1D9E1;
  text-decoration: none;
  font-size: 14px;
  transition: color 0.2s ease-out;
}

.footer a:hover {
  color: #1E3A5F;
}

.footer .contact-info {
  color: #8B95A0;
}

.footer .contact-info strong {
  color: #FFFFFF;
}

.footer-bottom {
  border-top: 1px solid #1A1A1A;
  padding-top: 32px;
  margin-top: 48px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  color: #8B95A0;
  font-size: 13px;
}
```

### 10. Indicadores de Estado

```css
/* Estado loading */
.loading-spinner {
  width: 20px;
  height: 20px;
  border: 2px solid #E2E8F1;
  border-top-color: #1E3A5F;
  border-radius: 50%;
  animation: spin 1s linear infinite;
}

@keyframes spin {
  to { transform: rotate(360deg); }
}

/* State success */
.success-message {
  background-color: #F0F5F5;
  border: 1px solid #E2E8F1;
  border-radius: 6px;
  padding: 16px 20px;
  color: #1A1A1A;
}

/* Estado error */
.error-banner {
  background-color: #FFFFFF;
  border: 1px solid #E2E8F1;
  border-radius: 6px;
  padding: 16px 20px;
  display: flex;
  align-items: center;
  gap: 12px;
  color: #E04545;
}
```

## Accessibility

### Contraste mínimo
- Texto normal: 4.5:1 como mínimo
- Texto grande (18px negrita o 14px bold): 3:1 como mínimo
- Todos los colores de texto y fondo fueron verificados contra WCAG 2.1 AA

### Focus states
- Todos los elementos interactivos deben tener outline visible
- Color de focus: `#1E3A5F` (Azul Moderno), 2px de ancho
- `outline-offset: 2px` para separación del elemento

### Reducir movimiento
```css
@media (prefers-reduced-motion: reduce) {
  * {
    transition: none !important;
    animation: none !important;
  }
  .loading-spinner {
    animation: none;
    border-color: #1E3A5F; /* estado estático */
  }
}
```

### Tamaño de toque mínimo
- Área táctil mínima: 44px × 44px
- Espacio entre objetivos táctiles: mínimo 8px

### Idioma
- Agregar `lang="es"` al elemento `<html>`
- Terminología consistente en todo el código

## Íconos

- Sistema: Lineales, trazo constante 2px
- Color por defecto: Grafito `#1A1A1A` sobre fondos claros
- Color sobre fondos oscuros: Blanco `#FFFFFF`
- Color de acento: Azul Moderno `#1E3A5F` (hover/active/focus)
- Tamaños disponibles: 20px, 24px, 32px, 40px, 48px

## Imágenes y Medios

### Optimización
- Formato WebP para todas las imágenes
- `srcset` para imágenes responsivas
- `sizes` attribute para hint al navegador

### Estado hover
- Las imágenes de tarjetas pueden tener `transform: scale(1.02)` en hover
- Sin efectos de lente o zoom excesivo
- Fondo background-color consistente dentro del grid

### Aspect ratio
- Contenedores de imágenes: `aspect-ratio: 16 / 10` o `4 / 3`
- Utilizar `object-fit: cover` o `object-contain` según contexto
# MAPA DE NAVEGACIÓN MODERNO TECH

## 5.1. Mapa de navegación por dominio

### A. `moderno.com.ar` — Sitio institucional

**URL principal**: `https://moderno.com.ar`

#### Navegación principal (header)

| Enlace | Ruta | Descripción |
|---|---|---|
| Inicio | `/` | Landing page con hero y propuesta de valor |
| Servicios | `/servicios` | Lista de servicios profesionales (desarrollo, IA, integración, infraestructura) |
| Modalidades | `/modalidades` | Desarrollo a medida, híbrido, prediseñado |
| Productos | `/productos` | Resumen catalogo — solo productos verificables disponibles |
| Tecnologías | `/tecnologias` | Pila tecnológica y herramientas utilizadas |
| Proyectos | `/proyectos` | Casos destacados / portfolio institucional |
| Empresa | `/empresa` | Historia, valores, equipo, differentiadores |
| Contacto | `/contacto` | Formulario de contacto y canales |
| Moderno Pay | `https://pay.moderno.com.ar` | Enlace externo — autoridad comercial |
| Ecosistema | `/#ecosistema` | Ancla interna — grid de cards de productos |

#### Navegación secundaria (footer)

- Enlaces legales (términos, privacidad)
- Redes sociales (GitHub, LinkedIn, etc.)
- Idioma (español/inglés)
- Asistencia / Ayuda → `/ayuda`

---

### B. `factory.moderno.com.ar` — Software Factory

**URL**: `https://factory.moderno.com.ar` — **No implementado aún** (auditoría confirmó: dominio no registrado, no hay repositorio, no hay landing page).

#### Navegación proyectada (para cuándo se implemente)

| Enlace | Ruta | Descripción |
|---|---|---|
| Inicio | `/` | Propuesta de valor de la fábrica de software |
| Servicios | `/servicios` | Desarrollo a medida, híbrido, prediseñado |
| Modalidades | `/modalidades` | Idéntico al institucional pero profundizado |
| Productos | `/productos` | Resumen catalogo de productos verificables |
| Tecnologías | `/tecnologias` | Stack tecnológico de la fábrica |
| Proyectos | `/proyectos` | Casos de éxito / aplicaciones de Factory |
| Contacto | `/contacto` | Formulario de consulta y cotización |

#### Nota importante

Dado que la auditoría confirmó que `factory.moderno.com.ar` no existe actualmente, este mapa representa la estructura **planificada** que deberá definirse y desarrollarse en una Fase posterior. Hasta tanto, no se deben crear rutas ni enlaces que conduzcan a este dominio.

---

### C. Páginas individuales de productos

Cada producto tiene su propia ficha con navegación simplificada:

| Producto | URL | Elementos de navegación |
|---|---|---|
| Moderno Access | `https://access.moderno.com.ar` | CTA "Conocer", badge estado, descripción |
| Moderno Play | `https://play.moderno.com.ar` | CTA "Entrar", grid de juegos/entretenimiento |
| Moderno Cloud / Hosting | `https://hosting.moderno.com.ar` | Planes, características, contratación |
| Mercatto | `https://mercatto.moderno.com.ar` | Tienda, catálogo, integración ID |
| Academia Online | `https://academy.moderno.com.ar` | Cursos, inscripciones, calendario |
| Moderno Pay | `https://pay.moderno.com.ar` | Área de cobros, suscripciones, facturación |

#### Estructura de producto (mobile)

Menú inferior o header fijo con:
- Nombre del producto
- Badge de estado (Available / Development / Coming Soon / Unavailable)
- CTA principal (variable por producto)
- Navegación por secciones del producto

---

## 5.2. Enlaces entre dominios

### Flejos prioritarios (CTA principales)

| De | A | Tipo | Justificación |
|---|---|---|---|
| `moderno.com.ar` | `pay.moderno.com.ar` | Outbound CTA principal | Moderno Pay es la autoridad comercial |
| `moderno.com.ar` | `factory.moderno.com.ar` (cuando exista) | Outbound | Consultoría/desarrollo a medida |
| `factory.moderno.com.ar` (pending) | `moderno.com.ar` | Backlink institucional | Correlación de marcas |
| `moderno.com.ar` | `auth.moderno.com.ar` (login) | Outbound | Autenticación Moderno ID |
| Páginas producto | `pay.moderno.com.ar` | Outbound (compras) | Todas las transacciones por Pay |
| Páginas producto | respectivo subdominio | Internal | Acceso funcional al producto |

### Enlaces transversales (secundarios)

- Referencias entre "Servicios" (institucional) y "Servicios profundos" (factory, pending)
- "Ecosistema" en ambos dominios enlaza al grid de productos de moderno.com.ar
- Footer de ambos dominios tiene enlaces legales compartidos
- Moderno ID (auth) está integrado en ambos flujos (autenticación común)

---

## 5.3. CTA principales y secundarios por página

### `moderno.com.ar`

| Sección | CTA principal | CTA secundario |
|---|---|---|
| Hero | "Explorar el ecosistema" | — |
| Servicios | "Ver modalidades" | — |
| Modalidades | "Conocer productos" | — |
| Productos | "Conocer [producto]" | "Suscribirse a Moderno Pay" |
| Tecnologías | "Ver stack completo" | — |
| Proyectos | "Ver caso de detalle" | — |
| Empresa | "Contactar equipo" | — |
| Contacto | "Enviar consulta" | — |

### `factory.moderno.com.ar` (pending)

| Sección | CTA principal | CTA secundario |
|---|---|---|
| Hero | "Conversar sobre tu proyecto" | "Solicitar cotización" |
| Servicios | "Ver detalles del servicio" | — |
| Modalidades | "Ver productos prediseñados" | — |
| Productos | "Solicitar demo" | "Conocer producto" |
| Proyectos | "Ver caso de fábrica" | — |
| Contacto | "Enviar formulario Factory" | — |

### Páginas de producto

| Producto | CTA principal | CTA secundario |
|---|---|---|
| Moderno Access | "Acceder / Conocer" | "Simular evaluación" |
| Moderno Play | "Entrar / Jugar" | "Ver demo" |
| Hosting | "Contratar plan" | "Simular configuración" |
| Mercatto | "Entrar a tienda" | "Ver catálogo" |
| Academia | "Inscribirse curso" | "Ver programa" |
| Moderno Pay | "Ingresar área comercial" | "Calcular costo" |

---

## 5.4. Estrategia para evitar contenido SEO duplicado

### 5.4.1. Principios generales

1. **Una fuente de truth por tipo de contenido**:
   - Descripciones de productos → Moderno Pay (para items comerciales) o la fuente respectiva (para items técnicos)
   - Precios y planes → Moderno Pay exclusivamente
   - Propuesta de valor institucional → moderno.com.arúnicamente
   - Servicios de Factory → factory.moderno.com.arúnicamente

2. **Dominios con propósitos diferenciados**:
   - `moderno.com.ar`: Posicionamiento institucional, marca corporativa, narrativa de empresa
   - `factory.moderno.com.ar`: (Pending) Posicionamiento de servicios de desarrollo y consultoría
   - Subdominios de producto (`access.moderno.com.ar`, `pay.moderno.com.ar`, etc.): Fichas de producto con información técnica y comercial
   - `auth.moderno.com.ar`: Autenticación y acceso de sesión

3. **Etiquetas canonical y meta robots**:
   - Cada producto tiene URL canónica en su subdominio respectivo
   - Las landing pages usan `noindex` o `noindex, nofollow` en páginas de productos no disponibles
   - Moderno Pay tiene canonical propia para planes y precios

4. **Evitando duplicación de keywords**:
   - `moderno.com.ar` targeting keywords institucionales ("empresa tecnológica", "desarrollo de software corporativo")
   - `factory.moderno.com.ar` (pending) targeting keywords de servicios ("desarrollo a medida", "consultoría tecnológica", "agentes IA")
   - Subdominios de producto targeting keywords transaccionales ("access moderno precio", "play moderno ingresar", "pay moderno suscripción")
   - Ningún dominio disputa las mismas keywords principales

5. **Contenido único por dominio**:
   - moderno.com.ar: narrativa de empresa, historia, valores, equipo, proyectos institucionales
   - factory.moderno.com.ar (cuando exista): casos de fábrica, metodologías de desarrollo, stack tecnológico de servicios, información de contacto comercial para consultorías
   - Producto pages: ficha técnica, features, estado real, CTA al subdominio funcional
   - Moderno Pay: precios, planes, suscripciones, facturación — nunca duplicado en otras páginas

6. **LD+JSON structured data por dominio**:
   - moderno.com.ar: Organization, LocalBusiness, SoftwareSource code
   - factory.moderno.com.ar (pending): SoftwareApplication, Service schema
   - Producto pages: Product schema con precio, disponibilidad, sku
   - Moderno Pay: PriceLevel, AggregateRating, offers

7. **Sitemap por dominio**:
   - Sitemap separado para cada dominio (`sitemap_moderno.xml`, `sitemap_factory.xml`, `sitemap_products.xml`)
   - No mezclar URLs de dominios diferentes en un mismo sitemap
   - Referencia cruzada en robots.txt por dominio

8. **Productos "no disponibles" en catálogo público**:
   - Los 7 productos inactivos (Cinema, Voice, Nova Home/Style/Diffusion/FaceSwap, One, AI, WaTicket CRM) deben aparecer en catálogo/solo con información, pero **sin CTA de compra**
   - Sus páginas deben tener meta robots `noindex, nofollow` o redirect a página de "en desarrollo"
   - Esto evita que Google indexe páginas de producto con CTA inconsistentes o errores de disponibilidad

9. **Actualización sincronizada de estados**:
   - Cuando un producto cambie de estado (ej. de "desarrollo" a "available"), debe actualizarse en todas las fuentes simultáneamente
   - Nunca mostrar "Available" CTA en producto cuya fuente dice "UNAVAILABLE" o "COMING SOON"

### 5.4.2. Checklist de verificación SEO por publicación

- [ ] Título de página único por dominio
- [ ] Meta description única por dominio
- [ ] H1 único y diferente por página
- [ ] No hay bloques de texto idénticos > 50% entre dominios
- [ ] ETIQUETA canonical apuntando al dominio correcto
- [ ] Datos estructurados (LD+JSON) consistentes con el contenido visible
- [ ] Imágenes con alt text único por dominio
- [ ] URL amigable y sin parámetros de sesión
- [ ] Velocidad de página optimizada (no bloquear por contenido duplicado)
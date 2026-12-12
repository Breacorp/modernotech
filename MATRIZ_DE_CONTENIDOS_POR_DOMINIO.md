# MATRIZ DE CONTENIDOS POR DOMINIO

## 6.1. Definición qué información corresponde a cada dominio

Esta matriz define qué contenido se publica en cada dominio, qué se comparte y qué es exclusivo, basado en las auditorías realizadas y el estado verificado de productos y dominios.

| Dominio | Tipo | Contenido | Origen de datos | Estado público | CTA permitida |
|---|---|---|---|---|---|
| `moderno.com.ar` | Institucional | Propuesta de valor corporativa | Datos fijos de empresa | ✅ Sí | "Explorar ecosistema", "Contacto" |
| `moderno.com.ar` | Ecosistema | Resumen grid de productos — 6 verificables | `packages/config/products.ts`, `ecosistema.ts` | ✅ Sí (solo available) | "Conocer [producto]" |
| `moderno.com.ar` | Servicios | Modalidades generales (a medida, híbrido, prediseñado) | Definición institucional | ✅ Sí | "Ver modalidades" |
| `moderno.com.ar` | Empresa | Historia, valores, equipo, differentiadores | Datos corporativos | ✅ Sí | "Contactar equipo" |
| `moderno.com.ar` | Proyectos | Casos destacados institucionales | Portfolio interno | ✅ Sí | "Ver caso de detalle" |
| `moderno.com.ar` | Tecnologías | Pila tecnológica institucional | Definición de stack | ✅ Sí | — |
| `factory.moderno.com.ar` | Pendiente | Estructura planeada, sin contenido vivo | Definición arquitectura (esta matriz) | ❌ No — dominio no implementado | — |
| `factory.moderno.com.ar` | (Futuro) Servicios profundos | Desarrollo a medida, híbrido, prediseñado | Por definir (Fase B) | ⚠️ Pending | "Conversar proyecto", "Solicitar cotización" |
| `factory.moderno.com.ar` | (Futuro) Productos | Resumen catalogo verificable | Mismo source que moderno.com.ar (sin duplicar) | ⚠️ Pending | "Solicitar demo" |
| `factory.moderno.com.ar` | (Futuro) IA/Agentes | Automatización, integraciones, agentes | Por definir | ⚠️ Pending | — |
| `access.moderno.com.ar` | Producto verificado | Ficha completa, features, estado | `products.ts` — status AVAILABLE | ✅ Sí | "Acceder / Conocer" |
| `play.moderno.com.ar` | Producto verificado | Ficha completa, catálogo juegos | `products.ts` — status AVAILABLE | ✅ Sí | "Entrar / Jugar" |
| `hosting.moderno.com.ar` / `host.moderno.com.ar` | Producto verificado | Planes, características, contratación | `products.ts` — status AVAILABLE | ✅ Sí | "Contratar / Configurar" |
| `mercatto.moderno.com.ar` | Producto verificado | Tienda, catálogo, integración ID | `products.ts` — status AVAILABLE | ✅ Sí | "Entrar a tienda / Conocer" |
| `academy.moderno.com.ar` | Producto verificado | Cursos, inscripciones, programa | `products.ts` — status AVAILABLE | ✅ Sí | "Inscribirse / Ver programa" |
| `pay.moderno.com.ar` | Centro comercial/facturación | Precios, planes, suscripciones, facturación | Propia autoridad comercial | ✅ Sí | "Ingresar área comercial", "Calcular costo" |
| `auth.moderno.com.ar` | Identidad | Login, registro, sesión, recuperación | Supabase central | ✅ Sí | "Iniciar sesión / Registrarse" |
| `cinema.moderno.com.ar` | En desarrollo | Información solo, sin CTA | `products.ts` — status UNAVAILABLE/desarrollo | ❌ No (con CTA) | Información solo, badge "En desarrollo" |
| `voice.moderno.com.ar` | En desarrollo | Información solo, sin CTA | `products.ts` — status UNAVAILABLE/desarrollo | ❌ No (con CTA) | Información solo, badge "En desarrollo" |
| `nova-home.moderno.com.ar` | Coming Soon | Información solo, sin CTA | `products.ts` — status COMING SOON | ❌ No (con CTA) | Información solo, badge "Coming Soon" |
| `style.moderno.com.ar` | Private Beta | Información solo, sin CTA | `products.ts` — status PRIVATE BETA | ❌ No (con CTA) | Información solo, badge "Private Beta" |
| `one.moderno.com.ar` | UNAVAILABLE | Información solo, sin CTA | `products.ts` — status UNAVAILABLE | ❌ No | Información solo, badge "No disponible" |
| `ai.moderno.com.ar` | UNAVAILABLE | Información solo, sin CTA | `products.ts` — status UNAVAILABLE | ❌ No | Información solo, badge "No disponible" |
| `ticket.moderno.com.ar` / `mercatto.moderno.com.ar` | Mixto | Verificar consistencia entre sources | 3 sources con estados diferentes | ⚠️ Verificar | Solo si status = available en todas fuentes |

---

## 6.2. Qué contenidos deben COMPARTIDSE (shared)

| Contenido | Origen | Destinos | Justificación |
|---|---|---|---|
| **Paleta visual** (colors, typography, design tokens) | `packages/config/design-tokens.css` | todos los dominios | Consistencia de marca en todo el ecosistema |
| **Componentes UI** (Button, Card, ProductCard, PricingCard) | `@moderno/ui` package | todos los dominios | Reutilización de componentes validados |
| **Integración Moderno ID** (auth flow) | `apps/auth` | moderno.com.ar, factory (pending), pay, producto pages | Autenticación común en todo el ecosistema |
| **Schema.org LD+JSON structured data** | Landing actual | moderno.com.ar (institutional schema) | Metadatos consistentes para SEO |
| **Enlaces legales** (términos, privacidad, cookies) | Definidos centralmente | todos los dominios | Cumplimiento normativo |
| **Redes sociales y contactos generales** | Definidos en footer | todos los dominios | Conectividad externa |
| **Paleta de colores y tokens** | `design-tokens.css` | todos los dominios | Identidad visual unificada |

**Notas de contenido compartido:**
- Los tokens de diseño se definen una vez y se importan en cada dominio
- Los componentes UI se instalan como dependencia `npm` en cada proyecto
- Moderno ID es el proveedor de auth único para todo el ecosistema (moderno.com.ar, pay, producto pages)
- Datos estructurados deben ser consistentes pero adaptados al tipo de página

---

## 6.3. Qué contenidos deben ser EXCLUSIVOS de cada página

| Dominio | Contenido exclusivo | Por qué es exclusivo |
|---|---|---|
| `moderno.com.ar` | Propuesta de valor corporativa institucional | Narrativa de empresa, historia, misión, valores — propios de la compañía, no de la fábrica |
| `moderno.com.ar` | Sección "Empresa" (history, team, differentiadores) | Información corporativa que no corresponde a servicios de fábrica |
| `moderno.com.ar` | Proyectos institucionales | Casos de éxito/narrativa de empresa, no casos de fábrica/desarrollo |
| `factory.moderno.com.ar` (pending) | Metodologías de desarrollo a medida/híbrido/prediseñado | Profundización técnica que no debe aparecer en institucional |
| `factory.moderno.com.ar` (pending) | Servicios de consultoría y asesoramiento tecnológico | Oferta de servicios distinta a productos SaaS del institucional |
| `factory.moderno.com.ar` (pending) | Casos de fábrica / applications | Proyectos desarrollados bajo modelo de fábrica, no narrativa corporativa |
| `factory.moderno.com.ar` (pending) | Estructura de precios/cotizaciones propias | Si difiere de Moderno Pay, debe tener estructura propia |
| `access.moderno.com.ar` | Ficha técnica completa del producto Access | Descripción detallada, features, caso de uso específico de acceso |
| `play.moderno.com.ar` | Ecosistema de entretenimiento interactivo | Contenido lúdico, grid de juegos, experiencia de usuario lúdica |
| `hosting.moderno.com.ar` | Planes de infraestructura y hosting | Detalles técnicos de servidores, reseller, disponibilidad |
| `mercatto.moderno.com.ar` | Solución e-commerce integración MercadoLibre | Catálogo, pedidos, checkout con Moderno ID — flujo de venta específico |
| `academy.moderno.com.ar` | Catálogo de cursos y capacitación | Calendario de inscripciones, programas de estudio, cuerpo docente |
| `pay.moderno.com.ar` | Precios y planes de suscripción | Tabla de precios completa, funcionalidades de cobro, facturación — **nunca duplicado en otras landing** |
| `auth.moderno.com.ar` | Portal de autenticación y sesión | Login, registro, recuperación de contraseña, gestión de sesión — isolated flow |

---

## 6.4. Matriz de asignación de contenido por dominio (resumen ejecutivo)

| Categoría | `moderno.com.ar` | `factory.moderno.com.ar` | Producto pages | `pay.moderno.com.ar` | `auth.moderno.com.ar` |
|---|---|---|---|---|---|
| **Propuesta de valor** | ✅ Institucional | ⚠️ Pending (suya) | — | — | — |
| **Ecosistema/Productos** | ✅ Resumen (6 items) | ⚠️ Resumen ligero | ✅ Fichas completas (6 disponibles) | — | — |
| **Modalidades de desarrollo** | ✅ (general: a medida, híbrido, prediseñado) | ✅ (profunda: misma + más) | — | — | — |
| **Servicios profesionales** | ✅ (lista general) | ✅ (profunda: desarrollo, IA, auto, integración, consultoría) | — | — | — |
| **Tecnologías** | ✅ (pila institucional) | ✅ (stack de fábrica, puede diferir) | — | — | — |
| **Proyectos** | ✅ (destacados institucionales) | ✅ (casos de fábrica, pending) | — | — | — |
| **Empresa/Institucional** | ✅ (history, team, values) | ❌ No corresponde | — | — | — |
| **Precios/Planes** | ✅ (resumen orientativo) | ⚠️ (pending si diferir) | — | ✅ (tabla completa, autoridad única) | — |
| **Contacto** | ✅ (formulario general) | ⚠️ (formulario pending) | ✅ (por producto) | ✅ (área de clientes) | ✅ (login/sesión) |
| **Autenticación** | ❌ (redirige a ID) | ❌ (redirige a ID) | ❌ (redirige a ID) | ❌ (área protegida) | ✅ (propia) |

---

## 6.5. Estado de productos por dominio de publicación

### 6.5.1. Productos PUBLICABLES con CTA activa (6 productos verificables)

| Producto | Subdominio | Landing | CTA | Estado fuente |
|---|---|---|---|---|
| Moderno Access | `access.moderno.com.ar` | ✅ moderno.com.ar grid + ficha propia | ✅ "Conocer / Acceder" | AVAILABLE (products.ts + ecosistema.ts) |
| Moderno Play | `play.moderno.com.ar` | ✅ moderno.com.ar grid + ficha propia | ✅ "Entrar / Jugar" | AVAILABLE (products.ts + ecosistema.ts) |
| Hosting Premium | `hosting.moderno.com.ar` / `host.moderno.com.ar` | ✅ moderno.com.ar grid + ficha propia | ✅ "Contratar / Configurar" | AVAILABLE (products.ts) |
| Mercatto | `mercatto.moderno.com.ar` | ✅ moderno.com.ar grid + ficha propia | ✅ "Entrar a tienda / Conocer" | AVAILABLE (products.ts + ecosistema.ts) |
| Academia Online | `academy.moderno.com.ar` | ✅ moderno.com.ar grid + ficha propia | ✅ "Inscribirse / Ver programa" | AVAILABLE (products.ts + ecosistema.ts) |
| Moderno Pay | `pay.moderno.com.ar` | ✅ Enlace desde moderno.com.ar navbar | ✅ "Ingresar área comercial / Cobrar" | AVAILABLE (propia autoridad) |

### 6.5.2. Productos CON información, SIN CTA de compra (9 productos en desarrollo/beta/unavailable)

| Producto | Subdominio | Landing | CTA | Estado fuente | Acciones |
|---|---|---|---|---|---|
| Cinema Studio AI | `cinema.moderno.com.ar` | ✅ Pueden aparecer en grid con badge | ❌ No CTA de compra | `isActiveByDefault: false` + UNAVAILABLE | Badge "En desarrollo" |
| Voice AI | `voice.moderno.com.ar` | ✅ Pueden aparecer en grid con badge | ❌ No CTA de compra | `isActiveByDefault: false` + UNAVAILABLE | Badge "En desarrollo" |
| Nova Home | `home.moderno.com.ar` | ✅ Pueden aparecer en grid con badge | ❌ No CTA de compra | `status: COMING SOON` | Badge "Coming Soon" |
| Moderno Style & Tech | `style.moderno.com.ar` | ✅ Pueden aparecer en grid con badge | ❌ No CTA de compra | `status: PRIVATE BETA` | Badge "Private Beta" |
| Moderno Diffusion | `diffusion.moderno.com.ar` | ✅ Pueden aparecer en grid con badge | ❌ No CTA de compra | `status: COMING SOON` | Badge "Coming Soon" |
| Moderno FaceSwap AI | `faceswap.moderno.com.ar` | ✅ Pueden aparecer en grid con badge | ❌ No CTA de compra | `status: COMING SOON` | Badge "Coming Soon" |
| Moderno One | `one.moderno.com.ar` | ✅ Pueden aparecer en grid solo con info | ❌ No CTA de compra | `status: UNAVAILABLE` | Badge "No disponible" |
| Moderno AI | `ai.moderno.com.ar` | ✅ Pueden aparecer en grid solo con info | ❌ No CTA de compra | `status: UNAVAILABLE` | Badge "No disponible" |
| WaTicket CRM | `ticket.moderno.com.ar` | ✅ Pueden aparecer en grid solo con info | ❌ No CTA de compra | `status: UNAVAILABLE` / mixto sources | Badge "Verificar estado" |

### 6.5.3. Consideraciones de muestra en moderno.com.ar grid

- **Mostrar solo los 6 productos disponibles** en el grid principal de moderno.com.ar
- **Para los 9 productos en desarrollo/beta/unavailable**: Mostrar en grid con:
  - Badge de estado (En desarrollo / Coming Soon / No disponible)
  - Descripción informativa sin CTA de "Comprar" o "Suscribirse"
  - Título visible pero enlace desactivado o con tooltip informativo
- **Nunca** mostrar botón "Conocer" o "Entrar" en productos con estado no available

---
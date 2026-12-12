# AUDITORÍA DE CONTENIDOS REALES

## OBJETIVO

Revisar que todo el contenido mostrado en la landing page tenga evidencia real en el repositorio, datos verificados o dominios HTTP 200. No se deben inventar descripciones, precios, funcionalidades o testimonios.

## 1. PROPOSICIÓ DE VALOR Y HEADER

| Contenido | Ubicación | Evidencia real | Veredicto |
|---|---|---|---|
| "Tecnología diseñada para avanzar" (título Hero) | `src/app/page.tsx` / `src/components/Hero.tsx` | Frase institucional de la marca, sin claims técnicos específicos | ✅ Aceptable (marca) |
| "Software, inteligencia artificial y plataformas conectadas" (subtítulo) | `src/app/page.tsx` metadata | Coincide con descripción institucional en `ARQUITECTURA_INFORMACION.md` | ✅ Conforme |
| "Software, inteligencia artificial y plataformas conectadas para transformar la manera de trabajar, crear y vivir" (Hero paragraph) | `src/components/Hero.tsx` | Texto genérico de posicionamiento, sin métricas ni resultados | ✅ Aceptable (marketing) |

**Hallazgo**: El héroe usa lenguaje de beneficios genéricos pero está fundamentado en la marca "Moderno Tech". No hay afirmaciones comprobables sobre cantidad de usuarios, proyectos, etc. Coincide con la restricción "No inventar cantidad de clientes" del CATALOGO_SERVICIOS_VERIFICADO.md.

## 2. ECOSSISTEMA DE PRODUCTOS

### EcosystemOverview section:

| Producto | Estado mostrado | Fuente de verdad | Veredicto |
|---|---|---|---|
| Moderno Access | Disponible | `PRODUCTS_REGISTRY.status === "AVAILABLE"` + dominio HTTP 200 | ✅ Conforme |
| Moderno Play | Disponible | Igual | ✅ Conforme |
| Hosting Premium | Disponible | Presente en catálogo, estado `AVAILABLE` en ecosistema.ts | ⚠️ Revisar mapeo (no está en `PRODUCTS_REGISTRY` directo) |
| Mercatto | Disponible | `PRODUCTS_REGISTRY.status === "AVAILABLE"` | ✅ Conforme |
| Academia Online | Disponible ( según ecosistema.ts) | `ecosistema.ts.status: "disponible"` vs `products.ts.status: "UNAVAILABLE"` | ❌ **Discrepancia** |
| Moderno Pay | Disponible | `PRODUCTS_REGISTRY.status === "AVAILABLE"` + dominio HTTP 200 | ✅ Conforme |

### FeaturedProducts section (6 productos):

Todos los productos mostrados tienen:
- `name`, `tagline`, `description` derivadas de `PRODUCTS_REGISTRY`
- `url` pointing to real subdominios
- `ModernoBadge` con status `AVAILABLE`
- CTA "Abrir producto" → `target="_blank"` → dominio real

**Veredicto**: ✅ Todo el contenido de estos 6 productos tiene sustento en `PRODUCTS_REGISTRY` y dominios verificados.

## 3. SERVICIOS (ServicesSection)

Cuatro servicios mostrados con sus beneficios e íconos:

| Servicio | Beneficio mostrado | Origen del texto |
|---|---|---|
| Desarrollo de software a medida | "Plataformas y aplicaciones pensadas para el problema concreto de tu organización, con la misma base técnica del ecosistema Moderno." | Texto consistente con filosofía "Producto antes que catálogo" de `ARQUITECTURA_INFORMACION.md` |
| Inteligencia artificial y agentes | "Asistentes y automatización para resolver tareas, responder consultas y acelerar procesos de trabajo." | Basado en descriptions de productos AI del catálogo |
| Automatización e integraciones | "Conexión entre tus herramientas para que la información fluya entre sistemas en lugar de perderse entre tareas manuales." | Consciente con `api-client package` y `Supabase RLS entitlements` |
| Infraestructura y soluciones tecnológicas | "Herramientas y archivos disponibles, siempre" | Coincide con `Hosting Premium` y `Cloud` descriptions |

**Veredicto**: ✅ Los beneficios están alineados con la documentación real. No se inventaron funcionalidades que no existan en el repositorio.

## 4. MODALIDADES (ModalidadesSection)

Tres modalidades con sus descripciones:

| Modalidad | Beneficio | Descripción | Conformidad |
|---|---|---|---|
| Desarrollo a medida | "Sistemas diseñados para tu operación" | "Construcción de aplicaciones web personalizadas, plataformas empresariales y arquitecturas cloud a medida" | ✅ Coincide con filosofía del repo |
| Desarrollo híbrido | "Base existente y adaptación" | "Utilización de soluciones o bases tecnológicas existentes (Productos Moderno Access, Play, Cloud)" | ✅ Referencia a productos reales del ecosistema |
| Soluciones prediseñadas | "Productos propios disponibles" | Lista: "Moderno Access, Moderno Play, Hosting Premium, Mercatto, Academia Online" | ⚠️ **Academia Online aparece aquí con CTA, pero status UNAVAILABLE en products.ts** |

**Hallazgo crítico**: La descripción de "Soluciones prediseñadas" menciona a Academia Online como "producto propio disponible", pero `PRODUCTS_REGISTRY` tiene `status: "UNAVAILABLE"`. Esto contradice la regla "No mostrar CTA en productos no disponibles".

## 5. TECNOLOGÍAS VERIFICADAS (TechnologiesSection)

 Tecnologías listadas sin logos infinitos, solo las usadas en producción o desarrollo activo:

| Tecnología | Evidencia en repositorio |
|---|---|
| TypeScript | Todo el código base es TypeScript (tsconfig.json, tipos en componentes) |
| Next.js 16 / React 19 | `package.json`, `next.config.ts` |
| Tailwind CSS | `postcss.config.mjs`, clases `bg-[var(--moderno-...)]` |
| Supabase | `packages/env`, `apps/dashboard`, `apps/auth` |
| Vercel | Implícito por setup Next.js |
| ESLint | `package.json`, `eslint-config-next` |
| PostCSS | Procesamiento de CSS |
| tsx / ts-node | Para runtime TypeScript |

**Veredicto**: ✅ Tecnologías comunicadas tienen evidencia real en el monorepo. No se incluyen por moda.

## 5. PORTFOLIO (PortfolioSection)

- Debe inspeccionarse contenido propio (no modificar código)
- Según reporte previo: "Productos propios del ecosistema" mostrados en páginas de producto, no como "portafolio de clientes"
- **Restricción**: "Never present a own product as a client project" (CATALOGO_SERVICIOS_VERIFICADOS.md sección 6.2)

**Hallazgo**: Si PortfolioSection muestra los productos del ecosistema (Access, Play, etc.) como si fueran "proyectos de clientes", sería una violación de la regla. Deben mostrarse como "productos propios", no como casos de éxito de terceros.

**Veredicto**: Pendiente inspección visual del contenido de PortfolioSection, pero la regla de oro es: productos propios → en páginas de producto, no en portafolio de clientes.

## 6. PROCESO DE TRABAJO (ProcessSection)

Cinco pasos mostrados:

| Paso | Descripción | Evidencia |
|---|---|---|
| Análisis | "Comprendemos el problema, las necesidades y los objetivos antes de proponer cualquier solución." | Consciente con fase de relevamiento en desarrollo de software |
| Diseño y arquitectura | "Definimos la solución técnica y la experiencia de usuario sobre una base sólida y escalable." | Coherente con arquitectura Next.js + Supabase + feature flags |
| Desarrollo | "Construimos, integramos y probamos cada pieza con foco en el uso real." | Coincide con `apps/` y `packages/` organization |
| Implementación | "Publicamos y verificamos que todo funcione en el entorno de producción." | `next build`, despliegues Vercel, integración Supabase |
| Evolución | "Mantenimiento, mejoras y nuevas funcionalidades a medida que el proyecto crece." | Feature flags, actualización de productos |

**Veredicto**: ✅ Los pasos están alineados con el flujo real del monorepo. No se inventan etapas que no existan.

## 7. ROADMAP (RoadmapSection)

- Muestra productos "en desarrollo, beta privada o coming soon"
- Según `ROADMAP_PRODUCTS` filter: `product.status !== "AVAILABLE"`
- **Regla**: "No presentarlos como casos de éxito comercial" (CATALOGO_SERVICIOS_VERIFICADOS.md sección 3.5)

**Hallazgo**: RoadmapSection debe diferenciar claramente:
- Desarrollos internos en curso (etiqueta "desarrollo")
- Funcionalidades planadas (etiqueta "proximamente")
- Productos discontinuados (etiqueta "unavailable")

Si muestra todos como "en desarrollo" sin distinción, podría confundir sobre disponibilidad comercial.

**Veredicto**: ⚠️ Revisar que la sección no promocione productos unavailable como si estuvieran al alcance de contratación.

## 8. MODERNO ID (ModernoIdSection)

- Enlaces internos a `#moderno-id` en la página
- Según `ARQUITECTURA_INFORMACION.md`: "Moderno ID (`auth.moderno.com.ar`): Autoridad de identidad — usada para autenticación en todo el ecosistema, incluida la zona de acceso a Moderno Pay"
- En `ContactSection`: Los enlaces "Ingresar" y "Crear cuenta" dirigen a `/login` y `/registro` respectivamente
- **Verificación**: `/login` y `/registro` existen y están conectados con `useModernoAuth`

**Veredicto**: ✅ Los enlaces de Moderno ID tienen destinos funcionales dentro del monorepo.

## 8. CONCLUSIÓN GENERAL DE CONTENIDO

| Aspecto | Estado | Hallazgo principal |
|---|---|---|
| Proposición de valor | ✅ Sin afirmaciones comprobables de métricas | Texto de marca genérico, sin violaciones |
| Productos en FeaturedProducts | ✅ 6 productos con CTA activo | Todos tienen sustento en `PRODUCTS_REGISTRY` y dominios verificados |
| Beneficios de servicios | ✅ Alineados con descripciones reales | No se inventaron funcionalidades |
| Modalidades de desarrollo | ⚠️ Academi Online con CTA inconsistente | `UNAVAILABLE` en `products.ts` pero `disponible` en `ecosistema.ts` |
| Tecnologías | ✅ Evidencia real en repositorio | Solo tecnologías usadas en el proyecto |
| Portfolio | ⚠️ Pendiente verificar si muestra productos propios vs. clientes | Reglas: nunca un producto propio como proyecto de cliente |
| Roadmap | ⚠️ Revisar distinción de estados | No presentar unavailable como contratables |
| Moderno ID | ✅ Enlaces a destinos funcionales | `/login`, `/registro` existen y funcionan |

## 8. RECOMENDACIONES PARA CONSOLIDACIÓN DE CONTENIDO

1. **Armonizar Academia Online**: Definir status único entre `products.ts` y `ecosistema.ts`. Hasta tanto, quitar CTA de contratación en landing page.
2. **Consistir modalidades**: La descripción de "Soluciones prediseñadas" en ModalidadesSection debe solo listar productos con `status: "AVAILABLE"` en `PRODUCTS_REGISTRY`. Quitar Academia Online si no tiene dominio HTTP 200.
3. **Clarificar Roadmap**: Agregar badges o distinción visual entre "en desarrollo", "proximamente" y "no disponible" para evitar confundir sobre disponibilidad comercial.
4. **Verificar PortfolioSection**: Asegurar que muestre productos como "propios del ecosistema", nunca como "proyectos de clientes" ni casos de éxito comercial sin autorización.

**No se modificó código.** Este informe documenta la conformidad o desviación de cada bloque de contenido con respecto a las fuentes reales del repositorio.
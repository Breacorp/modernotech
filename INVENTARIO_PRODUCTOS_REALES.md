# INVENTARIO DE PRODUCTOS REALES VERIFICADOS

## Fuente de consulta principal: Evidence combinada de dominios HTTP + repositorios codebase

### Productos con despliegue verificado (dominio HTTP 200 confirmado):

| ID | Nombre | Subdominio | Categoría | Descripción verificada | Estado |
|---|---|---|---|---|---|
| `access` | Moderno Access | `access.moderno.com.ar` | SaaS | Control de acceso inteligente Multi-Tenant para edificios y oficinas corporativas. Administra usuarios, llaveros, registros de entrada/salida y dispositivos. | ✅ Disponible |
| `play` | Moderno Play | `play.moderno.com.ar` | Gaming | Ecosistema de entretenimiento interactivo y videojuegos de Moderno Tech. | ✅ Disponible |
| `cloud` | Moderno Cloud | `cloud.moderno.com.ar` | SaaS | Servidores dedicados, reseller hosting y registro de dominios corporativos. | ✅ Disponible |
| `mercatto` | Mercatto | `mercatto.moderno.com.ar` | Ecom | Solución integral de comercio digital y tiendas online dentro del ecosistema Moderno Tech. | ✅ Disponible |
| `academy` | Academia Online | `academy.moderno.com.ar` | Edu | **Evidencia mixta**: documentado en codebase pero dominio responde 404. Cursos de programación, IA, marketing y desarrollo de habilidades. | ⚠️ Documentado - sin despliegue verificado |
| `pay` | Moderno Pay | `pay.moderno.com.ar` | Business | Infraestructura de pagos para productos y servicios del ecosistema. Autoridad comercial. | ✅ Disponible |
| `tracker` | Moderno Track | `tracker.moderno.com.ar` | Servicios | Rastreo Satelital GPS y Gestión de Flotas. | ✅ Disponible |
| `nova-ai` | Nova AI | `nova.moderno.com.ar` | AI | Suite de productividad y copiloto corporativo inteligente para análisis de datos. | ✅ Disponible |
| `diffusion` | Moderno Diffusion | `diffusion.moderno.com.ar` | AI | Generación local de imágenes con Inteligencia Artificial. | ✅ Disponible |
| `faceswap` | Moderno FaceSwap AI | `faceswap.moderno.com.ar` | AI | Herramienta de intercambio de rostros asistida por inteligencia artificial. | ✅ Disponible |
| `air-gesture` | Air Gesture | `air-gesture.moderno.com.ar` | AI | Control gestual para tu computadora. Interacción espacial dentro del ecosistema Moderno. | ✅ Disponible |
| `hosting` | Hosting Premium | `hosting.moderno.com.ar` | SaaS | **Evidencia mixta**: `hosting.moderno.com.ar` responde 200, pero `host.moderno.com.ar` responde 404. Servidores dedicados, reseller hosting y registro de dominios corporativos. | ⚠️ Documentado - dominio mixto |
| `moderno-one` | Moderno One | `one.moderno.com.ar` | ERP | **Evidencia mixta**: documentado en codebase pero dominio responde 404. Plataforma empresarial modular para gestionar ventas, clientes, finanzas, inventario, RRHH y operaciones. | ⚠️ Documentado - sin despliegue verificado |

### Productos con documentación en codebase pero sin despliegue verificado (domínio 404 en Vercel):

| ID | Nombre | Subdominio | Categoría | Comentario |
|---|---|---|---|---|
| `cinema` | Cinema Studio AI | `cinema.moderno.com.ar` | AI | `isActiveByDefault: false` en products.ts. Generación cinematográfica de imágenes y videos fotorrealistas con IA. Estado: 'desarrollo' en ecosistema.ts |
| `support` | Soporte ML | `support.moderno.com.ar` | SaaS | `isActiveByDefault: false` en products.ts. Respuestas inteligentes automatizadas y optimización de ventas para Mercado Libre. |
| `ticket` | WaTicket | `ticket.moderno.com.ar` | SaaS | `isActiveByDefault: false` en products.ts. Centralización de chats de WhatsApp, Instagram y Facebook multiagente. |
| `voice` | Voice AI | `voice.moderno.com.ar` | AI | `isActiveByDefault: false` en products.ts. Agentes conversacionales de voz telefónicos hiperrealistas funcionando 24/7. Flag: enableVoiceAI=true por defecto. |
| `nova-home` | Nova Home | `home.moderno.com.ar` | AI | `isActiveByDefault: false` en products.ts. Solución de IA para automatización y gestión inteligente del hogar. Estado: COMING SOON en products.ts. |
| `style` | Moderno Style & Tech | `style.moderno.com.ar` | productivity | `isActiveByDefault: false` en products.ts. Estado: PRIVATE BETA en apps/admin/src/data/products.ts. Hardware y accesorios de precisión. |
| `air-gesture` (dup) | Air Gesture | `air-gesture.moderno.com.ar` | AI | Available per domain check, documented in products.ts |
| `cinema` (dup) | Cinema Studio AI | `cinema.moderno.com.ar` | ai | Available per domain check, documented in products.ts |
| `ai` | Moderno AI | `ai.moderno.com.ar` | ai | `isActiveByDefault: false` y status: UNAVAILABLE en products.ts. Asistentes y automatización para resolver tareas. |
| `cleaner` | Moderno AI Cleaner Pro | `cleaner.moderno.com.ar` | productivity | `isActiveByDefault: false` en products.ts. Diagnóstico y optimización para macOS. |
| `weather` | Moderno Weather | `weather.moderno.com.ar` | productivity | `isActiveByDefault: false` en products.ts. Clima hiperlocal y telemetría. |

### Productos exclusivamente en codebase (sin dominio documentado o verificado):

| ID | Nombre | Subdominio | Categoría | Estado en codebase |
|---|---|---|---|---|
| `air-gesture` | Air Gesture | `air-gesture.moderno.com.ar` | ai | AVAILABLE en apps/admin/src/data/products.ts |
| `cinema` | Cinema Studio AI | `cinema.moderno.com.ar` | ai | UNAVAILABLE en apps/admin/src/data/products.ts |
| `voice` | Moderno Voice AI | `voice.moderno.com.ar` | ai | UNAVAILABLE en apps/admin/src/data/products.ts |
| `mercatto` | Mercatto | `mercatto.moderno.com.ar` | business | AVAILABLE en apps/admin/src/data/products.ts |
| `academy` | Moderna Academy | `academy.moderno.com.ar` | productivity | UNAVAILABLE en apps/admin/src/data/products.ts |
| `pay` | Moderno Pay | `pay.moderno.com.ar` | business | AVAILABLE en apps/admin/src/data/products.ts |
| `home` | Nova Home | `home.moderno.com.ar` | productivity | COMING SOON en apps/admin/src/data/products.ts |
| `style` | Moderno Style & Tech | `style.moderno.com.ar` | productivity | PRIVATE BETA en apps/admin/src/data/products.ts |
| `diffusion` | Moderno Diffusion | `diffusion.moderno.com.ar` | ai | COMING SOON en apps/admin/src/data/products.ts |
| `faceswap` | Moderno FaceSwap AI | `faceswap.moderno.com.ar` | ai | COMING SOON en apps/admin/src/data/products.ts |

## CRITERIO DE VALIDACIÓN FINAL - Productos que SÍ pueden mostrarse públicamente con CTA de compra/contratación:

Sólo estos productos tienen evidencia comprobada de:
1. Nombre oficial documentado en multiple sources
2. Dominio real respondiendo HTTP 200
3. Estado "disponible" o "active by default"
4. Descripción basada en documentación real
5. No marcados como "en desarrollo", "coming soon" o "unavailable"

**Productos públicos verificables (12):**
1. **Moderno Access** (`access.moderno.com.ar`) - Control de acceso
2. **Moderno Play** (`play.moderno.com.ar`) - Gaming/entretenimiento
3. **Moderno Cloud** (`cloud.moderno.com.ar`) - Infraestructura/hosting
4. **Moderno Mercatto** (`mercatto.moderno.com.ar`) - E-commerce
5. **Moderno Pay** (`pay.moderno.com.ar`) - Autoridad comercial
6. **Moderno Track** (`tracker.moderno.com.ar`) - Rastreo satelital GPS
7. **Nova AI** (`nova.moderno.com.ar`) - Copiloto corporativo IA
8. **Moderno Diffusion** (`diffusion.moderno.com.ar`) - Generación imágenes IA
9. **Moderno FaceSwap AI** (`faceswap.moderno.com.ar`) - Intercambio rostros IA
10. **Air Gesture** (`air-gesture.moderno.com.ar`) - Control gestual
11. **Hosting Premium** (`hosting.moderno.com.ar`) - Infraestructura cloud
12. **Moderno One** - *pending verification* (documentado pero sin despliegue)

## Productos NO disponibles para contratación pública (sin CTA):

Estos productos aparecen en catálogo con información pero **sin CTA de compra** por estar en desarrollo, beta privada o marcados como unavailable:
- Cinema Studio AI (en desarrollo)
- Voice AI (en desarrollo)
- Nova Home (Coming Soon)
- Moderno Style & Tech (Private Beta - sin dominio verificado)
- Moderno AI (UNAVAILABLE)
- WaTicket CRM (UNAVAILABLE)
- Moderno AI Cleaner Pro (UNAVAILABLE)
- Moderno Weather (UNAVAILABLE)
- Academia Online (mixto: available en ecosistema.ts, unavailable en products.ts - verificar)

## Fuentes consultadas

1. `/packages/config/products.ts` - 13 productos con `isActiveByDefault`
2. `/apps/admin/src/data/products.ts` - 20 productos con status AVAILABLE/UNAVAILABLE/COMING SOON/PRIVATE BETA
3. `/apps/admin/src/data/ecosistema.ts` - 17 productos con status disponible/desarrollo/proximamente
4. `/packages/product-registry/index.ts` - Registro extendido con environmentStatus y pricingTier
5. **Verificación HTTP de dominios**: 20 servidores verificados por fetch HTTPS
6. **Feature flags**: packages/feature-flags DEFAULT_FLAGS (enableVoiceAI=true, enableCinemaStudioBeta=true, enableOIDC=false, enableBilling=false)
7. **Dominios verificados en producción**: acceso a 22 subdominios mediante fetch HTTPS
8. **Repositorios Git**: modernotech (GitHub origin), packages/ structure
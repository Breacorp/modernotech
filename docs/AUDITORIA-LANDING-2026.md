# Auditoría y evolución de la landing — Moderno Tech

Fecha: 2026-12-12 · Referencia comercial: estructura narrativa de ProStart Software
(presentación → prueba → servicios → método → contacto), con identidad propia de
Moderno: grafito/negro, azul Moderno, tipografía Outfit, espacio y microinteracciones
existentes (`@moderno/motion`). No se copió el diseño de la referencia.

## 1. Auditoría del estado anterior (Etapa 1)

Verificado en el repositorio (`src/`, landing raíz que sirve `moderno.com.ar`):

| Área | Estado anterior |
| --- | --- |
| Hero | Solo copy genérico + visual 3D; un único CTA |
| Ecosistema | 5 áreas listadas sin enlace al catálogo |
| Productos | Catálogo completo con búsqueda/filtros/URL funcional; los 9 disponibles con el mismo peso visual |
| Qué hacemos / servicios | No existía como sección (solo el modelo de negocio) |
| Proyectos / casos | Roadmap separado (correcto: no se confunde con disponibles) |
| Proceso | No existía |
| Moderno ID | Solo mencionado en el CTA final; SSO real vía Supabase + cookie `mp_token` |
| Contacto | Inexistente en la home; solo `mailto:contacto@moderno.com.ar` en `/ayuda` y `/pricing` |
| Navbar | Siempre sólida; 3 enlaces; menú móvil accesible (focus trap, Escape) |
| Animación | Sistema propio completo (`@moderno/motion`, respeta `prefers-reduced-motion`) |
| Datos | Fuente única `src/data/products.ts` (18 productos, 9 `AVAILABLE`) |

Observación: `src/data/ecosistema.ts` y el orbe (`EcosystemOrbit`) contienen
nombres que no están en el registro principal (p. ej. "Moderno Tracker",
"Mercato"). No se tocó esa nomenclatura en esta etapa; queda como deuda de datos.

## 2. Implementado (Etapas 2–4)

Estructura final de `src/app/page.tsx`, en este orden:

1. **Hero institucional** — "Tecnología diseñada para avanzar." + doble CTA
   (Explorar productos → `#destacados`, Conocer Moderno → `#compania`) +
   fila de confianza sin estadísticas.
2. **El ecosistema** — las 5 áreas ahora son enlaces que filtran el catálogo
   sin recargar (`AreaLink` + evento `moderno:open-area` en `ProductCatalog`),
   con conteo real de productos disponibles por área.
3. **Productos destacados** (`#destacados`) — Access (ancho completo), Cloud,
   Play, Air Gesture, Pay y Mercatto, solo si `status === "AVAILABLE"` en el
   registro. Beneficios derivados de la descripción verificada de cada
   producto. Panel visual abstracto con ícono: **no son capturas** (no hay
   material público en `public/`, solo logos) y no se simulan interfaces.
4. **Catálogo completo** — sin cambios de comportamiento (búsqueda, filtros,
   `?area=`/`?q=`, estados vacíos).
5. **Qué hacemos** (`#soluciones`) — desarrollo a medida, IA y agentes,
   automatización e integraciones, infraestructura; cada tarjeta lleva a
   `#contacto` con el tipo de proyecto preseleccionado (`?tipo=`).
6. **Modelo de negocio** (existente, reubicado): directo / revendedor / white label.
7. **Compañía** (existente, sección clara `#compania`).
8. **Cómo trabajamos** (`#proceso`) — Análisis → Diseño → Desarrollo →
   Implementación → Evolución.
9. **Lo que viene** (roadmap existente, separado de los disponibles).
10. **Moderno ID** (`#moderno-id`) — identidad única con permisos/planes por
    producto (según entitlements reales del proveedor de auth), diagrama de
    conexión con los productos disponibles y CTA según sesión (crear/ingresar
    o ir a Mi cuenta).
11. **Contacto** (`#contacto`) — formulario comercial (nombre, empresa, email,
    WhatsApp, tipo de proyecto, mensaje) con validación accesible por campo.
    **Decisión honesta de envío:** no hay backend de correo en el hub, así que
    el botón compone un `mailto:` real a `contacto@moderno.com.ar` (dirección
    ya pública en el sitio) y el mensaje de éxito dice exactamente eso. No se
    finge un envío al servidor.

Navbar: transparente sobre el hero → sólida/compacta al scroll; enlaces
Ecosistema, Productos, Soluciones, Compañía, Contacto (menú móvil incluido).
Metadata (`<title>`/OpenGraph) alineada al nuevo mensaje. `FinalCTA` fue
reemplazado por las secciones Moderno ID + Contacto.

## 3. Verificación realizada

- `npm run build` ✅ (Next 16.4.3, 15 rutas generadas).
- Lint: 86 problemas preexistentes en el repo (baseline sin cambios de esta
  etapa); los archivos nuevos no agregan errores.
- QA en navegador sobre build local: 10/10 secciones presentes, 0 errores de
  consola, sin overflow horizontal.
- Filtro por área desde el ecosistema: aplicable y reflejado en la URL
  (`?area=security` → "1 producto en Seguridad").
- Formulario: preselección `?tipo=ia` funciona; validación muestra errores
  por campo con `aria-invalid`/`role=alert`.
- Menú móvil: abre/cierra (incl. Escape) con `aria-expanded` correcto.
- Rutas internas verificadas (200): `/login`, `/registro`, `/cuenta`,
  `/pricing`, `/ayuda`.

## 4. Pendiente y requiere decisión/autorización

1. **Capturas reales** de Access/Cloud/Play/etc. para reemplazar los paneles
   abstractos de Destacados (material a aportar internamente).
2. **WhatsApp público:** no existe un número en el repositorio; no se inventó
   ningún `wa.me`. Si se publica uno, se agrega el botón directo.
3. **Backend del formulario:** conectar un endpoint real (p. ej. Server
   Action + proveedor de correo) para reemplazar el `mailto:`.
4. **Consistencia de datos:** unificar `ecosistema.ts`/orbe con
   `products.ts` como fuente única.
5. **Subdominios de producto:** las URLs (`access.moderno.com.ar`, etc.) son
   las del registro existente y no se modificaron; no pudieron verificarse en
   vivo desde el entorno de análisis (sin resolución de esas rutas).
6. **Despliegue:** no se hizo commit ni publicación. Requiere aprobación
   explícita antes de mergear a producción.

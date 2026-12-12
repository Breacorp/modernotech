# PLAN DE QA

## Objetivo

Ejecutar y documentar todas las pruebas funcionales, de accesibilidad, rendimiento y SEO para asegurar que los cambios implementados no rompen funcionalidades existentes y cumplen con los criterios de calidad definidos.

## 1. Checklist de pruebas funcionales

### 1.1. Navegación

| Elemento | Verificar | Resultado |
|---|---|---|
| Todos los enlaces del navbar (Ecosistema, Precios, Pay, Compañía, Ayuda, Ads) | ✅ href correctos, dominios válidos | Por verificar |
| Enlaces internos a secciones (#ecosistema, #compania, etc.) | ✅ Anclas funcionan | Por verificar |
| Rutas internas Next.js (/ /productos /servicios, etc.) | ✅ Next router funciona | Por verificar |
| Enlaces externos (pay.moderno.com.ar, github.com/Breacorp) | ✅ target=_blank, rel=noopener | Por verificar |
| Navegación entre dominios | ✅ Session persistente si aplica | Por verificar |
| Menú móvil (hamburger → abrir/cerrar) | ✅ ARIA labels, toggle functional | Por verificar |
| Estados activos en navegación | ✅ Clases CSS reflectan estado actual | Por verificar |

### 1.2. Productos

| Elemento | Verificar | Resultado |
|---|---|---|
| Cada tarjeta de producto (ProductCard) | ✅ Nombre, descripción, subdominio, badge status | Por verificar |
| Cada CTA de producto (Entrar, Activar, Ver Detalles) | ✅ onClick / href correcto | Por verificar |
| Estado comercial de cada producto | ✅ Badge coincide con inventory data | Por verificar |
| Información mostrada vs fuente oficial | ✅ Config @moderno/products.ts vs display | Por verificar |
| Enlaces a subdominios reales | ✅ URLs accesibles o graceful fallback | Por verificar |

### 1.3. Servicios

| Elemento | Verificar | Resultado |
|---|---|---|
| Cada categoría de servicio | ✅ Filters funcionan en dashboard | Por verificar |
| Cada CTA de servicio | ✅ Destino real o flujo definido | Por verificar |
| Formularios de consulta | ✅ Validación de campos, mensajes de error | Por verificar |
| Modalidades de contratación | ✅ Opciones claras y diferenciadas | Por verificar |

### 1.4. Contacto

| Elemento | Verificar | Resultado |
|---|---|---|
| Validación de campos | ✅ Required fields, tipos de input | Por verificar |
| Envío real (si está implementado) | ✅ Endpoint responde, datos guardados | Por verificar |
| Errores | ✅ Mensajes amigables, sin exponer credenciales | Por verificar |
| Confirmación | ✅ Mensaje de éxito o fallback | Por verificar |
| Protección contra spam | ✅ Honeypot o reCAPTCHA si corresponde | Por verificar |
| experiencia móvil | ✅ Touch targets ≥ 48px, form usable | Por verificar |

### 1.5. Responsive

Probar como mínimo estos viewports y verificar:

| Viewport | Elementos críticos | Resultado |
|---|---|---|
| 320 px | Menú móvil, overflow, botones, texto truncado | Por verificar |
| 360 px | Grid de productos, tarjetas, imágenes | Por verificar |
| 375 px | iPhone SEcompatibilidad, form fields | Por verificar |
| 390 px | Móviles grandes, grilla 2 columnas | Por verificar |
| 430 px | Móviles flagship, navegación | Por verificar |
| 768 px | Tablet, grilla 3 columnas, sidebar | Por verificar |
| 1024 px | Laptop chica, contenido principal | Por verificar |
| 1280 px | Laptop estándar, layout completo | Por verificar |
| 1440 px | Laptop grande, espaciado premium | Por verificar |
| 1920 px | Desktop grande, ancho máximo | Por verificar |

**Verificar específicamente**:
- Sin overflow horizontal en ningún viewport
- Cortes de texto controlados (line-clamp rispettando height)
- Elementos superpuestos intencionales (no por error)
- Botones nunca fuera de pantalla
- Imágenes no deformadas (Next/Image con object-fit)
- Grillas rotas (Tailwind responsive classes correctas)
- Menús inaccesibles (ARIA labels, keyboard nav)
- Formularios difíciles de usar en touch (inputs chicos, padding insuficiente)

### 1.6. Navegadores

Probar en navegadores disponibles en el entorno:
- Chrome (última versión) - Funcionalidad completa esperada
- Firefox (última versión) - Verificar diferencias rendering
- Documentar cualquier limitación por navegador

## 2. Pruebas de accesibilidad

### 2.1. Auditoría manual

| Criterio | Elementos a revisar | Resultado |
|---|---|---|
| Navegación por teclado | Tab order, focus visible en todos los elementos interactivos | Por verificar |
| Focus visible | `moderno-focus:focus-visible` styles aplicados | Por verificar (tokens definidos) |
| Contraste | Texto sobre fondos oscuros (#0b0f14 sobre #4c8dff, etc.) - verificar ratio AA/AAA | Por verificar |
| Etiquetas de formularios | Input/Select tienen label asociado, screen reader friendly | Por verificar |
| Roles semánticos | Uso correcto de section, article, header, nav, main, footer | Por verificar |
| Estructura de encabezados | H1 un solo por página, H2/H3 jerárquica, sin saltos | Por verificar |
| Textos alternativos | Las imágenes tienen alt descriptivo (no vacío decorative sin propósito) | Por verificar |
| Estados accesibles | Botones, enlaces, tabs tienen estados hover/focus definidos | Por verificar |
| Lectores de pantalla | Estructura semántica compatible con NVDA, VoiceOver, JAWS | Por verificar |
| Menús accesibles | Menú móvil con ARIA-label, keyboard navigation funcional | Por verificar |
| Diálogos | Modal component: focus trap, escape cierra, aria-modal | Por verificar |
| Botones | Component con states (default, hover, active, disabled) | Por verificar |
| Enlaces | Estados visited, hover, focus estilos definidos | Por verificar |
| Reducir movimiento | `@media (prefers-reduced-motion: reduce)`: animations duran 0.01ms | Revisar en design-tokens.css |

### 2.2. Herramientas automáticas (por ejecutar)

- axe accessibility test
- WAVE evaluator
- Lighthouse accessibility score
- screen reader simulation (si es posible en el entorno)

### 2.3. Errores comunes a buscar

- `aria-label` vacío o sin propósito
- Color solo para transmitir información (sin texto alternativo)
- Focus outline removido sin replacement
- `target="_blank"` sin `rel="noopener noreferrer"`
- Saltos de encabezado (H2 después de H4 sin H3)
- Textos alternativos genéricos ("imagen", "foto") sin descripción

## 3. Pruebas de rendimiento

### 3.1. Auditoría de core web vitals

| Métrica | Umbral objetivo | Herramienta | Resultado |
|---|---|---|---|
| Largest Contentful Paint (LCP) | < 2.5s | Lighthouse, web-vitals | Por medir |
| First Input Delay (FID) | < 100ms | web-vitals API | Por medir |
| Cumulative Layout Shift (CLS) | < 0.1 | Lighthouse | Por medir |
| Total Blocking Time (TBT) | < 150ms | web-vitals | Por medir |
| Speed Index | < 3s | Lighthouse | Por medir |

### 3.2. Recursos y peso

| Recurso | Peso objetivo | Estado actual | Acción |
|---|---|---|---|
| Imágenes | Optimizadas, formatos modernos | Verificar Next/Image usage | Por verificar |
| Fuentes | Only requested fonts | Outfit variable definida | OK (1 font family) |
| JavaScript | Code splitting activo | Next.js app router | Por verificar bundle size |
| CSS | Tailwind purged de clases unused | design-tokens.css + components | Por verificar |
| Dependencias | Sin código muerto nuevo | packages/ auditado | ⚠️ Revisar nuevas imports |

### 3.3. Build performance

- [ ] `next build` exitoso sin errores
- [ ] Tiempo de build aceptable (definir SLA interna)
- [ ] No hay warnings de Tailwind críticos
- [ ] TypeScript compilation sin errors

### 3.4. Cache y estáticos

- [ ] next-image optimizations configuradas
- [ ] Estatic assets versionados
- [ ] No hay recursos bloqueando FCP críticamente

## 4. Pruebas de SEO

### 4.1. Metadatos

| Metadato | Verificar | Resultado |
|---|---|---|
| Título H1 | Uno solo por página, contiene keyword principal | Por verificar |
| Meta description | 150-160 caracteres, llamada a la acción | Por verificar |
| URLs amigables | Legibles, con slug, sin parámetros innecesarios | Por verificar |
| Canonical tags | URL canonical correcta, no duplicado entre dominios | Por verificar |
| Open Graph | title, description, url, siteName, tipo image | Por verificar |
| Twitter Cards | card type, title, description, image | Por verificar |
| Robots.txt | Disallow/Allow correctos para motor de búsqueda | Por verificar |
| Sitemap.xml | Generado, incluye URLs críticas, última modificación | Por verificar |

### 4.2. Datos estructurados (Schema.org)

- [ ] Organization schema: nombre, url, logo, description, sameAs
- [ ] Website schema: url, name, description, publisher
- [ ] Verificar que no haya datos contradictorios entre moderno.com.ar y otros dominios

### 4.3. Enlaces internos

- [ ] Estructura de enlaces coherente
- [ ] No hay enlaces rotos internos
- [ ] Jerarquía de link juice adecuada
- [ ] Enlaces de navegación principal todos trabajan

## 5. Checklist de seguridad

| Elemento | Verificar | Resultado |
|---|---|---|
| Sin exposición de credenciales | Keys, secrets, tokens en código/clientes | Por verificar |
| Protección formularios | CSRF tokens si es necesario, honeypot | Por verificar |
| Validación de inputs | Cliente y servidor, SQL injection prevention (aunque es Next.js/Supabase) | Por verificar |
| Session management | Moderno ID flow, Supabase central, RLS policies | Por verificar |
| No `mailto:` como sistema automatizado | Si se usa, identificar claramente como apertura client de correo | Por verificar |
| Errores sin filtrar información sensible | Logs de error no muestran keys, passwords, datos de usuarios | Por verificar |

## 6. Checklist de validación previa a merge/deploy

### 6.1. Build & Lint & Typecheck

- [ ] `next build` exitoso
- [ ] `eslint` 0 errors (o solo warnings preexistentes documentados)
- [ ] `tsc` 0 errors (types consistency)
- [ ] No hay imports rotos
- [ ] Tailwind classes used (no dead class warnings críticos)

### 6.2. Funcionalidad

- [ ] Todas las rutas navegables (testear manualmente)
- [ ] Todos los formularios validan y comportarse como espera
- [ ] Todos los CTA tienen destino definido (no botones decorativos)
- [ ] No hay errores de consola críticos
- [ ] responsive en todos los viewports testeados
- [ ] Accesibilidad básica pass (contraste mínimo, focus visible, labels)

### 6.3. Contenido

- [ ] No hay textos "Lorem ipsum" o placeholder no disimulados
- [ ] No hay precios sin fuente Moderno Pay identificada
- [ ] No hay productos "UNAVAILABLE" con CTA de compra
- [ ] No hay datos ficticios presentados como reales
- [ ] Todas las imágenes tienen propósito o son recursos abstractos de marca

### 6.4. Integración comercial

- [ ] Precios mostrados solo donde provienen de Moderno Pay (o claramente indicado "consultar")
- [ ] No hay catálogos duplicados con valores independientes
- [ ] Moderno ID flow funciona en autenticación
- [ ] No hay operaciones financieras simuladas sin estar implementadas

### 6.5. Firma final

- [ ] Informe QA completado con todos los resultados
- [ ] Hallazgos documentados (no ocultados)
- [ ] Errores nuevos documentados vs preexistentes
- [ ] Recomendaciones para próxima iteración
- [ ] Decisión: aprobar para producción / rechazar / pending información

## 7. Critérios de aprobación

El trabajo no se considera terminado hasta:

1. Build exitoso sin errores bloqueantes
2. Lint pass (o warnings documentados y aceptados)
3. Typecheck pass
4. Pruebas funcionales críticas pass (navegación, formularios, CTA destinations)
5. Accesibilidad: sin violations críticos (contraste alto, focus visible, labels)
6. Responsive: sin breakpoints fallidos en viewports críticos
7. SEO: metadatos completos, canonical OK, estructura schema.org
8. Seguridad: sin exposiciones de credenciales, validación implementada
9. QA final review completado con hallazgos transparentes
10. Autorización expresa recibida para los cambios aplicables

## 8. Informe de resultados

Formato del informe:

```
# Informe QA - [Fecha]

## Build
- Comando: next build
- Resultado: ✅ Success o ❌ Errores: [describir]
- Tiempo: [ms]

## Lint
- Comando: eslint .
- Resultado: ✅ 0 errors / ⚠️ N warnings
- Advertencias: [listar si aplican]

## Typecheck
- Comando: tsc
- Resultado: ✅ 0 errors / ❌ N errors
- Errores: [listar si aplican]

## Pruebas funcionales
- Navegación: [pass/fail] [comentarios]
- Productos: [pass/fail] [comentarios]
- Servicios: [pass/fail] [comentarios]
- Contacto: [pass/fail] [comentarios]
- Responsive: [viewport(s) con fallos si los hay]

## Accesibilidad
- Contraste: [APAA/AAA] [elementos críticos]
- Focus visible: [todos los elementos interactivos]
- Labels de formularios: [correctos/incorrectos]
- Gesamt: [score de herramienta automática]

## Rendimiento
- LCP: [ms]
- FID: [ms]
- CLS: [puntuación]
- TBT: [ms]
- Grade: [A/B/C/D/F]

## SEO
- Meta title: [correcto/incorrecto]
- Meta description: [longitud y contenido]
- Canonical: [URL correcta]
- Open Graph: [completo/parcial]
- Sitemap: [generado/ok]

## Seguridad
- Sin exposiciones detectadas: ✅/❌
- Validaciones implementadas: ✅/❌

## Hallazgos críticos
- [Listar problemas que bloquean o requieren atención antes de producción]
- [Listar mejoras para futura iteración]

## Recomendación final
- ✅ Aprobar para producción
- ⚠️ Aprobar con observaciones (listar)
- ❌ Rechazar / pending fixes (listar bloqueantes)
```

## 9. Seguimiento de errores preexistentes vs nuevos

**Nunca atribuir al trabajo nuevo errores que ya existían**.

Tampoco ocultar errores nuevos detrás de los preexistentes.

Tabla de control:

| Error | Origen | Fecha detectado | Corrección | Estado |
|---|---|---|---|---|
| Error X en componente Y | Preexistente ( antes de esta tarea ) | DD/MM/AA | [link al issue/archivo] | Documentado |
| Error Z en formulario W | Nueva implementación | DD/MM/AA | [plan de corrección] | Pendiente |
| Warning de Tailwind | Preexistente | DD/MM/AA | [explicar por qué no se corrigió] | Documentado |

## 10. Checklist de rollback

Si algo falla en producción:

- [ ] Backup de base de datos actual tomado
- [ ] Repositorio en commit conocido y validado
- [ ] Comandos de rollback documentados
- [ ] Tiempo estimado de recuperación < 2 horas
- [ ] Equipo de soporte notificado
- [ ] Monitoreo activado para detectar anomalías post-deploy
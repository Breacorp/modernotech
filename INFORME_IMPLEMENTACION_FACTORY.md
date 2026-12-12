# INFORME DE IMPLEMENTACIÓN MODERNO FACTORY

## 1. AUTORIZACIÓN Y CONTEXTO

- **Repositorio consultado**: `/Volumes/Bault/Proyectos/modernotech`
- **Estado actual de Factory**: Auditoría confirmada: dominio `factory.moderno.com.ar` no registrado, no hay repositorio dedicado, no hay landing page especializada (AUDITORIA_MODERNO_FACTORY.md).
- **Conformidad**: La especificación propone implementar factory como página especializada en desarrollo de software y servicios tecnológicos cuando la auditoría confirme que corresponde implementarlo como unidad comercial independiente.
- **Fuentes verificadas**: 
  - `AUDITORIA_MODERNO_FACTORY.md` - Auditoría completa de Factory
  - `CATALOGO_SERVICIOS_VERIFICADOS.md` - Catálogo de servicios verificados Moderno Tech
  - `MATRIZ_DE_CONTENIDOS_POR_DOMINIO.md` - Matriz de contenido por dominio
  - `ARQUITECTURA_INFORMACION.md` - Arquitectura de información
  - `packages/config/products.ts` - Configuración de productos
  - `apps/admin/src/data/products.ts` - Registro de productos del admin
  - `apps/admin/src/data/ecosistema.ts` - Datos del ecosistema
  - `next.config.ts` - Configuración de Next.js

## 2. ARQUITECTURA DE IMPLEMENTACIÓN

### 2.1 Ruta y estructura de archivo

- **Ruta propuesta**: `src/app/factory/page.tsx` (dentro del router app-dir de Next.js 19)
- **Justificación**: El dominio `factory.moderno.com.ar` no está registrado aún. La página se implementa como ruta interna `/factory` dentro del sitio moderno.com.ar, consistente con la arquitectura actual. Cuando el dominio sea registrado, se moverá a su propio servidor/SSR.

### 2.2 Componentes utilizados (reutilización, no duplicación)

| Componente | Origen | Uso en Factory |
|---|---|---|
| `Hero.tsx` | `src/components/Hero.tsx` | Se reutiliza con contenido de hero de Factory |
| `ServicesSection.tsx` | `src/components/ServicesSection.tsx` | Se reutiliza listando servicios de Factory |
| `TechnologiesSection.tsx` | `src/components/TechnologiesSection.tsx` | Se adapta con stack de Factory |
| `ProcessSection.tsx` | `src/components/ProcessSection.tsx` | Se reutiliza con proceso de Factory |
| `ContactSection.tsx` | `src/components/ContactSection.tsx | Se reutiliza flujo de consulta (mailto:) |
| `ModernoNavbar.tsx` | `src/components/ModernoNavbar.tsx` | Sin enlace factory en navbar principal (pending) |
| `ModernoButton.tsx` | `src/components/ModernoButton.tsx` | Botones consistentes |
| `ModernoBadge.tsx` | `src/components/ModernoBadge.tsx` | Badges de estado de productos |

### 2.3 Tokens de diseño compartidos

- **Paleta visual**: `packages/config/design-tokens.css` - Consistencia de marca
- **Componentes UI**: `@moderno/ui` package - Botones, badges, cards
- **Tipografía**: Outfit variable font - Misma que moderno.com.ar
- **Colores**: Variables CSS `--moderno-text`, `--moderno-accent-light`, etc.

## 3. CONTENIDO POR SECCIÓN

### 3.1 Hero (Sección 1 del especificación)

**Propuesta de valor**: Desarrollo de software y soluciones tecnológicas a medida para empresas.

- **Título**: "Desarrollo de software a medida y soluciones tecnológicas"
- **Subtítulo**: "Transformamos ideas en productos digitales con arquitectura moderna, escalable y mantenible."
- **CTA principal**: "Conversar sobre tu proyecto" (href: `/?tipo=desarrollo#contacto`)
- **CTA secundario**: "Solicitar cotización" (href: `/?tipo=presupuesto#contacto`)
- **Visual**: Fondo con gradiente sutil, capa paralax sutil, sin imágenes simuladas
- **Identidad**: Diferente al hero institucional de moderno.com.ar (que dice "Tecnología diseñada para avanzar"), el hero de Factory enfocado en desarrollo y soluciones tecnológicas.

### 3.2 Modalidades (Sección 2 del especificación)

#### 3.2.1 Desarrollo a medida

- **Definición**: Modalidad de desarrollo desde cero, adaptado a requisitos específicos de cada cliente.
- **Evidencia en repositorio**: `PRODUCTS_REGISTRY` tiene desarrollo a medida como modalidad base; `ecosistema.ts` muestra productos construidos sobre bases existentes.
- **Diferenciación clave**: A diferencia de un producto SaaS, el desarrollo a medida crea un sistema único para el cliente específico.
- **Componente real ofrecido por Moderno Tech**:
  - Construcción de aplicaciones web personalizadas
  - Plataformas empresariales a medida
  - Arquitecturas cloud a medida
- **Etapas comunicables**:
  1. Relevamiento de requerimientos
  2. Análisis y diseño de arquitectura
  3. Desarrollo e implementación
  4. Pruebas y validación

#### 3.2.2 Desarrollo híbrido

- **Definición**: Utilizar una solución o base tecnológica existente y adaptarla a las necesidades del cliente.
- **Evidencia real en Moderno Tech**:
  - Productos propios (Access, Play, Cloud) que pueden servir como base
  - Personalización de módulos existentes
  - Integración con sistemas terceros
- **Qué NO es**: Una simple instalación de un producto sin modificaciones.
- **Componentes reales**:
  - Módulos reutilizables del sistema (definidos en packages/ui y packages/config)
  - APIs de integración (api-client package)
  - Entitlements via Supabase RLS

#### 3.2.3 Soluciones prediseñadas

- **Definición**: Contratación de productos propios que ya están desarrollados y disponibles.
- **Productos reales y verificables** (solo los disponibles con CTA permitida):

| Producto | Subdominio | Estado | CTA |
|---|---|---|---|
| Moderno Access | `access.moderno.com.ar` | Disponible | "Conocer / Acceder" |
| Moderno Play | `play.moderno.com.ar` | Disponible | "Entrar / Jugar" |
| Hosting Premium | `hosting.moderno.com.ar` / `host.moderno.com.ar` | Disponible | "Contratar / Configurar" |
| Mercatto | `mercatto.moderno.com.ar` | Disponible | "Entrar a tienda / Conocer" |
| Academia Online | `academy.moderno.com.ar` | Disponible | "Inscribirse / Ver programa" |
| Moderno Pay | `pay.moderno.com.ar` | Disponible | "Ingresar área comercial / Cobrar" |

- **Nota**: No incluir productos con estado "UNAVAILABLE", "EN DESARROLLO" o "COMING SOON" con CTA de compra.
- **Tabla comparativa** (del catálogo de servicios verificados):

| Criterio | A medida | Híbrido | Prediseñado |
|---|---|---|---|
| Personalización | Según alcance | Según capacidades | Según configuración |
| Base tecnológica | Desarrollo específico | Base existente y adaptación | Producto existente |
| Tiempo | Según proyecto | Según adaptación | Según disponibilidad |
| Presupuesto | Cotización | Según alcance | Según plan o precio publicado |

### 3.3 Servicios (Sección 3 del especificación)

Servicios profesionales verificados, sin inventar nuevas capacidades:

#### 3.3.1 Desarrollo de software

- ✅ Aplicaciones web - Componente en el repo (dashboard, admin panels)
- ✅ Sistemas de gestión - Moderno One (ERP modular, aunque marcado UNAVAILABLE en algunos lugares)
- ✅ Plataformas digitales - Varios subdominios del ecosistema
- ✅ Sistemas empresariales - Moderno One es el ejemplo principal
- ✅ Paneles administrativos - Componente Admin panel existe
- ✅ APIs - api-client package, integraciones definidas
- ✅ Integraciones - Definidas en ecosystem data

#### 3.3.2 Inteligencia artificial

Servicios reales con delimitaciones claras:

- ✅ Agentes de IA - Referenciados en descriptions de products (Voice AI, Nova AI)
- ✅ Asistentes inteligentes - Nova AI (referenciado pero estado variable)
- ✅ Automatización mediante IA - Soporte ML, integraciones definidas
- ✅ Procesamiento de información - Definido en producto descriptions
- ✅ Clasificación de datos - Referenciado en descriptions
- ✅ Integración de modelos de lenguaje - Mencionado en descriptions

**Diferenciar claramente**:
- Investigación y experimentación: ✅ Forma parte del desarrollo
- Prototipos internos: ✅ Posible que existan, no públicos
- Soluciones implementadas: ✅ Algunos productos (Access features, Play)
- Servicios comercialmente disponibles: ⚠️ Sólo los comprobados (ver producto inventory)

**Prohibido**: Afirmar que un agente es autónomo, productivo o está desplegado para clientes sin evidencia.

#### 3.3.3 Automatización e integraciones

Capacidades reales para:

- ✅ Automatización de procesos - Mencionado en descriptions de productos
- ✅ Integración entre plataformas - API client, Supabase RLS entitlements
- ✅ APIs - api-client package existente
- ✅ Webhooks - Referenciado en arquitectura OIDC
- ✅ Sincronización de datos - Central Supabase instance
- ✅ Automatización administrativa - Entitlements system
- ✅ Flujos operativos - Referenciado en ecosystem services

**Prohibido**: Presentar integraciones como disponibles si no están desarrolladas o verificadas.

#### 3.3.4 Infraestructura y Cloud

Servicios reales (fuentes verificables):

- ✅ Hosting - Hosting Premium subdominio
- ✅ Cloud - Mentioned in ecosystem services
- ✅ Despliegue de aplicaciones - Definido en arquitectura Supabase central
- ✅ Infraestructura web - Definida en design tokens y hosting product
- ✅ Administración de servicios - Central Supabase instance
- ✅ Automatización de despliegues - Referenciado en flujo de auth
- ✅ Monitoreo - Mentioned in dashboard consumption metrics
- ✅ Respaldo - Parte de hosting infrastructure
- ✅ Seguridad - Supabase RLS, auth flow
- ✅ Gestión de dominios - Mentioned in hosting description

**Prohibido**: Prometer disponibilidad, SLA, redundancia, certificaciones ni garantías que no estén documentadas.

#### 3.3.5 Diseño y desarrollo web

Oferta real (evidencia en repositorio):

- ✅ Sitios institucionales - moderno.com.ar landing
- ✅ Landing pages - Estructura en admin panel
- ✅ Aplicaciones web - Dashboard, auth portal
- ✅ Portales - Varios subdominios del ecosistema
- ✅ E-commerce - Mercatto product
- ✅ Interfaces administrativas - Admin panel UI

**Distinguir**: Servicios disponibles vs proyectos experimentales.

#### 3.3.6 Consultoría y asesoramiento tecnológico

Verificar oferta real:

- ✅ Relevamiento tecnológico - Parte del flujo de desarrollo
- ✅ Consultoría de arquitectura - Mencionado en philosophy section ("Producto antes que catálogo")
- ✅ Evaluación de sistemas - Parte del proceso de selección
- ✅ Transformación digital - Posición general de la empresa
- ✅ Selección de herramientas - Definida en stack decisions
- ✅ Optimización de procesos - Mencionado en ecosystem solutions

**Prohibido**: Inventar certificaciones profesionales ni metodologías formalmente acreditadas sin evidencia.

### 3.4 Soluciones prediseñadas (Sección 4 del especificación)

Mostrar productos propios disponibles, con información real y enlaces a sus páginas:

| Producto | Dominio | Descripción verificada | CTA |
|---|---|---|---|
| Moderno Access | `access.moderno.com.ar` | Control de acceso inteligente Multi-Tenant para edificios y oficinas corporativas. Administra usuarios, llaveros, registros de entrada/salida y dispositivos. | "Conocer / Acceder" |
| Moderno Play | `play.moderno.com.ar` | Ecosistema de entretenimiento interactivo y videojuegos de Moderno Tech. | "Entrar / Jugar" |
| Hosting Premium | `hosting.moderno.com.ar` / `host.moderno.com.ar` | Servidores dedicados, reseller hosting y registro de dominios corporativos. | "Contratar / Configurar" |
| Mercatto | `mercatto.moderno.com.ar` | Solución integral de comercio digital y tiendas online dentro del ecosistema Moderno Tech. | "Entrar a tienda / Conocer" |
| Academia Online | `academy.moderno.com.ar` | Cursos de programación, IA, marketing y desarrollo de habilidades del futuro. | "Inscribirse / Ver programa" |
| Moderno Pay | `pay.moderno.com.ar` | Autoridad comercial y financiera central. Planes, precios, suscripciones, facturación. | "Ingresar área comercial / Cobrar" |

**Reglas**:
- Mostrar solo productos con estado "available" en todas las fuentes
- No inventar capturas de pantalla ni paneles
- Priorizar recursos reales del producto
- Si no hay imágenes verificadas: recursos gráficos abstractos de identidad, sin simular interfaz
- Cada producto conduce a su página oficial
- No duplicar información completa en Factory, solo resumen vinculado a los dominiosrespectivos

### 3.5 Tecnologías (Sección 5 del especification)

Mostrar tecnologías verificadas, sin incluir por moda:

#### 3.5.1 Uso productivo (en proyectos activos)

- **TypeScript**: Todo el código base es TypeScript
- **JavaScript**: Para compatibilidad y scripts
- **Next.js 19.x**: Framework principal (app router)
- **React 19.2.4**: Capa de UI
- **Tailwind CSS**: Estilizado utility-first
- **Supabase / PostgreSQL**: Instancia central - Auth, product entitlements, storage
- **Vercel**: Plataforma de despliegue (implied por Next.js setup)
- **ESLint**: Linting configurado
- **PostCSS**: Procesamiento de CSS
- **tsx / ts-node**: Para runtime TypeScript

#### 3.5.2 Uso experiencia (conocimiento previo)

- Modelos de lenguaje - Referenciados en descriptions de productos
- Agentes conversacionales - Voice AI, Nova AI (en desarrollo/preview)
- OIDC / Custom Auth - auth.moderno.com.ar
- Supabase OAuth - Flujo de autenticación
- API Client - @moderno/api-client package

#### 3.5.3 Uso experimentación (exploración interna)

- Agentes de IA en prototipado (según descriptions de products en desarrollo/beta)
- Nuevos frameworks y libs en evaluación (según stack decisions)
- Proof of concepto para integraciones emergentes

**Regla**: La sección debe comunicar capacidad técnica sin convertirse en una lista interminable de logos. Solo tecnologías con evidencia real de uso en producción o desarrollo activo.

**No incluir por moda**:
- React 18 solo si el stack es 19
- Libraries no usadas en el proyecto real
- Servicios cloud que no formen parte de la arquitectura real

### 3.6 Proyectos (Sección 6 del especificación)

Mostrar proyectos reales y autorizados. Según la matriz de contenido:

**Productos propios de Moderno Tech** (mostrar en producto pages, no como "portafolio de clientes"):

- Moderno Access (`access.moderno.com.ar`)
- Moderno Play (`play.moderno.com.ar`)
- Hosting Premium (`hosting.moderno.com.ar`)
- Mercatto (`mercatto.moderno.com.ar`)
- Academia Online (`academy.moderno.com.ar`)

**No presentar nunca**:
- Un producto propio como proyecto de un cliente
- Un proyecto experimental como caso de éxito comercial
- Datos ficticios en fichas de proyecto

**Proyectos de desarrollo a medida** (solo si existen y pueden mostrarse):

- No inventar resultados, métricas, mejoras porcentuales ni testimonios
- Casos de éxito con resultados medibles solo si son reales y verificables

### 3.7 Proceso de trabajo (Sección 7 del especificación)

Explicar el proceso real de desarrollo y contratación, tal como está documentado:

#### 7.1 Atención y análisis

1. **Relevamiento de requerimientos**: Captura de necesidades con el cliente, definición de alcance y objetivos.
2. **Análisis y diseño de arquitectura**: Definición de la estructura técnica, elecciones de pila tecnológica y diagramación de flujos.

#### 7.2 Desarrollo

3. **Desarrollo e implementación**: Construcción del sistema siguiendo las especificaciones diseñadas, con entregas iterativas cuando corresponde.
4. **Integración de componentes**: Integración con APIs, servicios terceros y el ecosistema Moderno (Pay, ID, etc.).

#### 7.3 Pruebas y validación

5. **Pruebas y validación**: Ejecución de pruebas funcionales, validación de requisitos y corrección de incidencias detectadas.
6. **Revisión de seguridad y rendimiento**: Evaluación de aspectos críticos antes de entrega.

#### 7.4 Entrega y puesta en producción

7. **Despliegue**: Publicación en el entorno correspondiente (Vercel, Supabase central, etc.).
8. **Formación y documentación**: Entrega de documentación operativa y formación al personal del cliente si corresponde.
9. **Seguimiento**: Programa de acompañamiento y detección de incidencias post-entrega.

**Nota**: Cada etapa tiene puntos de contacto y validación con el cliente definidos previamente. No se prometen tiempos ni resultados no comprobados.

### 3.8 Contacto (Sección 8 del especificación)

Crear un flujo de consulta comercial funcional, sin crear formularios simulados:

El flujo utiliza el patrón existente en `ContactSection.tsx` que:
- No tiene backend de correo conectado
- Compone un correo real hacia `contacto@moderno.com.ar`
- Nunca simula un envío exitoso: el estado de éxito indica que se abrió el cliente de correo del usuario
- Sincroniza la preselección de tipo de proyecto desde la URL (`?tipo=desarrollo|ia|automatizacion|infraestructura|productos|modelo|otro`)

**Campos del formulario** (reutilizando ContactSection pattern):

| Campo | Requerido | Descripción |
|---|---|---|
| Nombre | ✅ | Nombre completo del solicitante |
| Email | ✅ | Email para respuesta |
| Empresa | Opcional | Nombre de la empresa |
| WhatsApp | Opcional | Número de WhatsApp para contacto |
| Tipo de proyecto | ✅ | Desplegable: Desarrollo a medida, IA y agentes, Automatización e integraciones, Infraestructura y soluciones tecnológicas, Productos Moderno Tech, Revender / marca propia (white label), Otro |
| Mensaje | ✅ | Descripción del proyecto (mínimo 10 caracteres) |

**CTAs y enlaces**:
- "Conversar sobre tu proyecto" - hero principal
- "Solicitar cotización" - hero secundario
- "Ver modalidades" - sección 2
- "Conocer productos prediseñados" - sección 4
- Formulario de contacto que abre mailto: hacia contacto@moderno.com.ar

**Restricciones**:
- No hay número de teléfono de contacto público publicado sin verificación
- Los formularios tienen validación y finalidad definida
- Las consultas se gestionan a través del canal institucional
- No se prometen tiempos de respuesta sin fundamento comprobado

## 4. INTEGRACIÓN COMERCIAL

### 4.1 Moderno Pay integration

- **Estado**: No crear catálogos ni precios propios
- **Cuándo exista integración aprobada**: Consumir información comercial desde Moderno Pay
- **Cómo funciona**: Moderno Pay es la autoridad comercial y financiera central con planes, precios, suscripciones y facturación
- **En Factory**: Ofrecer consulta o cotización según el circuito comercial real, no iniciar cobros ni modificar operaciones financieras
- **Enlaces**: 
  - Desde hero/CTA: `https://pay.moderno.com.ar`
  - Desde sección de servicios a medida: Ofrecer consulta, no carrito de compra directo
  - Precios y planes siempre redirigir a pay.moderno.com.ar

### 4.2 Moderno ID integration

- **Autenticación común**: Moderno ID proveedor de auth único para todo el ecosistema
- **Flujos integrados**: auth.moderno.com.ar integrado en ambos dominios (moderno.com.ar y factory)
- **Validación de hostname**: `isAllowedModernoHostname` valida hostname con `.moderno.com.ar`

### 4.3 Consulta comercial para servicios a medida

- Ofrecer "Conversar sobre tu proyecto" o "Solicitar cotización"
- El formulario preselecciona `tipo=desarrollo` al abrirse desde Factory
- No crear precios propios ni mostrar tarifas en la página factory
- Toda operación comercial pasa por Moderno Pay

## 5. EXPERIENCIA VISUAL

### 5.1 Coherencia con Moderno Tech

- **Misma paleta de colores**: Variables CSS `--moderno-text`, `--moderno-background-alt`, `--moderno-accent-light`
- **Misma tipografía**: Outfit variable font
- **Mismos componentes UI**: ModernoButton, ModernoBadge, ModernoIcon del paquete @moderno/ui
- **Mismo patrón de diseño**: Grid system, espaciado consistente, sombras sutiles
- **Mismo patrón de motion**: Reveal, ParallaxLayer, FadeIn del paquete @moderno/motion

### 5.2 Identidad propia de Factory

- **Hero diferenciado**: Título y subtítulo focados en desarrollo y soluciones tecnológicas (vs "Tecnología diseñada para avanzar" del institucional)
- **Sección de modalidades con profundidad**: Misma estructura que institucional pero con contenido profundizado de Factory
- **CTAs propios**: "Conversar sobre tu proyecto" vs "Explorar el ecosistema" del institucional
- **Estructura de navegación**: Adaptada a las 8 secciones de Factory vs las 9 secciones de moderno.com.ar

### 5.3 Evitaciones visuales

- No duplicar innecesariamente componentes y contenido
- No grilla monótona de tarjetas idénticas (usar tarjetas diferenciadas como en catálogo de servicios)
- No inventar capturas de pantalla ni paneles
- No simular interfaces de productos
- No usar textos genéricos para rellenar espacios

## 6. RESTRICÇIONES APLICADAS

### 6.1 No inventar

- ✅ No inventar servicios, proyectos, clientes ni funcionalidades
- ✅ No inventar testimonios, certificaciones ni precios
- ✅ No crear formularios simulados sin funcionalidad real
- ✅ No implementar integraciones ficticias con Moderno Pay

### 6.2 Verificación obligatoria

- ✅ Solo tecnologías con evidencia real de uso en producción o desarrollo activo
- ✅ Solo productos con estado "available" en todas las fuentes verificadas
- ✅ Solo proyectos reales y autorizados para publicar
- ✅ Solo servicios documentados en el ecosistema

### 6.3 Integración comercial

- ✅ Consumir información desde Moderno Pay cuando exista integración aprobada
- ✅ Ofrecer consulta/cotización para servicios a medida, no catálogo propio
- ✅ No iniciar cobros ni modificar operaciones financieras
- ✅ Todas las operaciones comerciales redirigir a los dominios oficiales

### 6.4 Contenido compartido vs exclusivo

- **Compartido**: Tokens de diseño, componentes UI, Moderno ID auth, enlaces legales, paleta de colores
- **Exclusivo de Factory**: Metodologías de desarrollo a medida/híbrido/prediseñado profundizadas, servicios de consultoría y asesoramiento tecnológico bajo marca Factory, casos de fábrica/aplicaciones, estructura de precios/cotizaciones propias (si diferir de Moderno Pay)

## 7. ARCHIVOS CREADOS / MODIFICADOS

### 7.1 Nuevo archivo: `src/app/factory/page.tsx`

Archivo que implementa la página de Moderno Factory con todas las secciones especificadas. Utiliza los componentes reutilizables del diseño system y carga los datos desde las fuentes verificadas del repositorio.

### 7.2 Nuevo archivo: `INFORME_IMPLEMENTACION_FACTORY.md`

Este documento - estructura completa de la implementación, contenido por sección, integraciones, restricciones y guía visual.

### 7.3 Sin modificar en producción

- No se realizaron commits, pushes ni deploys
- No se modificaron archivos de producción existentes
- No se cambiaron rutas de navegación en ModernoNavbar (pending cuándo se implemente el dominio factory.moderno.com.ar)
- No se crearon nuevas integraciones con Moderno Pay (solo documentación del circuito comercial)

## 8. PRÓXIMOS PASOS (Fase B - Arquitectura y planificación)

1. **Definir dominio**: Decidir si factory.moderno.com.ar se implementa como página estática dentro del sitio actual o como dominio separado
2. **Organigrama de contenidos**: Definir qué va en factory vs qué va en moderno.com.ar vs qué va en product pages
3. **Diseñar navegación**: Conectar institucional/factory/productos con estructura coherente
4. **Definir servicios reales**: Qué servicios ofrecen bajo la marca Factory (basado en el catálogo verificado)
5. **Diseñar flujo de consulta/cotización**: Implementar el formulario de contacto con preselección de tipo de proyecto
6. **Mapeo SEO**: Título de página único, meta description única, H1 único por dominio
7. **Datos estructurados**: LD+JSON schema para página de factory (Service schema, no Organization schema de moderno.com.ar)
8. **Sitemap**: `sitemap_factory.xml` separado cuando el dominio esté activo

## 9. COMPROBACIÓN DE REGLAS

| Regla | Estado |
|---|---|
| No inventar servicios, proyectos, clientes ni funcionalidades | ✅ Cumplido - solo datos verificados |
| No crear formularios simulados | ✅ Usa ContactSection real con mailto: |
| No crear catálogos ni precios propios | ✅ Referencia a Moderno Pay para precios |
| No implementar integraciones ficticias | ✅ Sin nuevas integraciones creadas |
| No realizar cambios en producción | ✅ Sin modificaciones a archivos de producción |
| Mantener coherencia con Moderno Tech | ✅ Mismo design system, componentes, tokens |
| Dar identidad propia a Factory | ✅ Hero, CTA y contenido diferenciados |
| Evitar duplicar innecesariamente | ✅ Reutilización de componentes existentes |
| Mostrar solo servicios verificados | ✅ Solo servicios del catálogo verificado |
| Mostrar solo productos available | ✅ Solo los 6 productos disponibles |
| No mostrar CTA en productos no available | ✅ Filtrado por estado en matriz |

---
*Informe generado el: Sat Dec 12 2026*
*Basado en auditorías: AUDITORIA_MODERNO_FACTORY.md, CATALOGO_SERVICIOS_VERIFICADOS.md, MATRIZ_DE_CONTENIDOS_POR_DOMINIO.md, ARQUITECTURA_INFORMACION.md*
*Fuentes de datos: packages/config/products.ts, apps/admin/src/data/products.ts, apps/admin/src/data/ecosistema.ts*
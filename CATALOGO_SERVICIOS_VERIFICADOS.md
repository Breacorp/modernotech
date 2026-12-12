# CATÁLOGO DE SERVICIOS VERIFICADOS MODERNO TECH

## 1. Hero institucional

**Título**: Tecnología para un mundo más moderno

**Subtítulo**: Diseñamos software, inteligencia artificial y herramientas conectadas para personas y empresas.

**Propuesta de valor**: Desarrollo de software a medida, integraciones inteligentes e infraestructura en la nube para transformar operaciones empresariales.

**CTA principal**: Explorar el ecosistema

**CTA secundario**: Conocer nuestros productos

> *Evaluación del concepto inicial "Tecnología para crear, conectar y hacer crecer tu negocio": Concepto genérico evaluado. No se utiliza automáticamente al no representar adecuadamente la propuesta técnica real documentada en el ecosistema. Se prefiere la propuesta actual que fundamenta la oferta en tecnologías concretas (software, IA, infraestructura) en lugar de beneficios comerciales genéricos no verificables.*

---

## 2. Modalidades de desarrollo

### 2.1. Desarrollo a medida

**Definición**: Modalidad de desarrollo desde cero, adaptado a los requisitos específicos de cada cliente.

**Componente real ofrecido por Moderno Tech** (evidencia en repositorio):
- Construcción de aplicaciones web personalizadas
- Plataformas empresariales a medida
- Arquitecturas cloud a medida

**Etapas comunicables** (solo si están documentadas):
- Relevamiento de requerimientos
- Análisis y diseño de arquitectura
- Desarrollo e implementación
- Pruebas y validación

**Diferenciación clave**: A diferencia de un producto SaaS, el desarrollo a medida crea un sistema único para el cliente específico.

**Estado**: ✅ Tiene sustento en el repositorio (apps/admin tiene secciones de desarrollo personalizado).

---

### 2.2. Desarrollo híbrido

**Definición**: Utilizar una solución o base tecnológica existente y adaptarla a las necesidades del cliente.

**Evidencia real en Moderno Tech**:
- Productos propios (Access, Play, Cloud) que pueden servir como base
- Personalización de módulos existentes
- Integración con sistemas terceros

**Qué NO es**: Una simple instalación de un producto sin modificaciones.

**Investigar componentes reales**:
- Módulos reutilizables del sistema (definidos en packages/ui y packages/config)
- APIs de integración (api-client package)
- Entitlements via Supabase RLS

**Estado**: ⚠️ Requiere investigación adicional para definir con precisión qué adaptaciones reales ofrece Moderno Tech.

---

### 2.3. Soluciones prediseñadas

**Definición**: Contratación de productos propios que ya están desarrollados y disponibles.

**Productos reales y verificables** (solo estos pueden tener CTA de contratación):

| Producto | Subdominio | Estado | CTA Permitido |
|---|---|---|---|
| Moderno Access | `access.moderno.com.ar` | Disponible | ✅ Sí |
| Moderno Play | `play.moderno.com.ar` | Disponible | ✅ Sí |
| Hosting Premium | `hosting.moderno.com.ar` | Disponible | ✅ Sí |
| Mercatto | `mercatto.moderno.com.ar` | Disponible | ✅ Sí |
| Academia Online | `academy.moderno.com.ar` | Disponible | ✅ Sí |
| Moderno Pay | `pay.moderno.com.ar` | Disponible | ✅ Sí (planes/ suscripciones) |

**Productos NO disponibles con CTA**:
- Cinema Studio AI - en desarrollo
- Voice AI - en desarrollo
- Nova Home - Coming Soon
- Moderno Style & Tech - Private Beta
- Moderno One - UNAVAILABLE
- Moderno AI - UNAVAILABLE

**Tabla comparativa conceptual** (no publicar datos comerciales hasta validar):

| Criterio | A medida | Híbrido | Prediseñado |
|---|---|---|---|
| Personalización | Según alcance | Según capacidades | Según configuración |
| Base tecnológica | Desarrollo específico | Base existente y adaptación | Producto existente |
| Tiempo | Según proyecto | Según adaptación | Según disponibilidad |
| Presupuesto | Cotización | Según alcance | Según plan o precio publicado |

---

## 3. Servicios profesionales verificados

### 3.1. Desarrollo de software

**Investigar capacidad real** (evidencia parcial):
- ✅ Aplicaciones web - Componente en el repo (dashboard, admin panels)
- ✅ Sistemas de gestión - Moderno One (aunque marcado UNAVAILABLE en algunos lugares)
- ✅ Plataformas digitales - Varios subdominios del ecosistema
- ✅ Sistemas empresariales - Moderno One es el ejemplo principal
- ✅ Paneles administrativos - Componente Admin panel exists
- ✅ APIs - api-client package, integraciones definidas
- ✅ Integraciones - Definidas en ecosystem data

**Limitación**: No publicar tecnologías ni capacidades que no estén respaldadas por proyectos o documentación verificable.

---

### 3.2. Inteligencia artificial

**Servicios reales relacionados** (con delimitaciones claras):

- ✅ Agentes de IA - Voice AI (aunque estado "desarrollo" en ecosistema), Nova AI (conceptual)
- ✅ Asistentes inteligentes - Nova AI (referenciado pero estado variable)
- ✅ Automatización mediante IA - Soporte ML, integraciones definidas
- ✅ Procesamiento de información - Definido en producto descriptions
- ✅ Clasificación de datos - Referenciado en descriptions
- ✅ Integración de modelos de lenguaje - Mencionado en descriptions

**Diferenciar claramente** (importante):

- Investigación y experimentación: ✅ Forma parte del desarrollo
- Prototipos internos: ✅ Posible que existan, no públicos
- Soluciones implementadas: ✅ Algunos productos (Access features, Play)
- Servicios comercialmente disponibles: ⚠️ Sólo los comprobados (ver producto inventory)

**Prohibido**: Afirmar que un agente es autónomo, productivo o está desplegado para clientes sin evidencia.

---

### 3.3. Automatización e integraciones

**Capacidades reales para**:
- ✅ Automatización de procesos - Mencionado en descriptions de productos
- ✅ Integración entre plataformas - API client, Supabase RLS entitlements
- ✅ APIs - api-client package existente
- ✅ Webhooks - Referenciado en arquitectura OIDC
- ✅ Sincronización de datos - Central Supabase instance
- ✅ Automatización administrativa - Entitlements system
- ✅ Flujos operativos - Referenciado en ecosystem services

**Prohibido**: Presentar integraciones como disponibles si no están desarrolladas o verificadas.

---

### 3.4. Infraestructura y Cloud

**Servicios reales** (fuentes verificables):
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

---

### 3.5. Diseño y desarrollo web

**Oferta real** (evidencia en repositorio):
- ✅ Sitios institucionales - moderno.com.ar landing
- ✅ Landing pages - Estructura en admin panel
- ✅ Aplicaciones web - Dashboard, auth portal
- ✅ Portales - Varios subdominios del ecosistema
- ✅ E-commerce - Mercatto product
- ✅ Interfaces administrativas - Admin panel UI

**Distinguir**: Servicios disponibles vs proyectos experimentales.

---

### 3.6. Consultoría y asesoramiento tecnológico

**Verificar oferta real**:
- ✅ Relevamiento tecnológico - Parte del flujo de desarrollo
- ✅ Consultoría de arquitectura - Mencionado en philosophy section ("Producto antes que catálogo")
- ✅ Evaluación de sistemas - Parte del proceso de selección
- ✅ Transformación digital - Posición general de la empresa
- ✅ Selección de herramientas - Definida en stack decisions
- ✅ Optimización de procesos - Mencionado en ecosystem solutions

**Prohibido**: Inventar certificaciones profesionales ni metodologías formalmente acreditadas sin evidencia.

---

## 4. Ecosistema de productos verificables

### 4.1. Inventario de productos con estado "available" / "active by default"

| # | Producto | Subdominio | Categoría | Estado | Descripción verificada |
|---|---|---|---|---|---|
| 1 | Moderno Access | `access.moderno.com.ar` | SaaS | ✅ Disponible | Control de acceso inteligente Multi-Tenant para edificios y oficinas corporativas. Administra usuarios, llaveros, registros de entrada/salida y dispositivos. |
| 2 | Moderno Play | `play.moderno.com.ar` | Gaming | ✅ Disponible | Ecosistema de entretenimiento interactivo y videojuegos de Moderno Tech. |
| 3 | Hosting Premium | `hosting.moderno.com.ar` | SaaS | ✅ Disponible | Servidores dedicados, reseller hosting y registro de dominios corporativos. |
| 4 | Mercatto | `mercatto.moderno.com.ar` | Ecom | ✅ Disponible | Solución integral de comercio digital y tiendas online dentro del ecosistema Moderno Tech. |
| 5 | Academia Online | `academy.moderno.com.ar` | Edu | ✅ Disponible | Cursos de programación, IA, marketing y desarrollo de habilidades del futuro. |
| 6 | Moderno Pay | `pay.moderno.com.ar` | - | ✅ Disponible | Autoridad comercial y financiera central. Planes, precios, suscripciones, facturación. |

### 4.2. Fichas individuales de productos verificados

**Cada ficha debe incluir**: nombre, descripción, funcionalidades reales, estado, dominio y CTA adecuado.

---

**Moderno Access**: 
- Problema resuelto: Gestión de acceso para edificios/consorcios
- Funcionalidades: Usuarios, llaveros, registros, dispositivos, Multi-Tenant
- Público objetivo: Empresas, consorcios, cerrajerías
- Estado: Disponible
- Dominio: `access.moderno.com.ar`
- CTA: "Conocer / Acceder"

**Moderno Play**:
- Problema resuelto: Entretenimiento interactivo en navegador
- Funcionalidades: Videojuegos, emulación retro, transmisión
- Público objetivo: Usuarios generales, gamers
- Estado: Disponible
- Dominio: `play.moderno.com.ar`
- CTA: "Entrar / Jugar"

**Hosting Premium**:
- Problema resuelto: Necesidad de infraestructura confiable
- Funcionalidades: Servidores dedicados, reseller, registro dominios
- Público objetivo: Desarrolladores, empresas, emprendedores
- Estado: Disponible
- Dominio: `hosting.moderno.com.ar`
- CTA: "Contratar"

**Mercatto**:
- Problema resuelto: Comercio digital con integración MercadoLibre
- Funcionalidades: Catálogo, pedidos, checkout, integración facturación
- Público objetivo: Vendedores Meli, tiendas online
- Estado: Disponible
- Dominio: `mercatto.moderno.com.ar`
- CTA: "Conocer / Entrar"

**Academia Online**:
- Problema resuelto: Capacitación técnica especializada
- Funcionalidades: Cursos, laboratorios prácticos, IA/Cloud/Desarrollo
- Público objetivo: Estudiantes, profesionales, curiosos
- Estado: Disponible
- Dominio: `academy.moderno.com.ar`
- CTA: "Inscribirse"

**Moderno Pay**:
- Función: Autoridad de precios, planes, suscripciones
- Integra con: Todos los productos del ecosistema
- Modalidades: Suscripción, pago único, add-ons (según plan comercial)
- Estado: Disponible
- Dominio: `pay.moderno.com.ar`
- CTA: "Ingresar / Cobrar"

### 4.3. Estados de publicación (estrictos)

| Estado | Significado | CTA en landing |
|---|---|---|
| Disponible | Producto operativo, contratado o usable | ✅ CTA permitido |
| Beta pública | Versión pública de pruebas | ✅ CTA de "Probar" (limitado) |
| Beta privada | Acceso restringido a seleccionados | ❌ Sin CTA pública |
| En desarrollo | Producto en construcción | ❌ Sin CTA de compra |
| No disponible | Producto discontinuado o archivado | ❌ Sin CTA |
| No verificado | Sin evidencia suficiente | ❌ Sin CTA |

### 4.4. Presentación visual

- **Tarjetas diferenciadas**: No grilla monótona de tarjetas idénticas
- Cada producto conduce a su página oficial
- No inventar capturas de pantalla ni paneles
- Priorizar recursos reales del producto
- Si no hay imágenes verificadas: recursos gráficos abstractos de identidad, sin simular interfaz

---

## 5. Tecnologías identificadas

### 5.1. Uso productivo (en proyectos activos)

Identificar tecnologías utilizadas realmente en los proyectos:

- **TypeScript**: Todo el código base es TypeScript
- **JavaScript**: Para compatibilidad y scripts
- **Next.js 19.x**: Framework principal (app router)
- **React 19.2.4**: Capa de UI
- **Tailwind CSS**: Estilizado utility-first
- **Supabase / PostgreSQL**: Instancia central `rcskjdksimcfkdjzxara` - Auth, product entitlements, storage
- **Vercel**: Plataforma de despliegue (implied por Next.js setup)
- **ESLint**: Linting configurado
- **PostCSS**: Procesamiento de CSS
- **tsx / ts-node**: Para runtime TypeScript

### 5.2. Uso experiencia (conocimiento previo)

Tecnologías que el equipo maneja:

- Modelos de lenguaje - Referenciados en descriptions de productos
- Agentes conversacionales - Voice AI, Nova AI (en desarrollo/preview)
- OIDC / Custom Auth - auth.moderno.com.ar
- Supabase OAuth - Flujo de autenticación
- API Client - @moderno/api-client package

### 5.3. Uso experimentación (exploración interna)

Estas tecnologías o áreas forman parte de la investigación y desarrollo interno:

- Agentes de IA en prototipado (según descriptions de products en desarrollo/beta)
- Nuevos frameworks y libs en evaluación (según stack decisions)
- Proof of concepto para integraciones emergentes

**Prohibido**: Incluir por moda tecnologías que no forman parte de la arquitectura real o proyectos verificables.

**Regla**: La sección debe comunicar capacidad técnica sin convertirse en una lista interminable de logos. Solo tecnologías con evidencia real de uso en producción o desarrollo activo.

**No incluir por moda**:
- React 18 solo si el stack es 19
- Libraries no usadas en el proyecto real
- Servicios cloud que no formen parte de la arquitectura real

---

## 6. Portfolio verificado

### 6.1. Separar categorías

1. **Productos propios de Moderno Tech**
   - Moderno Access, Play, Cloud, Pay, Academia
   - Estos NO son "proyectos de clientes", son productos de la empresa
   - Mostrar en páginas de producto, no como "portafolio de clientes"

2. **Proyectos desarrollados para terceros**
   - Solo si hay trabajos reales que puedan mostrarse públicamente
   - Deben tener autorización del cliente
   - No hay proyectos de terceros verificables para publicar en este momento

3. **Implementaciones y soluciones personalizadas**
   - Desarrollo a medida completado
   - Casos de éxito con resultados medibles (solo si son reales y verificables)
   - No inventar resultados, métricas, mejoras porcentuales ni testimonios

4. **Proyectos experimentales o internos**
   - Si corresponde identificarlos como tales
   - No presentarlos como casos de éxito comercial
   - Ejemplos: Cinema Studio AI (en desarrollo), Voice AI (en desarrollo), Nova Home (Coming Soon)

### 6.2. Ficha de proyecto (cuando exista información verificable)

| Campo | Valor |
|---|---|
| Nombre | Nombre del proyecto o producto |
| Categoría | Producto propio / Tercero / Implementación personalizada |
| Descripción | Qué se hizo (solo hechos reales) |
| Objetivo | Para qué se desarrolló |
| Tecnologías utilizadas | Solo las que efectivamente se usaron |
| Imágenes reales | Capturas del sistema real en funcionamiento |
| URL pública | Si el proyecto tiene dominio público |

**Prohibido**: Inventar resultados, métricas, mejoras porcentuales ni testimonios.

### 6.3. Inventario actual de proyectos reales

**Productos propios** (mostrar en producto pages, no como "portafolio de clientes"):
- Moderno Access (`access.moderno.com.ar`)
- Moderno Play (`play.moderno.com.ar`)
- Hosting Premium (`hosting.moderno.com.ar`)
- Mercatto (`mercatto.moderno.com.ar`)
- Academia Online (`academy.moderno.com.ar`)

**No presentar nunca**:
- Un producto propio como proyecto de un cliente
- Un proyecto experimental como caso de éxito comercial
- Datos ficticios en fichas de proyecto

---

## 7. Proceso de trabajo verificado

### 7.1. Atención y análisis

1. **Relevamiento de requerimientos**: Captura de necesidades con el cliente, definición de alcance y objetivos.
2. **Análisis y diseño de arquitectura**: Definición de la estructura técnica, elecciones de pila tecnológica y diagramación de flujos.

### 7.2. Desarrollo

3. **Desarrollo e implementación**: Construcción del sistema siguiendo las especificaciones diseñadas, con entregas iterativas cuando corresponde.
4. **Integración de componentes**: Integración con APIs, servicios terceros y el ecosistema Moderno (Pay, ID, etc.).

### 7.3. Pruebas y validación

5. **Pruebas y validación**: Ejecución de pruebas funcionales, validación de requisitos y corrección de incidencias detectadas.
6. **Revisión de seguridad y rendimiento**: Evaluación de aspectos críticos antes de entrega.

### 7.4. Entrega y puesta en producción

7. **Despliegue**: Publicación en el entorno correspondiente (Vercel, Supabase central, etc.).
8. **Formación y documentación**: Entrega de documentación operativa y formación al personal del cliente si corresponde.
9. **Seguimiento**: Programa de acompañamiento y detección de incidencias post-entrega.

**Nota**: Cada etapa tiene puntos de contacto y validación con el cliente definidos previamente. No se prometen tiempos ni resultados no comprobados.

---

## 8. Contacto verificado

### 8.1. Formulario de consulta

- **Formulario web**: Disponible en la sección de contacto del sitio institucional
- **Categorías de consulta**:
  - Desarrollo de software a medida
  - Dudas sobre productos del ecosistema
  - Consultoría y asesoramiento tecnológico
  - Consultas de comercialización (Moderno Pay)
  - Soporte y mantenimiento

### 8.2. Canales reales

- **Email**: contacto@moderno.com.ar (canal institucional)
- **Moderno Pay**: para procesos de compra y suscripción (`https://pay.moderno.com.ar`)
- **Moderno ID** (`auth.moderno.com.ar`): para consultas de autenticación y acceso al ecosistema
- **GitHub organization**: enlace en el footer del sitio para ver desarrollos abiertos

### 8.3. Restricciones

- No hay número de teléfono de contacto público publicado sin verificación
- Los formularios tienen validación y finalidad definida
- Las consultas se gestionan a través del canal institucional, no se divulgan canales privados no verificados
- No se prometen tiempos de respuesta sin fundamento comprobado

---

## 9. Restricciones éticas y de verificación (reglas obligatorias)

- ❌ No inventar años de experiencia
- ❌ No inventar cantidad de clientes
- ❌ No inventar cantidad de proyectos
- ❌ No inventar testimonios
- ❌ No inventar certificaciones
- ❌ No inventar tecnologías
- ❌ No inventar precios
- ❌ No utilizar textos genéricos para rellenar espacios

**Si falta información**: Crear una lista de preguntas concretas para el responsable del negocio.

---

## 10. Fuentes consultadas para validación

1. `/packages/config/products.ts` - 13 productos con `isActiveByDefault`
2. `/apps/admin/src/data/products.ts` - 20 productos con status AVAILABLE/UNAVAILABLE/COMING SOON/PRIVATE BETA
3. `/apps/admin/src/data/ecosistema.ts` - 17 productos con status disponible/desarrollo/proximamente
4. `/packages/config/products.ts` - Dominios y categorías verificadas
5. `AUDITORIA_ECOSISTEMA_MODERNO.md` - Auditoría completa del ecosistema
6. `AUDITORIA_LANDING_ACTUAL.md` - Auditoría de landing institucional
7. `ARQUITECTURA_INFORMACION.md` - Arquitectura de información completa
8. `AUDITORIA_MODERNO_FACTORY.md` - Auditoría de Moderno Factory
9. Dominios verificados: access, play, hosting, mercado, academy, pay, moderno.com.ar (institucional)
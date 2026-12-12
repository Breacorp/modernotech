# ARQUITECTURA DE INFORMACIÓN DE MODERNO TECH

## 4.1. Dominios y su contenido propuesto

Basado en las auditorías realizadas (Auditoría Ecosistema Moderno, Auditoría Moderno Factory, Auditoría Landing Actual), se define la siguiente distribución de contenido por dominio:

### A. `moderno.com.ar` — Sitio institucional

**Objetivo**: Sitio institucional principal de Moderno Tech. Presenta la entidad corporativa, su propuesta de valor y enlaces a los sub-servicios y productos del ecosistema.

**Qué debe explicar rápidamente un visitante:**
- Quiénes somos: Moderno Tech, empresa tecnológica
- Qué hacemos: Desarrollo de software, IA, automatización, infraestructura
- **Propuesta de valor corporativa** (única en la landing, no duplicada en Factory)
- **Ecosistema de productos** (resumen con solo productos verificables: Access, Play, Hosting, Mercatto, Academia, Pay)
- **Servicios profesionales** (modalidades generales, no profundización Factory)
- **Modalidades de desarrollo**: a medida, híbrido, prediseñado
- **Tecnologías** (pila tecnológica institucional)
- **Proyectos** (destacados/casos de éxito institucionales)
- **Empresa** (history, team, values, differentiadores)
- **Contacto** (formulario y canales)

**Restricciones clave:**
- No duplicar catálogos comerciales completos
- Mostrar solo productos con estado "available" / "active by default"
- Los productos en desarrollo/beta aparecen solo con información descriptiva, sin CTA de compra
- El CTA principal dirige al ecosistema general, no a productos específicos

### B. `factory.moderno.com.ar` — Software Factory

**Objetivo**: Página especializada en desarrollo de software y servicios tecnológicos. **No está operativo actualmente** (confirmado por auditoría: dominio no registrado, no hay repositorio dedicado, no hay landing page).

**Qué debe incluir (definido para cuándo se implemente):**
- **Hero / Propuesta de valor**: Desarrollo de software a medida y servicios tecnológicos integrales
- **Modalidades de desarrollo**:
  - Desarrollo a medida: Desde relevamiento hasta implementación
  - Desarrollo híbrido: Base existente + adaptación
  - Soluciones prediseñadas: Productos propios disponibles
- **Servicios profesionales**:
  - Desarrollo de software (web, enterprise, APIs)
  - Inteligencia artificial (agentes, automatización)
  - Automatización e integraciones
  - Infraestructura y Cloud
  - Diseño y desarrollo web
  - Consultoría y asesoramiento tecnológico
- **Ecosistema de productos** (resumen rápido solamente, enlaces a sus dominios respectivos — no información completa)
- **CTA principal**: "Conversar sobre tu proyecto", "Solicitar cotización", enlace a formulario de contacto

**Información faltante (definir antes de implementar):**
1. Si Factory será una división comercial independiente o parte de Moderno Tech
2. Qué servicios Factory ofrecen que sean distintos de la oferta general
3. Estructura de precios/cotizaciones (si difieren de Moderno Pay)
4. Dominio y repositorio asociado
5. Identidad visual propia o hija de la marca madre
6. Integraciones con Moderno ID y Moderno Pay
7. Procesos comerciales propios (si los hay)

**Restricciones:**
- No asumir que Factory está operativo
- Utilizar la auditoría para determinar qué corresponde publicar (actualmente: estructura planeada, contenido pending)
- No duplicar catálogos comerciales del sitio institucional

### C. Páginas individuales de productos

Cada producto debe conservar su propia página, funcionalidades y documentación. Solo los 6 productos verificables pueden mostrarse con CTAs activos:

| Producto | Subdominio | Estado | CTA Permitido |
|---|---|---|---|
| Moderno Access | `access.moderno.com.ar` | ✅ Available | Sí — "Conocer / Acceder" |
| Moderno Play | `play.moderno.com.ar` | ✅ Available | Sí — "Entrar / Jugar" |
| Hosting Premium | `hosting.moderno.com.ar` | ✅ Available | Sí — "Contratar" |
| Mercatto/Mercatto | `mercatto.moderno.com.ar` | ✅ Available | Sí — "Conocer / Entrar" |
| Academia Online | `academy.moderno.com.ar` | ✅ Available | Sí — "Inscribirse" |
| Moderno Pay | `pay.moderno.com.ar` | ✅ Available | Sí — "Ingresar / Cobrar" |

**Productos en desarrollo/beta — sin CTA de compra:**
- Cinema Studio AI, Voice AI, Nova Home, Moderno Style & Tech, Moderno Diffusion, Moderno FaceSwap AI
- Moderno One, Moderno AI, WaTicket CRM, Moderno AI Cleaner Pro, Moderno Weather (UNAVAILABLE)
- Deben aparecer en catálogo/solo con información, pero **sin CTA de compra**

**Regla general**: La landing institucional puede mostrar un resumen del catálogo, pero **no debe reemplazar** la información específica de cada página de producto.

### D. `moderno.pay` — Centro comercial y financiero

**Objetivo**: Centro comercial y financiero del ecosistema. **Debe seguir siendo la autoridad única para:**
- Precios y planes de suscripción
- Facturación y cobros
- Gestión de suscripciones del ecosistema
- No debe duplicarse su contenido en otras páginas

**Integración:**
- Todas las landing pages pueden enlazar a Moderno Pay para procesos de compra
- CTA de "Suscribirse", "Contratar", "Cobrar" deben dirigirse a pay.moderno.com.ar
- Moderno ID (auth.moderno.com.ar) integra la autenticación en Moderno Pay

---

## 4.2. Mapa de navegación

### Estructura de `moderno.com.ar` (escritorio)

```
Inicio
  ↓
Servicios
  ↓
  ├── Desarrollo a medida
  ├── Desarrollo híbrido
  └── Soluciones prediseñadas
Modalidades de desarrollo
  ↓
Productos
  ↓
  ├── Moderno Access
  ├── Moderno Play
  ├── Moderno Cloud / Hosting
  ├── Mercatto
  └── Academia Online
Tecnologías
  ↓
Proyectos
  ↓
Empresa
  ↓
Contacto
  ↓
Pay (link externo a pay.moderno.com.ar)
```

### Estructura de `moderno.com.ar` (móvil)

Menú hamburguesa -> mismo contenido organizado en pestañas o secciones verticales.

### Estructura de `factory.moderno.com.ar` (cuando esté implementado)

```
Inicio (propuesta de fábrica)
  ↓
Servicios (profundos)
  ├── Desarrollo a medida
  ├── Desarrollo híbrido
  └── Soluciones prediseñadas
Modalidades de desarrollo
  ↓
Productos (resumen catalogo verificable)
  ├── Moderno Access
  ├── Moderno Play
  ├── Moderno Cloud
  ├── Mercatto
  └── Academia Online
Tecnologías (stack de factory)
  ↓
Proyectos (casos de fábrica)
  ↓
Contacto (formulario Factory)
```

### Estructura de páginas de producto (access, cloud, play, etc.)

- Información específica del producto
- CTA a subdominio funcional
- Estado real (available / development / coming soon / unavailable)
- Badge de estado visible

### Enlaces por dominio

**moderno.com.ar:**
- Inicio → /
- Servicios → /servicios
- Modalidades → /modalidades
- Productos → /productos
- Tecnologías → /tecnologias
- Proyectos → /proyectos
- Empresa → /empresa
- Contacto → /contacto
- Pay → https://pay.moderno.com.ar
- Ecosistema →/#ecosistema (ancla interna)

**factory.moderno.com.ar (pending):**
- Inicio → /factory
- Servicios → /factory/servicios
- Modalidades → /factory/modalidades
- Productos → /factory/productos
- Tecnologías → /factory/tecnologias
- Proyectos → /factory/proyectos
- Contacto → /factory/contacto

**Product pages (access, play, etc.):**
- Ficha del producto → /producto/:id
- CTA → https://subdominio.moderno.com.ar
- Estado badge

---

## 4.3. Jerarquía de contenidos propuesta

| Nivel | Descripción |
|---|---|
| Nivel 1 (Hero principal) | Propuesta de valor única de Moderno Tech |
| Nivel 2 (Secciones principales) | Servicios | Productos | Tecnologías | Empresa | Contacto |
| Nivel 3 (Sub-secciones) | Modalidades, categorías, productos individuales |
| Nivel 4 (Elementos) | Cards, CTAs, features, descripciones, badges de estado |

---

## 4.4. Integración con Moderno Pay e ID

- **Moderno ID** (`auth.moderno.com.ar`): Autoridad de identidad — usada para autenticación en todo el ecosistema, incluida la zona de acceso a Moderno Pay.
- **Moderno Pay** (`pay.moderno.com.ar`): Autoridad comercial — precios, planes, suscripciones, facturación. Es la fuente única de truth para transacciones comerciales.
- Cualquier producto o servicio mostrado en las landing pages debe obtener su información comercial de Moderno Pay, no de fuentes duplicadas.
- Los CTAs de "suscribir", "contratar", "pagar" deben dirigirse siempre a pay.moderno.com.ar, no a rutas internas sin proceso comercial.

---

## 4.5. Diagrama de relación del ecosistema

```mermaid
graph TD
    %% Nodos principales
    MT[moderno.com.ar <br/>Institucional]:::institucional
    FP[factory.moderno.com.ar <br/>Software Factory]:::factory
    PR[Productos <br/>(subdominios)]:::productos
    MP[moderno.pay <br/>Centro comercial]:::pay
    MI[auth.moderno.com.ar <br/>Moderno ID]:::id
    
    %% Estilos de nodo
    class institucional fill:#0b0f14,stroke:#4c8dff,color:#fff,stroke-width:2px
    class factory fill:#1a1f2e,stroke:#4c8dff,color:#fff,stroke-width:2px
    class productos fill:#0d1117,stroke:#4c8dff,color:#fff,stroke-width:1px
    class pay fill:#1a1f2e,stroke:#e94f37,color:#fff,stroke-width:2px
    class id fill:#0d1117,stroke:#4c8dff,color:#fff,stroke-width:1px
    
    %% Relaciones principales
    MT -->|Marca corporativa| FP
    MT -->|Ecosistema de productos| PR
    MT -->|Referencia institucional| MP
    MT -->|Autenticación| MI
    
    FP -->|Servicios profundos| PR
    FP -->|Consultoría/Desarrollo| MP
    FP -->|Integración con ID| MI
    
    PR -->|Fichas de producto| MT
    PR -->|Acceso funcional| MP
    
    MP <--|Precios/Planes| PR
    MP <--|Transacciones| MT
    MP <--|Facturación| MI
    
    MI -->|Auth para todo el ecosistema| MT
    MI -->|Auth para Factory| FP
    MI -->|Auth para productos| PR
    MI -->|Auth para Pay| MP
    
    %% Sub-nodos de productos verificables
    subgraph Productos_verificables
        PA[access.moderno.com.ar <br/>Moderno Access]
        PL[play.moderno.com.ar <br/>Moderno Play]
        HO[hosting.moderno.com.ar <br/>Hosting Premium]
        MA[mercatto.moderno.com.ar <br/>Mercatto]
        AC[academy.moderno.com.ar <br/>Academia Online]
        PY[pay.moderno.com.ar <br/>Moderno Pay]
    end
    
    PA -->|Producto verificado| MT
    PL -->|Producto verificado| MT
    HO -->|Producto verificado| MT
    MA -->|Producto verificado| MT
    AC -->|Producto verificado| MT
    PY -->|Centro comercial| MP
    
    style Productos_verificables fill:#0d1117,stroke:#4c8dff,color:#fff
    
    %% Leyendas
    classDef institucional fill:#0b0f14,stroke:#4c8dff,color:#fff,stroke-width:2px;
    classDef factory fill:#1a1f2e,stroke:#4c8dff,color:#fff,stroke-width:2px;
    classDef productos fill:#0d1117,stroke:#4c8dff,color:#fff,stroke-width:1px;
    classDef pay fill:#1a1f2e,stroke:#e94f37,color:#fff,stroke-width:2px;
    classDef id fill:#0d1117,stroke:#4c8dff,color:#fff,stroke-width:1px;
```

```mermaid
graph TD
    %% Diagrama simplificado de flujos
    USR[Usuario] --> MT[moderno.com.ar]
    USR --> FP[factory.moderno.com.ar<br/>_(pending)_]
    USR --> MP[moderno.pay]
    USR --> MI[auth.moderno.com.ar]
    
    MT -->|Navegación institucional| FP
    MT -->|Productos verifiable| PA[access]
    MT -->|Productos verifiable| PL[play]
    MT -->|Productos verifiable| HO[hosting]
    MT -->|Productos verifiable| MA[mercatto]
    MT -->|Productos verifiable| AC[academy]
    MT -->|Enlace comercial| MP
    
    FP -->|Servicios a profundizar| MT
    FP -->|Consultaría| MP
    
    MP -->|Compra/Subscripción| USR
    MI -->|Login/Session| USR
    MI -->|Auth| MT
    MI -->|Auth| FP
    MI -->|Auth| MP
    
    %% Estados de producto
    stateProductos[Estados de producto]\n6 disponibles / 9 en desarrollo/beta/unavailable
    
    %% Flechas de contenido
    MT -.->|Grid resumen (6 items).| Productos
    MT -.->|Hero institucional| USR
    FP -.->|_(sin implementar)_| USR
    MP -.->|Área comercial| USR
```

### Leyenda de colores

| Color | Significado |
|---|---|
| **#0b0f14 (graphite)** | Moderno Tech institucional |
| **#1a1f2e** | Moderno Factory / servicios |
| **#0d1117** | Productos y subdominios |
| **#e94f37** | Moderno Pay (autoridad comercial) |
| **#4c8dff** | Azul Moderno (acento/links) |

---

## 4.6. Restricciones técnicas (no modificar código, solo arquitectura)

- No crear rutas inexistentes en el repositorio
- No dar por disponible un servicio no verificado
- No duplicar catálogos comerciales entre moderno.com.ar y factory.moderno.com.ar
- La navegación debe ser coherente en escritorio y dispositivos móviles
- Cada sección debe tener al menos un CTA con destino real
- No crear navegación circular sin propósito
- Evitar contenido SEO duplicado entre dominios (ver sección 4.6 [original] / sección 5.4 [actualizada])
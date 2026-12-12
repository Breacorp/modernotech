# AUDITORÍA DE LA LANDING INSTITUCIONAL ACTUAL

## Estructura completa revisada

### Hero (inicio)
- **Titulo**: "Tecnología para un mundo más moderno"
- **Subtítulo**: "Diseñamos software, inteligencia artificial y herramientas conectadas para personas y empresas."
- **CTA principal**: "Explorar el ecosistema"
- **Elementos visuales**: Gradientes animados, nodos conectados, logo Moderno
- **Comportamento**: Responsive, gradients animados, background particles

### Navegación principal
ENLACES IDENTIFICADOS:
- Ecosistema → `/#ecosistema`
- Precios → `/pricing`
- Pay → `https://pay.moderno.com.ar`
- Ads → `/ads`
- Compañía → `/#compania`
- Ayuda → `/ayuda`

### Secciones principales

1. **Hero** - Ya descrito arriba
2. **Ecosistema** - Grid de tarjetas de productos con filtros por categoría
3. **Servicios** - Lista de servicios profesionales (Desarrollo, Integración, Infraestructura, IA, Soporte)
4. **Filosofía** - 3 principios ("Producto antes que catálogo", "Diseño antes que ruido", "Operación real")
5. **Precios** - Página de planes y suscripciones
6. **Compañía** - Descripción institucional, GitHub link
7. **Footer** - Enlaces secundarios, legal, redes

### Propuesta de valor
"Tecnología para un mundo más moderno" - posicionaliza la empresa pero carece declaración clara de:
- Quiénes son (company description)
- Qué hacen exactamente (core offer)
- A quién sirven (target audience)
- Diferenciación vs competencia

### Ecosistema / Productos
- Grid responsivo de cards
- Filtros por categoría (empresas, ai, comercio, gaming, servicios)
- Cada card muestra: nombre, subdominio, badge de estado, descripción breve, CTA "Conocer"
- Problem: productos con estado UNAVAILABLE mostrados con CTA activa

### Moderno ID
- Mencionado en la navegación pero no hay CTA directo en landing
- La autenticación es interna (dashboard, admin)

### Contacto
- Enlace a `/ayuda`
- No hay formulario de contacto visible en la landing actual

### Footer
- Enlaces legales
- Redes sociales
- GitHub organization

## Conservar

1. **Paleta visual**: Graphite fondo, azul #4c8dff acento - identidad consistente
2. **Componentes UI**: Button, Card, ProductCard, PricingCard del paquete @moderno/ui
3. **Design tokens** en `design-tokens.css` - system tokens únicos
4. **Integración Supabase central** - arquitectura preservada
5. **Schema.org LD+JSON** - metadatos estructurados actuales
6. **Responsive base** - layout que adapta desktop a móvil
7. **Navegación principal** - estructura de NAV_LINKS

## Mejorar

1. **Hero principal**: Reescribir propuesta de valor para ser más clara y contundente
2. **Separación de conceptos**: Clarificar la diferencia entre:
   - Modalidades de desarrollo (a medida, híbrido, prediseñado)
   - Servicios profesionales
   - Productos prediseñados
3. **Catálogo de productos**: Filtrar y mostrar solo productos AVAILABLE/activos
4. **Formulario de contacto**: Agregar formulario real con validación
5. **CTA secundarios**: Definir destinos reales para cada botón
6. **Jerarquía informativa**: Mejorar la orden de importancia en cada sección

## Eliminar

1. Mostrar productos "UNAVAILABLE" con botones de "Entrar/Activar"
2. Mezclar servicios de desarrollo con productos SaaS en listas mismas
3. Precios ficticios o sin fuente comercial central
4. Enlaces a dominios que no tienen implementación verificada
5. Contenido duplicado entre Moderno Tech y Factory (cuando se implemente)
# AUDITORÍA DE MODERNO FACTORY

## Determinación actual

### Estado: No implementado

- **Dominio `factory.moderno.com.ar`**: No registrado/encontrado en el repositorio
- **Landing/specialized page**: No existe
- **Repositorio dedicado**: No encontrado
- **Identidad visual propia**: No definida

### Conformidad con la especificación:

Según la Sección 4.1 del especificación:
> "factory.moderno.com.ar debe funcionar como página especializada en desarrollo de software y servicios tecnológicos, siempre que la auditoría confirme que corresponde implementar ese dominio como unidad comercial independiente."

Dado que actualmente no existe, la especificación propone: "Si todavía no existe una implementación funcional,proponer su estructura y documentar qué información falta para publicarla."

## Hallazgos técnicos

### No hay evidencia en el códigobase de:

1. Dominio `factory.moderno.com.ar` apuntando a cualquier servicio
2. Rutas o componentes asociados a "factory"
3. Servicios o productos específicos bajo marca Factory
4. Integraciones con Moderno Pay o ID bajo esa marca

### Lo que SÍ existe que podría ser la base:

El ecosistema admin (`apps/admin`) ya tiene estructura para:
- Servicios profesionales (SERVICIOS_ECOSISTEMA array)
- Modalidades de desarrollo (sección 7 del especificación)
- Catálogo de productos (PRODUCTS_REGISTRY)

Pero están diseñidos para el panel admin/usuario, no para una página pública de fábrica.

## Propuesta de estructura para Moderno Factory

### Página `factory.moderno.com.ar` debería incluir:

#### 1. Hero / Propuesta de valor
- Desarrollo de software a medida
- Servicios tecnológicos integrales
- Llamado a la acción: "Consultar proyecto" o "Hablar sobre tu idea"

#### 2. Sección de Modalidades de Desarrollo (Sección 7 del especificación)
- **Desarrollo a medida**: Desde relevamiento hasta implementación
- **Desarrollo híbrido**: Base existente + adaptación
- **Soluciones prediseñadas**: Productos propios disponibles

#### 3. Servicios Profesionales (Sección 8 del especificación)
- Desarrollo de software (web, enterprise, APIs)
- Inteligencia artificial (agentes, automatización)
- Automatización e integraciones
- Infraestructura y Cloud
- Diseño y desarrollo web
- Consultoría y asesoramiento tecnológico

#### 4. Ecosistema de productos
- Resumen rápido de Moderno Access, Cloud, Play, Pay, ID
- Enlaces a sus dominios respectivos
- No duplicar información completa, solo resumen

#### 5. CTA principal
- "Conversar sobre tu proyecto"
- "Solicitar cotización"
- Enlace a formulario de contacto

## Información faltante para publicar

1. Definir si Factory será una división comercial independiente
2. Determinar qué servicios Factory ofrecen que sean distintos de la oferta general
3. Definir estructura de precios/cotizaciones (si difieren de Moderno Pay)
4. Crear dominio y repositorio asociado
5. Definir identidad visual propia o hija de la marca madre
6. Documentar integraciones con Moderno ID y Moderno Pay
7. Definir procesos comerciales propios (si los hay)

## Próximos pasos (Fase B - Arquitectura y planificación)

1. Decidir si implementar factory.moderno.com.ar como página estática dentro del sitio actual o como dominio separado
2. Definir el organigrama de contenidos: qué va en factory vs qué va en moderno.com.ar vs qué va en product pages
3. Diseñar la estructura de navegación que conecte institucional/factory/productos
4. Definir qué servicios reales se ofrecerán bajo la marca Factory
5. Diseñar el flujo de consulta/cotización
# PLAN DE IMPLEMENTACIÓN

## Fase A — Auditoría (ENTREGABLES ENTREGADOS ✅)

**Estado**: Completa. Entregados:
- AUDITORIA_ECOSISTEMA_MODERNO.md
- AUDITORIA_LANDING_ACTUAL.md
- AUDITORIA_MODERNO_FACTORY.md
- INVENTARIO_PRODUCTOS_REALES.md

**Próxima fase**: B

## Fase B — Arquitectura y planificación (POR EJECUTAR)

### OBjetivo: Definir la arquitectura final y el plan de implementación

### 1. Arquitectura de información confirmar

Definir estructura definitiva:

```
moderno.com.ar (institucional)
│
├── Hero principal
│   └── CTA(s) a explorar productos/servicios
│
├── Sección Modalidades
│   ├── Desarrollo a medida
│   ├── Desarrollo híbrido
│   └── Soluciones prediseñadas
│
├── Sección Servicios
│   ├── Desarrollo de software
│   ├── Inteligencia artificial
│   ├── Automatización e integraciones
│   ├── Infraestructura y Cloud
│   ├── Diseño y desarrollo web
│   └── Consultoría y asesoramiento
│
├── Sección Productos
│   ├── Moderno Access (access.moderno.com.ar)
│   ├── Moderno Play (play.moderno.com.ar)
│   ├── Hosting Premium (hosting.moderno.com.ar)
│   ├── Mercatto (mercatto.moderno.com.ar)
│   └── Academia Online (academy.moderno.com.ar)
│
├── Sección Tecnologías
│   ├── TipoScript, Next.js 19, React 19.2
│   ├── Tailwind CSS, Supabase
│   ├── Next.js Image, design-tokens
│   └── (solo tecnologías con evidencia)
│
├── Sección Portfolio/Proyectos
│   ├── Productos propios (no como "clientes")
│   ├── Casos de implementación real (si autorizan)
│   └── Solo proyectos verificables
│
├── Proceso de trabajo
│   Consultoría inicial → Relevamiento → Alcance → Propuesta
│   → Diseño → Desarrollo → Pruebas → Implementación → Mantenimiento
│
├── Contacto y captura comercial
│   Formulario con campos reales
   │   CTA a Moderno Pay / consulta
│
└── Footer
    ├── Enlaces legales
    ├── Redes sociales
    ├── GitHub Moderno Tech
    ├── Moderno ID link
    └── Moderno Pay link
```

### 2. Separación contenido confirmar

**moderno.com.ar**: Contenido institucional, producto resumen, modalidades introducción, servicios overview.

**factory.moderno.com.ar** (cuando se implemente): Desarrollo a profundidad, servicios técnicos detallados, flujos de cotización, caso de uso de fábrica.

**Product pages** (access, play, etc.): Información específica del producto, estado en tiempo real, CTA a subdominio.

### 3. Mapa de navegación definitivo

Ver MAPA_DE_NAVEGACION.md (por crear o integrar en este documento).

### 4. Catálogo de servicios (confirmar qué se muestra)

Sólo mostrar:
- ✅ Productos disponibles (6 verificados)
- ✅ Servicios profesionales con evidencia
- ❌ Productos "UNAVAILABLE" con CTA
- ❌ Precios sin fuente Moderno Pay
- ❌ Funcionalidades en desarrollo como operativas

### 5. Plan de implementación por fases

#### FASE C — Diseño

**Entregables**:
- Hero principal diseño y desarrollo
- Navegación principal (desktop y móvil)
- Sección de modalidades de desarrollo
- Sección de servicios profesionales
- Fichas de productos disponibles
- Sección de tecnologías
- Portfolio de proyectos (solo reales)
- Sección proceso de trabajo
- Formulario de contacto con validación
- Footer consistente

**Restricciones**:
- No usar información ficticia para completar diseño
- Aproveitar componentes existentes (@moderno/ui, @moderno/config)
- Mantener consistencia visual con design-tokens.css
- Preservar rutas y estructura Next.js actual
- No romper funcionalidades existentes

#### FASE D — Implementación

**Actividades**:
1. Reutilizar componentes existentes del paquete @moderno/ui
   - Button, Card, ProductCard, PricingCard, Modal, Sidebar, Navbar, etc.
   
2. Crear nuevos componentes solo cuando sea estrictamente necesario
   - Hero principal (puede reutilizarse con nuevos datos)
   - Sección de modalidades (nueva o adaptada)
   - Formulario de contacto (adaptar o crear)
   - Página de factory (si se decide implementar)

3. Mantener consistencia visual
   - Usar variables CSS de design-tokens.css
   - Mismo sistema de colores, tipografía, radiuses
   - Animaciones sutiles y funcionales
   - Respeto prefers-reduced-motion

4. Preservar rutas existentes
   - next.config.ts sin cambios drásticos
   - Mantener app router structure
   - No renombrar rutas sin causa técnica

5. Mantener compatibilidad
   - TypeScript types actualizados
   - Tailwind classes compatibles
   - Supabase central sin migraciones breaking

6. Documentar dependencias nuevas
   - Si se añade nuevo paquete, documentar razón
   - Verificar que no haya alternativas existentes

#### FASE E — QA

**Ejecutar**:
- [ ] Build: `next build` o `turbo build`
- [ ] Lint: `eslint` sobre todos los archivos modificados/creados
- [ ] Typecheck: `tsc` - tipos consistentes
- [ ] Pruebas automatizadas: Ejecutar suite existente si hay
- [ ] Pruebas de navegación: Verificar todas las rutas
- [ ] Pruebas funcionales: Checklist sección 18 (navegación, productos, servicios, contacto, responsive)
- [ ] Pruebas responsive: Mínimo 10 viewports (320, 360, 375, 390, 430, 768, 1024, 1280, 1440, 1920)
- [ ] Auditoría SEO: Meta tags, Open Graph, canonical, sitemap
- [ ] Auditoría accesibilidad: Contraste, focus visible, labels, ARIA
- [ ] Auditoría rendimiento: Core Web Vitals, Lighthouse
- [ ] Inspección de consola: Errores JavaScript, warnings
- [ ] Verificación de enlaces: Todos los href deben ser válidos

**Comparar resultados con estado inicial**:
- Qué funcionaba antes y sigue funcionando
- Qué se modificó y si mejoró o empeoró
- Errores nuevos vs preexistentes (documentar ambos, no ocultar)

#### FASE F — Revisión final

**Entregar informe con**:

1. **Qué se modificó**:
   - Lista de archivos editados o creados
   - Componentes redesignados
   - Nuevas secciones agregadas
   - Cambios de estructura

2. **Qué se agregó**:
   - Nuevas páginas o secciones
   - Componentes nuevos
   - Funcionalidades nuevas (solo verificadas)
   - Integraciones documentadas (no financieras aún)

3. **Qué se eliminó**:
   - Componentes obsoletos
   - Datos ficticios removidos
   - Código no utilizado
   - Enlaces a dominios inexistentes

4. **Qué se conservó**:
   - Arquitectura existente
   - Componentes reutilizables válidos
   - Diseño tokens preservados
   - Funcionalidades comprobadas

5. **Qué funciona**:
   - Lista verificada de funcionalidades
   - Rutas navegables
   - Formularios validados
   - responsive en viewports testeados

6. **Qué no funciona**:
   - Errores identificados
   - Fallas de diseño
   - Enlaces rotos
   - Problemas de acceso

7. **Qué quedó pendiente**:
   - Información por validar con usuario
   - Autorizaciones pendientes
   - Mejoras para Future

8. **Qué requiere información del usuario**:
   - Datos comerciales de Moderno Pay
   - Precios y planes actualizados
   - Contactos telefónicos/email reales
   - Testimonios si autorizan

9. **Qué requiere autorización**:
   - Modificaciones a producción
   - Cambios en precios/cobros
   - Nuevas dependencias o servicios
   - Despliegue a producción

10. **Qué riesgos permanecen**:
    - Técnicos (pendientes de test)
    - Comerciales (precios por definir)
    - de reputación (claims sin verificar)

11. **Resultados verificables**:
    - Build: éxito/fallo
    - Lint: advertencias/errores
    - Typecheck: consistencia
    - Pruebas: pass/fail en casos críticos

**No hacer commit, push ni deploy hasta recibir autorización expresa**.

## 13. Checklist de go-live (solo si se autoriza)

- [ ] Todos los criterios de aceptación verificados
- [ ] Informes de QA aprobados
- [ ] Autorización expresa para producción
- [ ] Backups pre-deploy realizados
- [ ] Monitoreo configurado
- [ ] Rollback plan definido
- [ ] Soporte informado de cambios
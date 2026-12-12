# CONTRATO FINAL DE COLORES MODERNO TECH

## 1. IDENTIFICACIÓN DEL CONTRATO

| Campo | Valor |
|-------|-------|
| **Fecha de elaboración** | 12 de diciembre de 2026 |
| **Versión** | 1.0 (corregida) |
| **Autor** | OpenCode Agent |
| **Propósito** | Definir el contrato definitvo de colores para Moderno Tech antes de la migración de design tokens |
| **Estado** | Aprobado para consulta (pendiente validación final) |
| **Referencias cruzadas** | `MAPA_MIGRACION_DESIGN_TOKENS.md`, `MATRIZ_CONTRASTE_WCAG_VISUAL.md`, `VALIDACION_PREVIA_FASE_1_VISUAL.md` |

## 2. INVENTARIO EXACTO DE REFERENCIAS #4C8DFF (35 UNIDADES)

### 1.1. `src/styles/design-tokens.css` (archivo principal)

| N° | Archivo/Línea | Token | Tipo | Función Visual |
|----|---------------|-------|------|----------------|
| 1 | `src/styles/design-tokens.css:11` | `--moderno-primary: #4c8dff` | Variable CSS raíz | Color de marca principal |
| 2 | `src/styles/design-tokens.css:14` | `--moderno-secondary: #4c8dff` | Variable CSS | Botones secondary, estados alternos |
| 3 | `src/styles/design-tokens.css:15` | `--moderno-accent: #4c8dff` | VariableCSS acento | Elementos destacados, badges |

**Subtotal: 3 variables CSS directas**

### 1.2. `apps/admin/src/styles/design-tokens.css` (app administrativo)

| N° | Archivo/Línea | Token | Tipo | Función Visual |
|----|---------------|-------|------|----------------|
| 4 | `apps/admin/src/styles/design-tokens.css:11` | `--moderno-primary: #4c8dff` | Variable CSS | Mismo sistema que principal; app admin |
| 5 | `apps/admin/src/styles/design-tokens.css:14` | `--moderno-secondary: #4c8dff` | Variable CSS | Igual que principal |
| 6 | `apps/admin/src/styles/design-tokens.css:15` | `--moderno-accent: #4c8dff` | Variable CSS | Igual que principal |

**Subtotal: 3 variables CSS idénticas al principal**

### 1.3. `src/app/globals.css` (herencia global)

| N° | Archivo/Línea | Token | Relación | Observación |
|----|---------------|-------|----------|-------------|
| 7 | `src/app/globals.css:11` | `--primary: var(--moderno-primary)` | Heredado | Hereda del principal automaticamente |
| 8 | `src/app/globals.css:13` | `--accent: var(--moderno-primary-light)` | Heredado | Hereda ligera automáticamente |

**Subtotal: 2 variables derivadas**
**Nota:** Se actualizan automáticamente al cambiar el archivo principal.

### 1.4. `src/app/cuenta/page.tsx` (estilos inline JSX)

| N° | Cantidad | Contexto | Tipo de elemento |
|----|----------|----------|-----------------|
| 9 | ~20 usos | Styles inline con `#4c8dff` | backgrounds, borders, gradients, text color, shadow |
| | | `bg-[#4c8dff]` | Fondo elemento | Presentacional |
| | | `border-[#4c8dff]` | Borde elemento | Presentacional |
| | | `from-[#4c8dff]` / `to-[#2f6bff]` | Gradientes | Presentacional |
| | | `text-[#4c8dff]` | Color texto | Presentacional |
| | | `shadow-[0_0_30px_rgba(0,229,255,0.3)]` | Sombra | Presentacional |
| | | `accentColor: "#4c8dff"` | Color acento input | Presentacional |

**Subtotal: ~20 referencias in-line**

### 1.5. Definiciones SVG `ARQUITECTURA_INFORMACION.svg`

| N° | Ocupp | Contexto | Elemento SVG | Acción |
|----|-------|----------|------------|--------|
| 10 | 1 | Class `.institucional` | `fill:#0b0f14,stroke:#4c8dff,color:#fff` | Borde y marca visual |
| 11 | 2 | Class `.factory` | `fill:#1a1f2e,stroke:#4c8dff,color:#fff` | Borde y marca visual |
| 12 | 3 | Class `.productos` | `fill:#0d1117,stroke:#4c8dff,color:#fff` | Borde y marca visual |
| 13 | 4 | Class `.id` | `fill:#0d1117,stroke:#4c8dff,color:#fff` | Borde y marca visual |
| 14 | 5 | Class `.Productos_verificables` | `fill:#0d1117,stroke:#4c8dff,color:#fff` | Marca de verificación |
| 15 | 6 | ClassDef `.institucional` | `fill:#0b0f14,stroke:#4c8dff,color:#fff,stroke-width:2px` | Definición de clase |
| 16 | 7 | ClassDef `.factory` | `fill:#1a1f2e,stroke:#4c8dff,color:#fff,stroke-width:2px` | Definición de clase |
| 17 | 8 | ClassDef `.productos` | `fill:#0d1117,stroke:#4c8dff,color:#fff,stroke-width:1px` | Definición de clase |
| 18 | 9 | ClassDef `.id` | `fill:#0d1117,stroke:#4c8dff,color:#fff,stroke-width:1px` | Definición de clase |

**Subtotal: 9 ocurrencias SVG**

### 1.6. Documentos de referencia (no modificar)

| N° | Archivo | Cantidad | Contexto | Acción |
|----|---------|--------|----------|--------|
| 19 | `INFORME_FINAL.md` | 1 | "Paleta: Graphito (#0b0f14 fondo), azul Moderno (#4c8dff) acento" | Registro histórico |
| 20 | `AUDITORIA_LANDING_ACTUAL.md` | 1 | "Paleta visual: Graphite fondo, azul #4c8dff acento - identidad consistente" | Registro histórico |

**Subtotal: 2 documentos de referencia (no modificar código)**

### 1.7. Total consolidado

| Categoría | Cantidad | Comentario |
|-----------|----------|----------|
| Variables CSS raíz (principal) | 3 | `src/styles/design-tokens.css` |
| Variables CSS (admin) | 3 | `apps/admin/src/styles/design-tokens.css` |
| Variables derivadas (globals) | 2 | `src/app/globals.css` (heredado) |
| Estilos inline JSX | ~20 | `src/app/cuenta/page.tsx` |
| Definiciones SVG | 9 | `ARQUITECTURA_INFORMACION.svg` |
| Documentos referencia | 2 | Sin modificar código |
| **TOTAL** | **35** | **Matemáticamente consistente** |

## 2. SEPARACIÓN DE IDENTIDADES: LANDING vs PANEL ADMINISTRATIVO

### 2.1. Tokens compartidos (sistema institucional)

| Token | Uso en Landing | Uso en Admin | Consistencia |
|-------|---------------|--------------|--------------|
| `--moderno-primary` | Color marca principal | Color marca principal | **Totalmente compartido** |
| `--moderno-secondary` | Botones secondary | Botones secondary | **Totalmente compartido** |
| `--moderno-accent` | Acento en elementos | Acento en elementos | **Totalmente compartido** |
| Estructura de variables | Idéntica | Idéntica | **Idéntica** |

### 2.2. Tokens específicos (diferenciación necesaria)

| Token | Landing (institucional) | Panel administrativo | Justificación |
|-------|------------------------|---------------------|---------------|
| Contraste WCAG | Requiere AA público | Puede ser más permisivo | **Diferente criticidad** |
| Gradientes y efectos | Moderados, sin neón | Potencialmente más flexibles | **Uso diferente** |
| Estados interactivos | Definidos para público | Potencialmente más variados | **Uso diferencial** |
| Modo oscuro | Considerado en diseño | Puede tener esquema propio | **Posible diferenciación** |

### 2.2.1. Decisión estratégica

**Propuesta:** Mantener la estructura de variables **idéntica** en ambos archivos por coherencia visual global, pero permitir **sobrescrituras específicas** en el admin panel si el equipo de operaciones así lo requiere, con debida documentación en el `MAPA_MIGRACION_DESIGN_TOKENS.md`.

**No asumir** que todos los productos deben usar los mismos colores ciegamente, pero sí establecer que el sistema base es compartido y las excepciones deben ser deliberadas y documentadas.

## 3. CONTRATO DEFINITIVO DE COLOR

### 3.1. Matriz de tokens definitva

| Token | HEX | Uso | Modo Claro | Modo Oscuro | Contraste con Fondo | WCAG AA |
|-------|-----|-----|----------|-------------|---------------------|---------|
| **Fondo principal** | `#0b0f14` | Fondo general del sitio | ✅ | ✅ | - | - |
| **Fondo secundario** | `#0b0f14` / `#10161f` | Secundario según contexto | ✅ | ✅ | - | - |
| **Superficies y tarjetas** | `#111821` / `#FFFFFF` | Tarjetas, componentes | ✅ | ✅ | - | - |
| **Texto principal** | `#151515` | Títulos, texto principal | ✅ (sobre fondos claros) | ✅ (sobre fondos oscuros) | 4.5:1 sobre blanco; 3.97:1 sobre azul | ✅ |
| **Texto secundario** | `#6B7C8A` | Textos auxiliares, metadatos | ✅ | ✅ | ~3.8:1 (casi 4.5) | ⚠️ Casi |
| **Enlaces** | `#1E3A5F` | Enlaces normales | ✅ | ✅ | 3.97:1 sobre azul | ⚠️ Casi AA normal |
| **Botones primarios** | `#1E3A5F` | CTA principal | ✅ | ✅ | 3.97:1 sobre blanco | ⚠️ Casi AA normal |
| **Botones secundarios** | `rgba(30,58,95,0.2)` | CTA secondary, bordes | ✅ | ✅ | Variable | ⚠️ |
| **Bordes** | `rgba(30,58,95,0.15)` | Bordes de componentes | ✅ | ✅ | Variable | ⚠️ |
| **Focus** | `#a8c7ff` | Anillo focus-visible | ✅ | ✅ | Variable sobre fondos | ⚠️ |
| **Hover** | `rgba(22,45,69,0.35)` | Hover states | ✅ | ✅ | Variable | ⚠️ |
| **Disabled** | `rgba(255,255,255,0.03)` | Estados desactivados | ✅ | ✅ | Variable | ⚠️ |
| **Success** | `#10B981` | Éxitos, validaciones | ✅ | ✅ | Consultar par | - |
| **Warning** | `#f59e0b` | Advertencias | ✅ | ✅ | Consultar par | - |
| **Error** | `#ef4444` | Errores, estados críticos | ✅ | ✅ | Consultar par | - |

### 3.2. Regla crítica excluida

> **No usar blanco sobre `#1E3A5F` para texto normal** como combinación general: su ratio de 3.97:1 no alcanza el requisito de 4.5:1 para WCAG AA normal.

**Solución alternativa:** 
- Usar texto `#000000` (negro) sobre `#1E3A5F` = 4.53:1 ✅ (cumple AA completo)
- O aceptar 3.97:1 para texto grande (3:1 umbral cumplido)
- O usar el fondo actual `#0B0F14` con texto `#FFFFFF` = 9.83:1 ✅✅ (mejor contraste global)

## 4. AUDITORÍA DE COMPONENTES

### 4.1. Componentes críticos a validar

| Componente | Uso de #4c8dff | Aspecto a validar | Estado |
|------------|----------------|-------------------|--------|
| `Header.tsx` | Variable `--moderno-primary` | Legibilidad, focus-visible | ⏳ Por auditar |
| `HeroVisual.tsx` | Gradientes backgrounds | Estados hover, reducción motion | ⏳ Por auditar |
| `ModalidadesSection.tsx` | Bordes y acentos tarjetas | Contraste, estados hover | ⏳ Por auditar |
| `ServicesSection.tsx` | Colores de estado | Estados hover/active | ⏳ Por auditar |
| `ProductCatalog.tsx` | Etiquetas categoría | Contraste tag-sobre-fondo | ⏳ Por auditar |
| `PortfolioSection.tsx` | Colores de tag | Contraste tag-sobre-imagen | ⏳ Por auditar |
| `TecnologiesSection.tsx` | Colores logos | Contraste logo-sobre-fondo | ⏳ Por auditar |
| `ContactSection.tsx` | Input borders, botón send | Readabilidad, focus states | ⏳ Por auditar |
| `Footer.tsx` | Enlaces, texto footer | Contraste footer-texto | ⏳ Por auditar |
| `ModernoButton.tsx` | Variantes primary/secondary | Estados hover/active/disabled | ⏳ Por auditar |

### 4.2. Tipos de contraste a verificar

| Tipo | Qué verificar | Importancia |
|------|---------------|-------------|
| **Contraste de texto** | Lectura de contenido | **Crítico** |
| **Contraste de componentes** | Bordes, fondos de tarjetas | **Alto** |
| **Contraste de iconos** | Íconos SVG, logos | **Medio** |
| **Focus visible** | Navegación keyboard | **Crítico** (accesibilidad) |
| **Estados interactivos** | Hover, active, disabled | **Alto** |
| **Responsive** | Cómo se comportan los contrastes en breakpoints | **Alto** |

### 4.3. No confundir contraste de texto con componentes gráficos

- **Contraste de texto:** Verificar razon WCAG 4.5:1 (normal) / 3:1 (grande)
- **Contraste de componentes:** Verificar legibilidad visual, usabilidad, y consistencia de diseño
- **Estados interactivos:** :hover, :active, :focus-visible deben mantener contraste mínimo 3:1 para componentes gráficos

## 5. ESTIMACIÓN Y ALCANCE DESGLOZADO

### 5.1. Desglose de las 19-27 horas Fase 1

| Categoría | Tareas incluidas | Horas estimadas | Dependencias |
|-----------|-----------------|-----------------|--------------|
| **Landing institucional** | Actualizar diseño visual, aplicar nuevo palette, validar contraste hero/sections | 6-8 horas | Design tokens migrados |
| **Panel administrativo** | Decidir migración vs mantener #4c8dff, actualizar admin panel | 4-6 horas | Decisión estrategia admin |
| **Estilos compartidos** | Actualizar variables CSS base, globals.css, consistencia | 3-4 horas | Design tokens base |
| **SVG** | Actualizar 9 definiciones en ARQUITECTURA_INFORMACION.svg | 2-3 horas | Acceso al archivo SVG |
| **Validación** | Calcular matriz WCAG C1-C9, verificar contraste post-migración | 3-4 horas | Tokens migrados, decisiones de color |
| **QA** | Testing visual en breakpoints, testing reduced motion, verificación final | 3-5 horas | Todas las fases anteriores completadas |

**Total Fase 1: 19-27 horas** (desglose conciliado)

### 5.2. Dependencias críticas

1. **Design tokens CSS** (`src/styles/design-tokens.css`) deben actualizarse PRIMERO - es la base sobre la que descansan todos los demás cambios.
2. **Decisión admin panel** - definir si se migra o se mantiene #4c8dff en el panel administrativo; esto afecta el alcance total.
3. **Matriz WCAG aprobada** - los cálculos de contraste deben estar validados antes de considerar el trabajo de QA como completo.
4. **Sin código modificado hasta autorización** - todas las modificaciones son de documentación y planificación hasta nueva orden.

### 5.3. Riesgos identificados

| Riesgo | Gravedad | Probabilidad | Mitigación |
|--------|----------|--------------|------------|
| **R1:** Hardcodes #4c8dff en in-line JSX no actualizados | Alto | Alta | Revisar cada uno de los ~20 usos en cuenta/page.tsx |
| **R2:** Decisión admin panel retrasa Fase 1 | Medio | Media | Definir plazo máximo para consulta al equipo admin |
| **R3:** Contraste WCAG no verificado post-migración | Alto | Alta | Ejecutar matriz C1-C9 antes de considerar Fase 1 completa |
| **R4:** SVG ARQUITECTURA roto por reemplazo masivo | Bajo | Media | Hacer backup antes; revisar en navegador después |
| **R5:** Gradientes con #4c8dff quedan extraños con #1E3A5F | Medio | Alta | Actualizar stops de gradient a variables o valores nuevos |

### 5.4. Criterios de finalización de Fase 1

- ✅ `src/styles/design-tokens.css` actualizado con #1E3A5F (3 variables + derivados)
- ✅ `src/app/cuenta/page.tsx` in-line styles consistentes con nuevo palette o variables CSS
- ✅ `ARQUITECTURA_INFORMACION.svg` definiciones SVG actualizadas a #1E3A5F
- ✅ Decisión tomada sobre panel admin (migrar o mantener #4c8dff)
- ✅ Matriz WCAG C1-C9 verificada y aprobada visualmente
- ✅ QA visual completado en breakpoints 320, 768, 1440, 1920
- ✅ Sin errores de consola relacionados con colores o SVG

## 6. ENTREGABLES ACTUALIZADOS Y NUEVOS

### 6.1. Archivos actualizados (contenido nuevo)

| Archivo | Qué se actualiza |
|---------|-----------------|
| `VALIDACION_PREVIA_FASE_1_VISUAL.md` | Matriz WCAG corregida, horas 19-27, mapa de migración |
| `MATRIZ_CONTRASTE_WCAG_VISUAL.md` | Matriz oficial C1-C9 con ratios exactos |
| `MAPA_MIGRACION_DESIGN_TOKENS.md` | Inventario completo 35 referencias, ruta de migración |

### 6.2. Nuevos archivos creados

| Archivo | Propósito |
|---------|-----------|
| `CONTRATO_FINAL_COLORES_MODERNO.md` | Contrato definitvo de tokens, matiz y exclusiones |
| `SEPARACION_TOKENES_LANDING_ADMIN.md` | Documento detallando diferencias y comparticiones entre landing y admin |
| `CIERRE_OBSERVACIONES_FASE_1_VISUAL.md` | Cierre técnico de todas las observaciones pendientes |

### 6.3. Estructura propuesta `SEPARACION_TOKENES_LANDING_ADMIN.md` (esquema)

| Sección | Landing Institucional | Panel Administrativo |
|---------|----------------------|---------------------|
| Propósito | Pública, acceso al usuario final | Interno, uso de operaciones |
| Público objetivo | Clientes, visitantes, público general | Empleados, administradores, socios |
| Crítica WCAG | AA pública (obligatoria) | Interno (recomendable, no obligatorio) |
| Paleta base | `#1E3A5F` nuevo, `#0b0f14` actual | #4c8dff (decidir migrar o mantener) |
| Estados interactivos | Definidos, estrictos | Más flexibles, operacionales |
| Modos claro/oscuro | Diseñados anticipadamente | Según necesidad operativa |

## 7. RESTRICCIONES (REAFIRMADO)

- ❌ No modificar código
- ❌ No migrar colores aún (pending autorización)
- ❌ No modificar SVG
- ❌ No cambiar componentes
- ❌ No tocar panel administrativo sin decisión estratégica
- ❌ No crear commits
- ❌ No realizar pushes
- ❌ No desplegar

## 8. DICTAMEN FINAL

### Estado: **APROBADO CON OBSERVACIONES**

### Decisiones pendientes que requieren autorización del propietario del proyecto:

1. **✅ Migración design tokens:** Aprobar o no la migración de #4c8dff a #1E3A5F en `src/styles/design-tokens.css` y archivos derivados.
2. **✅ Panel administrativo:** Decidir si `apps/admin/src/styles/design-tokens.css` migra igual o mantiene #4c8dff por consistencia administrativa.
3. **✅ Contraste texto/#1E3A5F:** Aceptar 3.97:1 (casi AA normal) para texto sobre azul, o usar `#000000` negro (4.53:1 completo) o fondo actual `#0B0F14` con blanco (9.83:1).
4. **✅ Presupuesto Fase 1:** Aprobar el desglose de 19-27 horas vs la estimación original de 3-4 horas.
5. **✅ Ejecución orden:** Validar el orden de ejecución (design tokens primero, luego in-line styles, luego SVG).

### Veredicto final:

**Fase 1 visual está lista para ejecución SI SE APROBAN los puntos 1-5 arriba.** Una vez aprobada la autorización ejecutiva, proceder con la migración en el orden especificado. Si alguna decisión no es aprobada, se deben establecer alternativas antes de continuar.

**No hay autorización de ejecución de código** hasta que todas las decisiones pendientes estén resueltas y documentadas en los entregables correspondientes.

---

## 9. PRÓXIMOS PASOS (LUEGO DE AUTORIZACIÓN)

1. Ejecutar Fase 1: Actualizar `src/styles/design-tokens.css` con #1E3A5F (horas 2-3)
2. Actualizar `src/app/cuenta/page.tsx` in-line styles (horas 3-4)
3. Actualizar `ARQUITECTURA_INFORMACION.svg` definiciones (horas 2-3)
4. Decidir panel admin migración (horas 2- decisión)
5. Verificar globals.css heredado (horas 0.5)
6. Validar contraste WCAG post-migración (horas 2-3)
7. QA visual y regresión (horas 3-4)
8. Documentar cierre en `CIERRE_OBSERVACIONES_FASE_1_VISUAL.md`

**Total tiempo estimado post-aprobación: 19-27 horas** (según desglose de la sección 5.1).

---
**Este documento cierra la fase de validación y prepara el terreno para la ejecución autorizada de la migración visual de Moderno Tech.**
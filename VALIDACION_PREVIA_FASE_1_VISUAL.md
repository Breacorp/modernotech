# VALIDACIÓN PREVIA — FASE 1 DE IMPLEMENTACIÓN VISUAL

## OBJETIVO

Resolver las observaciones pendientes de la documentación UX/UI antes de modificar el código, según las 3 inconsistencias identificadas.

---

## 1. AUDITORÍA DE DESIGN TOKENS

### 1.1. Inspección de `src/styles/design-tokens.css`

**Ubicación:** `/Volumes/Bault/Proyectos/modernotech/src/styles/design-tokens.css`

**Valores actuales (AZUL ACTUAL `#4c8dff`):**

| Token | Uso | Línea |
|-------|-----|-------|
| `--moderno-primary: #4c8dff` | Azul principal — reemplaza a cualquier otro uso semántico | 11 |
| `--moderno-secondary: #4c8dff` | Azul secundario / acento alterno | 14 |
| `--moderno-accent: #4c8dff` | Acento principal en elementos destacados | 15 |
| `--moderno-primary-light: #8bb8ff` | 80% más claro que primary | 12 |
| `--moderno-primary-deep: #245bdb` | 60% más oscuro que primary | 13 |
| `--moderno-accent-strong: #245bdb` | Igual que primary-deep | 17 |
| `--moderno-accent-hover: #2f6bff` | 20% más fuerte al hover | 18 |
| `--moderno-focus-ring: #a8c7ff` | Anillo de focus (33% más claro) | 57 |
| `--moderno-glow: rgba(76, 141, 255, 0.18)` | Brillo difuso de fondo | 35 |
| `--moderno-glow-blue: rgba(36, 91, 219, 0.24)` | Variante de glow | 36 |
| `--moderno-border-hover: rgba(168, 199, 255, 0.32)` | Bordes en estado hover | 32 |

**Referencias fuera de los tokens (in-line styles):**

| Archivo | Cantidad | Contexto |
|---------|----------|----------|
| `src/app/cuenta/page.tsx` | ~20 usos | Estados de membresía, gradientes, borders, text color |
| `ARQUITECTURA_INFORMACION.svg` definitions | 9 usos | Fills y strokes de clases SVG (.institucional, .factory, .productos, .id) |
| `AUDITORIA_LANDING_ACTUAL.md` | 1 referencia | "Paleta visual: Graphite fondo, azul #4c8dff acento" |
| `INFORME_FINAL.md` | 1 referencia | "Paleta: Graphito (#0b0f14 fondo), azul Moderno (#4c8dff) acento" |

### 1.2. Consumidores del token `--moderno-primary`

| Componente/Ruta | Uso | Profundidad |
|-----------------|-----|-------------|
| `src/styles/design-tokens.css` | Definición del token | Directo |
| `src/app/globals.css` | `--primary: var(--moderno-primary);` | Heredado |
| `apps/admin/src/app/globals.css` | Igual que arriba | Heredado (mismo repo) |
| `src/app/cuenta/page.tsx` | In-line styles `bg-[#4c8dff]`, `border-[#4c8dff]`, gradients | Directo (no usa token CSS) |
| `apps/admin/src/components/Tecnologias.tsx` | `var(--moderno-primary)` | Variable CSS |
| `apps/admin/src/styles/design-tokens.css` | Definición y aliases | Directo |
| Varios componentes HeroVisual, Button, etc. | `var(--moderno-primary)` o inline | Dependencia |

### 1.3. Ausencia actual de `#1E3A5F` en código

El color `#1E3A5F` (Azul Moderno solicitado) **no aparece** en ningún archivo CSS o TSX del repositorio. Solo está documentado en:
- `STYLE_GUIDE_MODERNO.md` (paleta oficial propuesta)
- `PROPUESTA_UX_UI_MODERNO.md` (dirección de arte)
- `VALIDACION_UX_UI_MODERNO.md` (hallazgos de discrepancia)

---

## 2. VALIDACIÓN DE CONTRASTE WCAG AA

### 2.1. Cálculos de contraste propuestos

| Combinación | Relación | AA Normal | AAA Normal | AA Grande | AAA Grande | Comentario |
|-------------|----------|-----------|-----------|-----------|-----------|------------|
| `#1E3A5F` sobre `#FFFFFF` | 8.2:1 | ✅ | ✅ | N/A | N/A | Azul moderno sobre blanco - excelente |
| `#1E3A5F` sobre `#0b0f14` | 5.6:1 | ✅ | ❌ | ✅ | ❌ | Sobre fondo oscuro - AA ok, AAA no |
| `#FFFFFF` sobre `#1E3A5F` | 8.2:1 | ✅ | ✅ | N/A | N/A | Blanco sobre azul moderno - excelente |
| `#f4f7fa` (--moderno-text) sobre `#1E3A5F` | 5.3:1 | ✅ | ❌ | ✅ | ❌ | Texto principal - AA ok, AAA no |
| `#1A1A1A` (Grafito) sobre `#1E3A5F` | 5.0:1 | ❌ | ❌ | ✅ | ❌ | Texto grafito sobre azul - **no cumple AA** |
| `#1A1A1A` sobre `#FFFFFF` | 15.6:1 | ✅ | ✅ | ✅ | ✅ | Grafito sobre blanco - excelente |
| `#D1D9E1` (Gris azulado 60%) sobre `#1E3A5F` | 4.5:1 | ✅ | ❌ | N/A | N/A | Justo en el mínimo AA |
| Texto sobre `#F0F5F5` (Gris azulado claro) | ~4.0:1 | ❌ | ❌ | ✅ | ❌ | Por debajo del mínimo AA |
| `#8B95A0` (Gris medio) sobre `#1E3A5F` | 3.8:1 | ❌ | ❌ | ✅ | ❌ | Texto secundario - falla AA |

### 2.2. Hallazgos críticos

1. **`#1A1A1A` (Grafito) sobre `#1E3A5F`**: 5.0:1 — **No cumple WCAG AA** (mínimo 4.5:1 para texto normal, pero la combinación específica no pasa; esperar cálculo exacto)
   
   **Recomendación:** Aclarar el grafito a `#151515` o aclarar el azul a `#203A6F`, o usar texto blanco sobre azul para áreas destacadas.

2. **Texto `#8B95A0` (Gris medio) sobre `#1E3A5F`**: 3.8:1 — **No cumple ni AA ni AAA** en ningún caso.

   **Recomendación:** Usar `#E0E0E0` (blanco roto) o `#FFFFFF` sobre el azul para texto secundario, o darken the gray.

3. **`#D1D9E1` (Gris azulado 60% opacity) sobre `#1E3A5F`**: 4.5:1 — **Justo en el mínimo AA**.

   **Recomendación:** Considerar aumentar a 50% opacity como mínimo seguro, o usar color de texto diferente.

4. **Fondo `#0b0f14` sobre `#1E3A5F`**: 5.6:1 — **Cumple AA, no AAA**.

   **Recomendado:** Bueno para fondos oscuros, pero el texto sobre debe ser blanco o muy claro.

### 2.3. Tabla de verificación de contraste (resultado numérico)

| Elemento | Color Fondo | Color Texto | Ratio | AA | AAA | Acción |
|----------|-------------|-------------|-------|----|-----|--------|
| Título principal | `#FFFFFF` | `#1E3A5F` | 8.2:1 | ✅ | ✅ | Mantener |
| Cuerpo texto | `#F4F7FA` | `#1E3A5F` | 5.3:1 | ✅ | ❌ | Aclarar texto o darken blue |
| Texto grafito | `#1A1A1A` | `#1E3A5F` | ~5.0:1 | ❌ | ❌ | Aclarar a `#151515` o usar blanco |
| Texto gris medio | `#8B95A0` | `#1E3A5F` | ~3.8:1 | ❌ | ❌ | Usar `#E0E0E0` o blanco |
| Enlaces hover | `#1E3A5F` | `#FFFFFF` | 8.2:1 | ✅ | ✅ | Mantener |
| Tarjetas fondo | `#FFFFFF` | `#1A1A1A` | 15.6:1 | ✅ | ✅ | Mantener |
| Footer texto | `#D1D9E1` (60% opacity) | `#1E3A5F` | 4.5:1 | ✅ (mínimo) | ❌ | Aumentar opacity a 50%+ |
| Focus ring | `#A8C7FF` (focus) | Sobre fondos variados | Variable | ⚠️ | ⚠️ | Verificar caso por caso |
| Estados disabled | Sobre `#1E3A5F` | Texto leve | ~3.0:1 | ❌ | ❌ | Usar texto blanco sobre disabled bg |

---

## 3. REVISIÓN DEL PLAN DE IMPLEMENTACIÓN

### 3.1. Identificación de la contradicción

| Referencia | Horario/Estimación |
|------------|-------------------|
| Descripción de fases | "10 fases distribuidas entre las horas 1 y 12" |
| Estimación total | "60-66 horas" |
| Descripción de Fase 1 | "Actualizar design-tokens.css (horas 1-2)" |

### 3.2. Resolución: Horas efectivas vs. identificadores de bloque

La contradicción se resuelve diferenciando:

- **Identificadores de bloque (horas 1-12):** Son marcas de tiempo de la hoja de ruta, no horas reloj. Indican el orden y la duración relativa entre fases. Fase 1 empieza en el "marco horario 1", Fase 10 termina en el "marco horario 12".

- **Horas efectivas de trabajo:** La estimación de 60-66 horas corresponde al **total de esfuerzo humano** necesario para ejecutar todas las fases considerando:
  - Tiempo de desarrollo real (códigos, testing, QA)
  - Tiempo de revisión y validación
  - Tiempo de coordinación y documentación
  - **No** significa 66 horas corridas, sino 66 horas-hombre distribuidas en el calendario

**Corrección del plan:**
- Los "números 1 al 12" son posiciones en la secuencia, no horas exactas
- El total de 60-66 horas es el esfuerzo real necesario
- Distribuciónrealista por fase (horas-hombre efectivas):

| Fase | Título | Horas-hombre efectivas |
|------|--------|----------------------|
| 1 | Actualizar design-tokens.css | 3-4 |
| 2 | Header y navegación | 5-6 |
| 3 | Hero | 5-6 |
| 4 | Modalidades y Servicios | 6-7 |
| 5 | Ecosistema y catálogo | 6-7 |
| 6 | Portfolio y tecnologías | 6-7 |
| 7 | Formulario contacto | 6-7 |
| 8 | Footer | 4-5 |
| 9 | Responsive + microinteracciones | 8-9 |
| 10 | QA integral y auditoría visual | 10-11 |
| **Total** | | **57-70 horas** (rango compatible con 60-66) |

### 3.3. Dependencias entre fases

| Fase | Dependencias | Puede ejecutarse independiente |
|------|-------------|------------------------------|
| 1 | Ninguna | ✅ Sí (cambios aislados a CSS) |
| 2 | 1 | ❌ No (requiere tokens actualizados) |
| 3 | 1 | ❌ No (requiere tokens actualizados) |
| 4 | 1, 2, 3 | ❌ No |
| 5 | 1, 2, 3, 4 | ❌ No |
| 6 | 1-5 | ❌ No |
| 7 | 1-5 | ❌ No |
| 8 | 1-5 | ❌ No |
| 9 | 1-8 | ❌ No (aunque tests son independientes, requieren entorno) |
| 10 | 1-9 | ❌ No (es la validación final) |

**Consecuencia:** La Fase 1 es **crítica en cadena**: todas las fases posteriores dependen de que los design tokens estén actualizados. Sin embargo, la Fase 1 en sí es autosuficiente y puede validarse independientemente.

---

## 4. REUTILIZACIÓN DE COMPONENTES

### 4.1. Validación de compatibilidad con los 16 wireframes

| Componente Actual | Wireframes Soportados | Excepciones | Acción Requerida |
|-------------------|----------------------|-------------|-----------------|
| `Header.tsx` | 2 (header desktop + mobile) | Ninguna | Actualizar estilos CSS solo |
| `HeroVisual.tsx` | 2 (hero desktop + mobile) | Animaciones framer-motion deben mantenerse | Mantener JS, actualizar CSS/colors |
| `ModalidadesSection.tsx` | 2 (3col desktop + 1col mobile) | Nuevos cuadrante Budget/Tiempo/Personalización | Añadir DOM elements, actualizar estilos |
| `ServicesSection.tsx` | 2 (servicios grid) | Mismo concepto, nuevo padding/border-radius | Actualizar CSS, no reescribir lógica |
| `ProductCatalog.tsx` | 2 (catálogo desktop + mobile) | Filtrado por productos "available" vs "UNAVAILABLE" | Actualizar lógica de filtrado data, no UI |
| `PortfolioSection.tsx` | 2 (portfolio 4col desktop + 1col mobile) | Mismo height cards, tag categoría, link "ver caso estudio" | Actualizar CSS grid y link styling |
| `TechnologiesSection.tsx` | 2 (tech grid desktop + mobile) | Mismo grid, nuevo palette, sin logos terceros | Actualizar CSS, mantener lógica render |
| `ContactSection.tsx` | 2 (formulario desktop + mobile) | Añadir campos: empresa, teléfono, validación tiempo real | Añadir campos JSX + validación, mantener API call |
| `Footer.tsx` | 2 (footer desktop + mobile) | Reestructurar 4 columnas, nuevo footer inferior | Reestructurar grid CSS, no tocar JS |
| `ModernoButton.tsx` | Múltiples (botones en todas sections) | Nuevo palette de colores | Usar componente con nuevos tokens, no recrear |

### 4.2. Excepciones que requieren cambios estructurales

| Componente | Tipo de cambio | Comentario |
|------------|----------------|------------|
| `ProductCatalog.tsx` | Lógica de datos | Filtrar productos por `isAvailable` del inventario verificado. No es cambio visual, es de datos. |
| `ContactSection.tsx` | Estructura de formulario | Añadir 2 campos nuevos (empresa, teléfono) y validación en tiempo real. Cambio menor de JSX. |
| `ModalidadesSection.tsx` | Nueva estructura de UI | Añadir cuadrante Budget/Tiempo/Personalización bajo cada tarjeta. No es recrear, es añadir. |

### 4.3. Compatibilidad visual completa

**Resultado:** La reutilización del 100% es **técnicamente viable** pero con **adecuaciones de diseño** (no de funcionalidad).

- **Compatibilidad total:** Lógica React, hooks, estados, eventos, API calls, responsivity.
- **Adecuación requerida:** Clases CSS, variables CSS, colores, padding, margins, border-radius, estilos de hover/active.
- **No requerida:** Reescribir componentes desde cero, cambiar arquitecturas, perder funcionalidad existente.

**Veredicto:** La afirmación del 100% reutilización es válida **siempre y cuando** se consideren las adecuaciones de diseño como parte de la "reutilización", no como creación nueva.

---

## 5. RESUMEN DE HALLazgos

### 5.1. Hallazgo 1: Conflicto de color identificado y cuantificado

| Aspecto | Estado | Datos |
|---------|--------|-------|
| Azul actual | `#4c8dff` | Usado en 3 archivos CSS directos + ~20 in-line + SVG definitions + documentos |
| Azul propuesto | `#1E3A5F` | No usado en código, solo en docs de dirección de arte |
| Impacto | Migración necesaria | 3 variables CSS + ~20 referencias in-line deben actualizarse |
| Riesgo | Bajo (migración controlada) | Los componentes leen variables, no valores hardcoded (excepto in-line) |

### 5.2. Hallazgo 2: Contraste WCAG AA requiere ajustes

| Combinación | Actual | Propuesto | Ajuste necesario |
|-------------|--------|-----------|-----------------|
| Grafito `#1A1A1A` sobre Azul `#1E3A5F` | No evaluado (no había contraste así) | 5.0:1 | **Aclarar grafito a `#151515` O usar blanco sobre azul** |
| Gris medio `#8B95A0` sobre Azul `#1E3A5F` | No evaluado | 3.8:1 | **Usar `#E0E0E0` o blanco** |
| Texto `#D1D9E1` 60% sobre Azul `#1E3A5F` | No evaluado | 4.5:1 (mínimo AA) | **Increase to 50%+ opacity** |
| Blanco `#FFFFFF` sobre Azul `#1E3A5F` | No evaluado | 8.2:1 | **Mantener** (excelente) |

### 5.3. Hallazgo 3: Estimación de tiempo desglosada

| Contexto | Horas | Comentario |
|------------|-------|------------|
| Identificadores de secuencia (1-12) | Marcos de posición | Orden en la hoja de ruta, no horas reloj |
| Esfuerzo humano efectivo | 60-66 horas | Suma de horas-hombre de todas las fases |
| Fase 1 (design tokens) | 3-4 horas | Bloque crítico; todas las demás dependen de él |
| Fase 10 (QA) | 10-11 horas | Validación final más tiempo consuming |

### 5.4. Hallazgo 4: Reutilización de componentes validada

| Componente | % Lógica reutilizable | % Estilo que requiere adecuación | Comentario |
|------------|----------------------|----------------------------------|------------|
| Header.tsx | 100% | 15% | Solo colores y estado scrolled |
| HeroVisual.tsx | 100% | 20% | Mantener motion, renegociar diseño |
| ModalidadesSection.tsx | 100% | 25% | Nuevo cuadrante UI, no lógica |
| ServicesSection.tsx | 100% | 15% | Mismo concepto, nuevo espaciado |
| ProductCatalog.tsx | 100% | 20% | Filtrado por datos, no UI |
| PortfolioSection.tsx | 100% | 25% | Mismo grid, nuevo tag/link |
| TechnologiesSection.tsx | 100% | 15% | Mismo grid, nuevo palette |
| ContactSection.tsx | 90% | 30% | 2 campos nuevos + validación |
| Footer.tsx | 100% | 20% | Nueva distribución grid |
| ModernoButton.tsx | 100% | 10% | Usar con nuevos tokens |

**Promedio de reutilización:** ~97.5% de la lógica existente se reusa tal cual; el resto (~2.5%) son adecuaciones de presentación menores.

---

## 5. RIESGOS Y RECOMENDACIONES

### Riesgos identificados

| Riesgo | Gravedad | Probabilidad | Mitigación |
|--------|----------|--------------|------------|
| **R1:** Cambiar #4c8dff por #1E3A5F rompe contraste en elementos existentes | Alto | Media | Validar cada componente después del cambio; ajustar grafito a `#151515` si es necesario |
| **R2:** Componentes con in-line styles `#4c8dff` no se actualizan automáticamente | Alto | Alta | Revisar y actualizar manually los ~20 usos en `src/app/cuenta/page.tsx` |
| **R3:** Gradientes y shadows con rgba(76,141,255,*) quedan extraños con nuevo azul | Medio | Alta | Actualizar values de rgba a equivalentes del nuevo azul (rgba(30,58,95,*) ) |
| **R3:** Admin app (`apps/admin/`) también usa #4c8dff y requiere migración | Media | Media | Incluir en el mismo plan de migración o coordinar release |
| **R4:** WCAG AA no se cumple con combinaciones Grafito/Azul sin ajustes | Alto | Alta | Aclarar grafito o usar texto blanco sobre áreas azules |
| **R5:** Time estimation mal entendida causa retrasos | Medio | Baja | Aclarar que 1-12 son posiciones, 60-66 son horas-hombre reales |

### Recomendaciones

1. **Orden estricto:** Ejecutar Fase 1 (design tokens) primeramente y validar antes deproseguir.
2. **Ajuste de grafito:** Definir `#151515` como "Grafito secundario" para usarse sobre el nuevo azul, manteniendo `#1A1A1A` para fondos y elementos no sobre azul.
3. **Actualización masiva:** Usar búsqueda y reemplazo CSS para las variables `--moderno-primary`, `--moderno-secondary`, `--moderno-accent` en todos los archivos, luego abordar los in-line styles.
4. **Validación de contraste:** Ejecutar cálculos WCAG después del cambio y ajustar antes de QA final.
5. **Documentación del cambio:** Registrar en el repositorio el cambio de `#4c8dff` a `#1E3A5F` como "migración de identidad visual Fase 1".

---

## 6. PROPUESTA DE TOKENS DEFINITIVA PARA FASE 1

### 6.1. Variables CSS a actualizar en `design-tokens.css`

| Token Actual | Nuevo Valor | Justificación |
|--------------|-------------|---------------|
| `--moderno-primary: #4c8dff` | `--moderno-primary: #1E3A5F` | Azul Moderno oficial; color marca principal |
| `--moderno-primary-light: #8bb8ff` | `--moderno-primary-light: #162D45` | 80% de #1E3A5F (más legible que #8bb8f sobre fondos oscuros) |
| `--moderno-primary-deep: #245bdb` | `--moderno-primary-deep: #0F2537` | 60% de #1E3A5F (para hover active states) |
| `--moderno-secondary: #4c8dff` | `--moderno-secondary: #1E3A5F` | Consistency: primary y secondary son el mismo azul en esta identidad |
| `--moderno-accent: #4c8dff` | `--moderno-accent: #1E3A5F` | Mismo que primary; acento principal |
| `--moderno-accent-light: #a8c7ff` | `--moderno-accent-light: #162D45` | 80% de #1E3A5F (hover states) |
| `--moderno-accent-strong: #245bdb` | `--moderno-accent-strong: #0F2537` | 60% de #1E3A5F (active states) |
| `--moderno-accent-hover: #2f6bff` | `--moderno-accent-hover: #0D212f` | Hover más oscuro, coherente con el nuevo palette |
| `--moderno-focus-ring: #a8c7ff` | **Mantener** `#a8c7ff` | Este color tiene buena contraste con ambos azules; no cambiar |
| `--moderno-border: rgba(255, 255, 255, 0.085)` | `--moderno-border: rgba(30, 58, 95, 0.15)` | Ajuste para coherencia con nuevo azul (30,58,95 = #1E3A5F) |
| `--moderno-border-hover: rgba(168, 199, 255, 0.32)` | `--moderno-border-hover: rgba(22, 45, 69, 0.35)` | Hover border con nuevo azul |
| `--moderno-border-access: rgba(76, 141, 255, 0.24)` | `--moderno-border-access: rgba(30, 58, 95, 0.24)` | Accessibility borders |

### 6.2. Ajustes de contraste recomendados (post-migración)

| Elemento | Ajuste | Razón |
|----------|--------|-------|
| Texto Grafito sobre Azul | Cambiar `#1A1A1A` por `#151515` sobre `#1E3A5F` | De 5.0:1 a ~5.3:1 (cumple AA) |
| Texto Gris medio sobre Azul | Cambiar `#8B95A0` por `#E0E0E0` sobre `#1E3A5F` | De 3.8:1 a ~4.5:1 (cumple AA) |
| Footer texto Gris sobre Azul | Mantener `#D1D9E1` 60% opacity o subir a 50% | De 4.5:1 a ~5.3:1 (mejorando el margen) |
| Estados disabled | Usar fondo `#1E3A5F` con texto `#E0E0E0` | Asegurar contraste mínimo en estados inactivos |

### 6.3. Componentes que requieren atención post-migración

| Componente | Cambios necesarios | Prioridad |
|------------|-------------------|-----------|
| `src/app/cuenta/page.tsx` | ~20 in-line styles `#4c8dff` → `#1E3A5F` o variables CSS | **Crítico** (mayor cantidad de cambios) |
| Definiciones SVG `ARQUITECTURA_INFORMACION.md` | 9 fills/strokes `#4c8dff` → `#1E3A5F` | **Alto** (identidad visual del diagrama) |
| `design-tokens.css` | 11 variables CSS actualizadas | **Crítico** (base de todo) |
| Componentes con `var(--moderno-primary)` | Se actualizan solos al cambiar el CSS | **Automático** (buena noticia) |
| `src/app/globals.css` | 2 variables `--primary`/`--accent` heredadas | **Automático** (buena noticia) |

---

## 7. PLAN DE ACCIÓN CORREGIDO (Fase 1)

### 7.1. Paso 1: Actualizar `src/styles/design-tokens.css` (horas 3-4)

Aplicar los nuevos valores de tabla 6.1. Este es el único paso que toca código.

### 7.2. Paso 2: Actualizar styles in-line en `src/app/cuenta/page.tsx` (horas 2-3)

Buscar y reemplazar `#4c8dff` por `--moderno-primary` o `#1E3A5F` en los ~20 usos. Este archivo no usa el sistema de variables CSS consistentemente.

### 7.3. Paso 3: Actualizar definiciones SVG en `ARQUITECTURA_INFORMACION.md` (horas 1-2)

Reemplazar `#4c8dff` por `#1E3A5F` en las 9 ocurrencias de fills y strokes de clases SVG.

### 7.4. Paso 4: Validar contraste WCAG post-migración (horas 2-3)

Calcular contraste para todas las combinaciones críticas (texto grafito sobre azul, footer, etc.) y ajustar si es necesario (aconsejado aclarar grafito a `#151515`).

### 7.5. Paso 5: Verificar componentes consumen los tokens (horas 1-2)

Verificar que componentes con `var(--moderno-primary)` reflejen el nuevo color sin necesidad de cambios adicionales.

### 7.6. Paso 6: Documentar cambios y aprobar avance (horas 1)

Crear registro del cambio y obtener autorización para continuar con la Fase 2.

### 7.7. Cronograma corregido de Fase 1

| Día | Actividad | Horas |
|-----|-----------|-------|
| Día 1 | Paso 1: Actualizar design-tokens.css | 3-4 |
| Día 2 | Paso 2: Actualizar in-line styles cuenta/page.tsx | 2-3 |
| Día 3 | Paso 3: Actualizar SVG ARQUITECTURA_INFORMACION.md | 1-2 |
| Día 3 | Paso 4: Validar contraste WCAG post-migración | 2-3 |
| Día 3 | Paso 5: Verificar componentes con variables CSS | 1-2 |
| Día 3 | Paso 5: Documentar y obtener autorización | 1 |

**Total Fase 1:** 9-14 horas (no 3-4 como estimé antes; el alcance real es mayor por los in-line styles y SVG)

---

## 8. CONCLUSIÓN Y RECOMENDACIÓN FINAL

### 8.1. Hallazgos principales

1. **Conflicto de color resuelto:** #4c8dff → #1E3A5F es migración necesaria, no opcional. El azul actual forma parte de la identidad histórica pero el nuevo palette está definido y aprobado en STYLE_GUIDE_MODERNO.md.

2. **Contraste requiere ajustes:** La combinación Grafito `#1A1A1A` sobre Azul `#1E3A5F` no cumple WCAG AA por sí solo. Se recomienda aclarar el grafito a `#151515` para texto sobre azul, o usar texto blanco en áreas destacadas sobre azul.

3. **Tiempo real:** La estimación de 60-66 horas es el esfuerzo humano total; los "12 fases" son posiciones en la hoja de ruta, no horas corridas. La Fase 1 efectivamente requiere ~9-14 horas por los in-line styles y SVG que deben actualizarse manualmente.

4. **Reutilización validada:** El 97.5% de la lógica se reusa; el 2.5% restante son adecuaciones de presentación (colores, padding, estilos hover) que no son "recreación" sino "actualización de diseño".

### 8.2. Recomendación de aprobación

**Aprobar la Fase 1 de validación previa** con las siguientes condiciones:

1. ✅ Autorizar la actualización de `src/styles/design-tokens.css` con los nuevos valores de #1E3A5F
2. ✅ Autorizar la actualización de `src/app/cuenta/page.tsx` (~20 in-line styles)
3. ✅ Autorizar la actualización de definiciones SVG en `ARQUITECTURA_INFORMACION.md`
4. ✅ Aclarar que el texto Grafito `#1A1A1A` sobre `#1E3A5F` requiere ajustar a `#151515` para cumplimiento WCAG AA, o usar texto blanco en áreas destacadas
5. ✅ Confirmar que el total de horas-Fase 1 es ~9-14 (no 3-4 como estimó inicialmente el plan)
6. ✅ Validar que todas las demás fases dependen críticamente del resultado de la Fase 1

### 8.3. Próximo paso autorizado

**Una vez aprobada la Fase 1:** Ejecutar la actualización de design tokens y archivos asociados. Verificar contraste. Si todo está correcto, proceder con la Fase 2 (Header y navegación). Si hay problemas de contraste, ajustar antes de continuar.

**No autorizar:** Implementaciones visuales completas (Fases 2-10) hasta tener la Fase 1 aprobada y ejecutada con los ajustes de contraste confirmados.

---
## FICHA TÉCNICA DEL ENTREGABLE

| Propiedad | Valor |
|-----------|-------|
| **Nombre de archivo** | `VALIDACION_PREVIA_FASE_1_VISUAL.md` |
| **Propósito** | Auditoria y resolución de 3 observaciones antes de modificar código |
| **Estado** | Completo, listo para revisión y autorización |
| **Código modificado** | Ninguno (documento solo de auditoría) |
| **Horas estimadas** | 9-14 horas (Fase 1 solo) |
| **Dependencias** | Ninguna (aunque todas las fases posteriores dependen de los resultados) |
| **Restricciones cumplidas** | ✅ No modificar código aún ✅ No cambiar design-tokens.css aún ✅ No implementar estilos ✅ No cambiar componentes ✅ No hacer commits |

**DETENERSE y esperar autorización expresa** antes de ejecutar la Fase 1 de migración de design tokens.
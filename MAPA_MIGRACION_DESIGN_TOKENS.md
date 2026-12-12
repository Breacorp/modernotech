# MAPA DE MIGRACIÓN DE DESIGN TOKENS MODERNO TECH

## Propósito
Mapa detallado de todas las referencias `#4c8dff` en el códigobase y ruta de migración a `#1E3A5F` (o decisiones alternativas). Documento exclusivamente de planificación, sin modificaciones de código.

## 1. Inventario completo de referencias #4c8dff

### 1.1. `src/styles/design-tokens.css` (archivo principal)

| Número línea | Token | Tipo | Consumidores afectados |
|--------------|-------|------|-----------------------|
| 11 | `--moderno-primary: #4c8dff` | Variable CSS raíz | Todo el que use `var(--moderno-primary)` |
| 14 | `--moderno-secondary: #4c8dff` | Variable CSS | Botones secondary, estados alternos |
| 15 | `--moderno-accent: #4c8dff` | VariableCSS acento | Elementos destacados, badges |

**Total: 3 variables CSS directas**

### 1.2. `apps/admin/src/styles/design-tokens.css` (app administrativo)

| Número línea | Token | Tipo | Observaciones |
|--------------|-------|------|---------------|
| 11 | `--moderno-primary: #4c8dff` | Variable CSS | Mismo sistema que principal; app admin |
| 14 | `--moderno-secondary: #4c8dff` | Variable CSS | Igual que principal |
| 15 | `--moderno-accent: #4c8dff` | Variable CSS | Igual que principal |

**Total: 3 variables CSS idénticas al principal**

**Decisión pending:** ¿Migrar igual a #1E3A5F o mantener #4c8dff por consistencia administrativa? Requiere decisión del equipo admin.

### 1.3. `src/app/globals.css` (herencia global)

| Número línea | Token | Relación | Observación |
|--------------|-------|----------|-------------|
| 11 | `--primary: var(--moderno-primary)` | Heredado | Hereda del principal automaticamente |
| 13 | `--accent: var(--moderno-primary-light)` | Heredado | Hereda ligera automáticamente |

**Total: 2 variables derivadas**
**Acción:** Se actualizan automáticamente al cambiar el archivo principal. Sin intervención directa necesaria.

### 1.4. `src/app/cuenta/page.tsx` (in-line styles JSX)

| Cantidad | Contexto | Tipo de elemento |
|----------|----------|-----------------|
| ~20 usos | Styles inline con `#4c8dff` | backgrounds, borders, gradients, text color, shadow |
| Casos específicos: | | |
| - `bg-[#4c8dff]` | Fondo elemento | Presentacional |
| - `border-[#4c8dff]` | Borde elemento | Presentacional |
| - `from-[#4c8dff]` / `to-[#2f6bff]` | Gradientes | Presentacional |
| - `text-[#4c8dff]` | Color texto | Presentacional |
| - `shadow-[0_0_30px_rgba(0,229,255,0.3)]` | Sombra | Presentacional |
| - `accentColor: "#4c8dff"` | Color acento input | Presentacional |

**Total: ~20 referencias in-line**
**Acción:** Reemplazar manualmente o por variables CSS `--moderno-primary` / `--moderno-primary-light` / `--moderno-primary-deep`.

### 1.5. Definiciones SVG `ARQUITECTURA_INFORMACION.svg`

| Número ocurrencia | Contexto | Elemento SVG | Acción |
|-------------------|----------|------------|--------|
| 1 | Class `.institucional` | `fill:#0b0f14,stroke:#4c8dff,color:#fff` | Borde y marca visual |
| 2 | Class `.factory` | `fill:#1a1f2e,stroke:#4c8dff,color:#fff` | Borde y marca visual |
| 3 | Class `.productos` | `fill:#0d1117,stroke:#4c8dff,color:#fff` | Borde y marca visual |
| 4 | Class `.id` | `fill:#0d1117,stroke:#4c8dff,color:#fff` | Borde y marca visual |
| 5 | Class `.Productos_verificables` | `fill:#0d1117,stroke:#4c8dff,color:#fff` | Marca de verificación |
| 6 | ClassDef `.institucional` | `fill:#0b0f14,stroke:#4c8dff,color:#fff,stroke-width:2px` | Definición de clase |
| 7 | ClassDef `.factory` | `fill:#1a1f2e,stroke:#4c8dff,color:#fff,stroke-width:2px` | Definición de clase |
| 8 | ClassDef `.productos` | `fill:#0d1117,stroke:#4c8dff,color:#f`width:1px` | Definición de clase |
| 9 | ClassDef `.id` | `fill:#0d1117,stroke:#4c8dff,color:#fff,stroke-width:1px` | Definición de clase |

**Total: 9 ocurrencias SVG**
**Acción:** Reemplazar `#4c8dff` por `#1E3A5F` en todos los fills y strokes.

### 1.6. Documentos de referencia (no modificar)

| Archivo | Cantidad | Contexto | Acción |
|---------|----------|----------|--------|
| `INFORME_FINAL.md` | 1 | "Paleta: Graphito (#0b0f14 fondo), azul Moderno (#4c8dff) acento" | Registro histórico, no modificar |
| `AUDITORIA_LANDING_ACTUAL.md` | 1 | "Paleta visual: Graphite fondo, azul #4c8dff acento - identidad consistente" | Registro histórico, no modificar |
| `VALIDACION_UX_UI_MODERNO.md` | Múltiples | Documentación de discrepancia | Actualizar para reflejar nueva dirección |

**Decisión:** Estos documentos son de registro y no requieren modificación de código, pero sí actualización de referencias en documentación futura.

---

## 2. Ruta de migración por archivo

### 2.1. Fase 1A: `src/styles/design-tokens.css` (horas 2-3)

**Acciones:**
1. Reemplazar `--moderno-primary: #4c8dff` por `--moderno-primary: #1E3A5F`
2. Reemplazar `--moderno-primary-light: #8bb8ff` por `--moderno-primary-light: #162D45` (80% de #1E3A5F)
3. Reemplazar `--moderno-primary-deep: #245bdb` por `--moderno-primary-deep: #0F2537` (60% de #1E3A5F)
4. Reemplazar `--moderno-secondary: #4c8dff` por `--moderno-secondary: #1E3A5F` (consistency)
5. Reemplazar `--moderno-accent: #4c8dff` por `--moderno-accent: #1E3A5F` (mismo que primary)
6. Reemplazar `--moderno-accent-light: #a8c7ff` por `--moderno-accent-light: #162D45`
7. Reemplazar `--moderno-accent-strong: #245bdb` por `--moderno-accent-strong: #0F2537`
8. Reemplazar `--moderno-accent-hover: #2f6bff` por `--moderno-accent-hover: #0D212f`
9. Ajustar `--moderno-border: rgba(255, 255, 255, 0.085)` por `--moderno-border: rgba(30, 58, 95, 0.15)` (constraste con nuevo azul)
10. Ajustar `--moderno-border-hover: rgba(168, 199, 255, 0.32)` por `--moderno-border-hover: rgba(22, 45, 69, 0.35)`
11. Mantener `--moderno-focus-ring: #a8c7ff` (no cambiar, buena compatibilidad con ambos azules)
12. Mantener `--moderno-radius-*` y `--moderno-shadow-card-*` (estructurales, sin cambios)

**Resultado esperado:** Todas las variables CSS ahora apuntan a #1E3A5F o sus derivados. Los componentes que usan `var(--moderno-primary)` reflejan automáticamente el nuevo color.

### 2.2. Fase 1B: `src/app/cuenta/page.tsx` (horas 3-4)

**Acciones:**
1. Buscar y reemplazar `#4c8dff` por `--moderno-primary` en los ~20 usos
2. Opcional: reemplazar por `#1E3A5F` en caso de no usar variables CSS en este archivo
3. Verificar que los gradients `from-[#4c8dff]` / `to-[#2f6bff]` se actualicen a `from var(--moderno-primary)` / `to var(--moderno-primary-light)` o `#1E3A5F` / `#162D45`
4. Verificar `accentColor: "#4c8dff"` y actualizar a `accentColor: var(--moderno-primary)` o `#1E3A5F`
5. Verificar `shadow: rgba(0,229,255,0.3)` y actualizar a sombra consistente con nuevo palette (puede mantenerse si no se toca el blue channel, o actualizar a rgba(30,58,95,*) )

**Resultado esperado:** El archivo deja de tener hardcodes de color y pasa a usar el sistema de variables CSS, o tiene valores consistentes con el nuevo palette.

### 2.3. Fase 1C: `ARQUITECTURA_INFORMACION.svg` (horas 2-3)

**Acciones:**
1. Abrir el archivo SVG en editor compatible (VS Code, Sketch, Figma, o editor de texto)
2. Reemplazar todos los `#4c8dff` por `#1E3A5F` en:
   - propiedades `fill`
   - propiedades `stroke`
   - propiedades `stroke-width` (mantener o ajustar proporcionalmente)
3. Verificar que las 9 ocurrencias hayan sido actualizadas
4. Guardar el archivo con codificación UTF-8 para evitar corrupción

**Resultado esperado:** El diagrama de arquitectura muestra el nuevo azul moderno en todos sus elementos visuales.

### 2.4. Decisión: `apps/admin/src/styles/design-tokens.css` (horas 2- decisión)

**Opción A: Migrar igual**
- Igual que el archivo principal: reemplazar #4c8dff por #1E3A5F en las 3 variables
- Pro: Consistencia visual en todo el repositorio
- Con: El panel admin puede haber desarrollado dependencia visual de #4c8dff; cambiarlo podría requerir pruebas de usabilidad internas

**Opción B: Mantener #4c8dff**
- Dejar las 3 variables como están en el admin
- Documentar la razón: "Mantenido #4c8dff por consistencia con panel administrativo existente"
- Acción en documentación: `MAPA_MIGRACION_DESIGN_TOKENS.md` nota la excepción

**Recomendación:** Consultar con equipo admin antes de decidir. Si no hay respuesta en tiempo razonable, migrar igual para coherencia visual general, y documentar la excepción.

### 2.5. `src/app/globals.css` (actualización automática)

**Acciones:**
- Ninguna acción directa necesaria.
- Al cambiar `src/styles/design-tokens.css` las variables `--moderno-primary` etc., las referencias en `globals.css` (`--primary: var(--moderno-primary)` y `--accent: var(--moderno-primary-light)`) actualizarse automáticamente en la próxima compilación.
- Verificar en el próximo `npm run build` que las variables reflejan los nuevos valores.

---

## 3. Checklist de migración completada

| Checklist Item | Estado | Archivos | Comentario |
|----------------|--------|----------|------------|
| `src/styles/design-tokens.css` migrado a #1E3A5F | ⬜ Pendiente | `src/styles/design-tokens.css` | 3 variables + derivados |
| `src/app/cuenta/page.tsx` in-line styles actualizados | ⬜ Pendiente | `src/app/cuenta/page.tsx` | ~20 usos replaced |
| `ARQUITECTURA_INFORMACION.svg` definiciones SVG actualizadas | ⬜ Pendiente | `ARQUITECTURA_INFORMACION.svg` | 9 ocurrencias SVG |
| `apps/admin/src/styles/design-tokens.css` decisión tomada | ⬜ Pendiente | `apps/admin/src/styles/design-tokens.css` | Migrar o mantener (pendiente) |
| `src/app/globals.css` actualización heredada | ⬜ Pendiente | `src/app/globals.css` | Automático post-cambio principal |
| Matriz WCAG verificada y aceptada | ⬜ Pendiente | Documento independiente | C1-C9 completada y aprobada |
| Horas Fase 1 reales (19-27) aprobadas | ⬜ Pendiente | Planning | stakeholder approval |

## 4. Riesgos de migración

| Riesgo | Gravedad | Probabilidad | Mitigación |
|--------|----------|--------------|------------|
| **R1:** Hardcodes en JSX no reemplazados y rompen visuales | Alto | Alta | Revisar cada uno de los ~20 usos en cuenta/page.tsx manualmente |
| **R2:** Admin panel rompe por cambio de color consistente | Medio | Media | Decisión dokumentada; si dudas, migrar y documentar excepción |
| **R3:** Definiciones SVG rotas por reemplazo masivo | Bajo | Baja | Revisar SVG en navegador después del cambio; backup antes de modificar |
| **R4:** Gradientes con #4c8dff quedan extraños con #1E3A5F | Medio | Alta | Actualizar los stops de gradient a variables o valores nuevos |
| **R5:** Contraste WCAG no verificado post-migración | Alto | Alta | Ejecutar matriz C1-C9 después del cambio y antes de QA final |

---

## 5. Orden de ejecución recomendado

| Orden | Tarea | Archivo | Horas | Dependencia |
|-------|-------|---------|-------|-------------|
| 1 | Actualizar `src/styles/design-tokens.css` | CSS principal | 2-3 | Ninguna (inicio Fase 1) |
| 2 | Actualizar `src/app/cuenta/page.tsx` | JSX in-line | 3-4 | 1 (variables CSS now available) |
| 3 | Actualizar `ARQUITECTURA_INFORMACION.svg` | SVG | 2-3 | 1 (color base definido) |
| 4 | Decidir admin panel migration | `apps/admin/design-tokens.css` | 2- decisión | 1 (o decisión independiente) |
| 5 | Verificar globals.css heredado | `src/app/globals.css` | 0.5 | 1 (automático) |
| 6 | Validar contraste WCAG post-migración | Matriz C1-C9 | 2-3 | 1-3 (todos completados) |
| 7 | QA visual y de regresión | Múltiples | 3-4 | 1-6 completados |

**Total Fase 1:** 19-27 horas (según descomposición detallada)

## 5. Validación posterior a migración

Una vez ejecutada la migración, verificar:

1. ✅ `src/styles/design-tokens.css` tiene `--moderno-primary: #1E3A5F` (no #4c8dff)
2. ✅ Componentes con `var(--moderno-primary)` reflejan `#1E3A5F` en el navegador
3. ✅ No hay hardcodes `#4c8dff` restantes en JSX (excepción: admin decision o documentos)
4. ✅ Definiciones SVG muestran `#1E3A5F` en inspector de elementos
5. ✅ Contraste WCAG: matriz C1-C9 aprobada visualmente
6. ✅ Sin errores de consola relacionados con colores o SVG
5. ✅ QA visual aprobado antes de proceder con Fase 2

---
**Mapa de migración completado. Documento listo para guiar la Fase 1 de migración de design tokens con ruta clara, riesgos identificados y decisiones pendientesDocumento listo para guiar la Fase 1 de migración de design tokens con ruta clara, riesgos identificados y decisiones pendientes.**
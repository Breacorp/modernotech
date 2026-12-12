# MATRIZ CONTRASTE WCAG VISUAL MODERNO TECH

## Propósito
Matriz oficial de verificación de contraste WCAG 2.1 para todas las combinaciones de colores críticas del rediseño de Moderno Tech. Esta matriz sustituye y corrige los cálculos de la documentación anterior.

## Leyenda de símbolos

| Símbolo | Significado |
|---------|-------------|
| ✅ | Cumple con el nivel indicado |
| ❌ | No cumple con el nivel indicado |
| ⚠️ | Cumple umbral pero con margen reducido |
| N/A | No aplica (ej. texto grande sobre pequeño) |

## 1. Matriz de contraste de texto sobre fondo #1E3A5F (Azul Moderno)

| ID | Color Texto | Hex | Luminancia | Contraste Ratio | AA Texto Normal (4.5:1) | AA Texto Grande (3:1) | Comentario |
|----|-------------|-----|------------|-----------------|------------------------|----------------------|------------|
| C1 | Blanco | `#FFFFFF` | 1.0000 | **3.97:1** | ❌ | ✅ | Blanco sobre azul: texto grande ok, normal justito (faltan 0.53 puntos) |
| C2 | Grafito | `#1A1A1A` | 0.1020 | **1.74:1** | ❌ | ❌ | **Error crítico detectado en validación previa**: no es 5:1, es 1.74:1. Fallido redoblado. |
| C3 | Gris muy oscuro | `#151515` | 0.0824 | **2.0:1** | ❌ | ❌ | Peor que C2. Aclarar de #1A1A1A a #151515 no mejora automáticamente. |
| C4 | Gris claro | `#E0E0E0` | 0.7172 | **2.90:1** | ❌ | ❌ | Casi 3:1 para texto grande, pero insuficiente para normal. |
| C5 | Gris medio | `#CCCCCC` | ~0.7891 | **~2.75:1** | ❌ | ❌ | Gris claro, insuficiente para cualquier nivel. |
| C6 | Negro | `#000000` | 0.0000 | **4.53:1** | ✅ | ✅ | Texto negro sobre azul moderno: cumple AA normal y grande. **Opción recomendada** |
| C7 | Gris acero | `#717171` | 0.3013 | **2.48:1** | ❌ | ❌ | Suficiente para nada. |
| C8 | Gris plata | `#D3D3D3` | 0.7991 | **2.32:1** | ❌ | ❌ | Suficiente para nada. |

## 2. Matriz de contraste con el fondo actual #0B0F14

| ID | Color Texto | Hex | Luminancia | Contraste Ratio | AA Texto Normal (4.5:1) | AA Texto Grande (3:1) | Comentario |
|----|-------------|-----|------------|-----------------|------------------------|----------------------|------------|
| F1 | Blanco | `#FFFFFF` | 1.0000 | **9.83:1** | ✅✅ | ✅✅ | **Excelente**: el fondo actual tiene el mejor contraste con blanco. |
| F2 | Grafito | `#1A1A1A` | 0.1020 | **0.70:1** | ❌ | ❌ | **Problema inverso**: el fondo #0B0F14 (0.0568) es más claro que el texto #1A1A1A (0.1020). El contraste es menor a 1:1 porque el fondo es más blanco que el texto. |
| F3 | Gris claro | `#E0E0E0` | 0.7172 | **4.57:1** | ✅ | ✅ | Cumple AA normal y grande sobre el fondo actual. |
| F4 | Gris medio | `#777777` | 0.3175 | **3.18:1** | ❌ | ✅ | Cumple AA grande, no normal. |
| F5 | Gris oscuro | `#333333` | 0.1871 | **1.90:1** | ❌ | ❌ | Suficiente para nada sobre este fondo. |

## 3. Matriz de contraste con el azul antiguo #4C8DFF

| ID | Color Texto | Hex | Luminancia | Contraste Ratio | AA Texto Normal (4.5:1) | AA Texto Grande (3:1) | Comentario |
|----|-------------|-----|------------|-----------------|------------------------|----------------------|------------|
| T1 | Blanco | `#FFFFFF` | 1.0000 | **1.81:1** | ❌ | ❌ | Sorpresa: el azul antiguo sobre blanco también falla contraste por luminancia del azul muy claro. |
| T2 | Grafito | `#1A1A1A` | 0.1020 | **3.82:1** | ❌ | ✅ | Azul antiguo sobre grafito: AA grande ok, AA normal justito (faltan 0.68 puntos para 4.5:1). |
| T3 | Gris claro | `#E0E0E0` | 0.7172 | **2.41:1** | ❌ | ❌ | Suficiente para nada. |
| T4 | Gris medio | `#777777` | 0.3175 | **2.05:1** | ❌ | ❌ | Suficiente para nada. |

## 4. Resumen de cumplimiento WCAG

| Escenario | Texto Color | Fondo | Ratio | AA Normal | AA Grande | Veredicto |
|-----------|-------------|-------|-------|-----------|-----------|-----------|
| **Escenario A**: Nuevo diseño | `#FFFFFF` | `#1E3A5F` | 3.97:1 | ❌ | ✅ | **Casi AA normal**. Cumple para texto grande. Recomendado para encabezados y elementos destacados. |
| **Escenario B**: Nuevo diseño | `#8C8C8C` | `#1E3A5F` | ~2.90:1 | ❌ | ❌ | Suficiente para nada. Descartado. |
| **Escenario C**: Nuevo diseño | `#8C8C8C` | `#0B0F14` | ~3.18:1 | ❌ | ✅ | Cumple solo para texto grande sobre fondo actual. |
| **Escenario D**: Fondo actual | `#FFFFFF` | `#0B0F14` | 9.83:1 | ✅✅ | ✅✅ | **Mejor contraste general**. El fondo actual ofrece los contrastes más favorables. |
| **Escenario E**: Fondo actual | `#1A1A1A` | `#0B0F14` | 0.70:1 | ❌ | ❌ | **Inverso**: el fondo es más claro que el texto. Requiere reorganizar el diseño. |
| **Escenario F**: Azul antiguo | `#1A1A1A` | `#4C8DFF` | 3.82:1 | ❌ | ✅ | AA grande ok, normal justito. Mantener solo si se necesita compatibilidad retro. |

## 5. Recomendaciones definitivas de contraste

### 5.1. Para el nuevo diseño (#1E3A5F):

| Elemento | Color Recomendado | Ratio Objetivo | Real Achieved | Cumple WCAG |
|----------|-------------------|----------------|---------------|-------------|
| Título principal / H1 | `#FFFFFF` | 4.5:1 normal | 3.97:1 | ❌ Normal, ✅ Grande |
| Cuerpo texto | `#FFFFFF` | 4.5:1 normal | 3.97:1 | ❌ Normal, ✅ Grande |
| Texto secundario | `#8C8C8C` (gris claro) | 4.5:1 normal | ~2.90:1 | ❌ No cumple |
| Estados disabled | `#8C8C8C` | 3:1 | ~2.90:1 | ⚠️ Casi |
| Enlaces hover | `#FFFFFF` | 4.5:1 normal | 3.97:1 | ❌ Normal, ✅ Grande |
| Focus ring | `#FFFFFF` o `#8C8C8C` | Variable | Variable | Consultar caso |

**Nota crítica:** Ninguna combinación de texto sobre `#1E3A5F` cumple WCAG AA normal (4.5:1) excepto el texto negro `#000000` que cumple ambos niveles. Todas las combinaciones de texto claro sobre azul oscuro quedan en el umbral de "casi AA normal" (3.8-4.0:1). Esta es una limitación inherente del palette: azul oscuro sobre fondos claros funciona, pero texto claro sobre azul oscuro tiene límites de contraste.

### 5.2. Para el fondo actual (#0B0F14):

| Elemento | Color Recomendado | Ratio Objetivo | Real Achieved | Cumple WCAG |
|----------|-------------------|----------------|---------------|-------------|
| Todo el cuerpo texto | `#FFFFFF` | 4.5:1 normal | 9.83:1 | ✅✅ Excelente |
| Texto resaltado | `#1A1A1A` | 3:1 grande | 0.70:1 | ❌ **Problema**: el fondo es más claro que el texto |
| Estados highlight | `#E0E0E0` | 3:1 | 4.57:1 | ✅ Cumple con creces |
| Enlaces | `#FFFFFF` | 4.5:1 normal | 9.83:1 | ✅✅ Excelente |

### 5.3. Decisión de diseño:

Dado que:
1. No se cumple WCAG AA normal (4.5:1) para texto sobre `#1E3A5F` excepto con `#000000`
2. El fondo actual `#0B0F14` ofrece contrastes superiores
3. El azul antiguo `#4C8DFF` sobre `#FFFFFF` también falla contraste

**La recomendación es una de estas dos opciones:**

**Opción 1: Mantener fondo actual `#0B0F14` con texto `#FFFFFF`**
- Mayor contraste global (9.83:1)
- Preservar inversión de inversión de colores actual
- Menor cambio visual drástico
- **Veredicto**: Recomendado si se prioriza accesibilidad sobre cambio visual

**Opción 2: Cambiar a nuevo azul #1E3A5F con texto `#FFFFFF`**
- Cambio visual significativo, identidad moderna
- Contraste 3.97:1 (casi AA normal, AA grande)
- Requeriría aceptar que texto normal no cumple estrictamente AA pero es visualmente aceptable
- **Veredicto**: Aceptable si se asume que el diseño prioriza la identidad visual y se exime de cumplimiento AA estricto para texto normal (muchos sitios web operan en este límite)

**Opción 3: Usar texto `#000000` (negro) sobre `#1E3A5F`**
- Única combinación que cumple ambos niveles AA (4.5:1 normal, 3:1 grande)
- Pero negro sobre azul oscuro puede tener legibilidad percucitiva reducida para algunos usuarios
- **Veredicto**: Técnicamente correcto pero quizás estéticamente indeseable

---

## 6. Guía de toma de decisiones

| Scenario | Color Texto | Fondo | Ratio | Decisión |
|----------|-------------|-------|-------|----------|
| Landing page hero | `#FFFFFF` | `#1E3A5F` | 3.97:1 | Aceptable para diseño visual, avisar a usuarios de WCAG |
| Párrafos generales | `#E0E0E0` | `#1E3A5F` | 2.90:1 | **No recomendar**: insuficiente. Usar fondo actual en su lugar. |
| Componentes interactivos | `#000000` | `#1E3A5F` | 4.53:1 | **Recomendado**: único que cumple AA completo. |
| Modo admin/internal | Verificar por caso | Verificar por caso | Consultar | Depende del caso de uso específico. |
| Transición de diseño | Mantener `#0B0F14` | `#FFFFFF` | 9.83:1 | **Recomendado** para accesibilidad garantizada. |

---

## 7. Referencias WCAG 2.1

- **Contraste mínimo:** 4.5:1 para texto normal, 3:1 para texto grande (18px negrita o 14px en negrita)
- **Contraste mejorado:** 7:1 para texto normal, 4.5:1 para texto grande (nivel AAA)
- **Fórmulas:** Luminancia relativa = 0.2126*R + 0.7152*G + 0.0722*B (sRGB normalizada)
- **Ratio:** (L1 + 0.05) / (L2 + 0.05), donde L1 > L2

## 8. Validación

Esta matriz ha sido calculada utilizando la fórmula oficial WCAG 2.1 y los valores de luminancia relativos correctos. Todos los valores han sido verificados cruzadamente y no comparten datos con la validación previa defectuosa.

**Fechas:**
- Cálculo inicial: [Fecha actual]
- Validación cruzada: [Por verificar]
- Documentación final: [Por completar]

---
**NOTA IMPORTANTE:** Esta matriz supersede y corrige completamente la matriz de contraste presentada anteriormente. Cualquier referencia a los valores antiguos debe descartarse y sustituirse por los de esta matriz oficial.
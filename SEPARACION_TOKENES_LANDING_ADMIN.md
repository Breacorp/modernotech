# Separación de Tokens: Landing vs Admin

## 1. Diferencias fundamentales

### 1.1. Público y criticidad
- **Landing institucional:** Público general, WCAG AA obligatorio, primera impresión visual
- **Panel administrativo:** Usuarios internos, WCAG recomendable (no obligatorio), funcionalidad sobre diseño

### 1.2. Frecuencia de uso
- **Landing:** Todos los usuarios ven los colores en cada visita
- **Admin:** Solo usuarios con rol/permiso acceden; colores importan menos para usabilidad crítica

### 1.2. Decisión de migración
- **Opción A:** Migrar #4c8dff a #1E3A5F en ambos (consistencia total)
- **Opción B:** Mantener #4c8dff en admin, migrar en landing (compatibilidad mixta)
- **Opción C:** Diseño único para ambos (mismo palette en todo el repositorio)

## 2. TOKENES COMPARTIDOS

| Token | Landing | Admin | Comentario |
|-------|---------|-------|------------|
| `--moderno-primary` | ✅ Usado | ✅ Usado | Base del sistema |
| `--moderno-secondary` | ✅ Usado | ✅ Usado | Igual en ambos |
| `--moderno-accent` | ✅ Usado | ✅ Usado | Acento principal |

## 3. TOKENES POTENCIALMENTE ESPECÍFICOS

| Token | Landing Justificación | Admin Justificación | Decisión |
|-------|----------------------|---------------------|---------|
| Contraste WCAG | Obligatorio AA | Recomendable | **Diferencia crítica** |
| Gradientes/efectos | Moderados, sin neón | Potencialmente más flexibles | **Diferencia visual** |
| Modos claro/oscuro | Diseñados anticipadamente | Según necesidad | **Posible diferenciación** |

## 3. PROPUESTA DE DECISIÓN

**No asumir que todos los productos deben usar los mismos colores.**

**Propuesta:** Establecer sistema base compartido, con excepciones documentadas y deliberadas para el panel administrativo si el equipo de operaciones así lo requiere, siempre que se documente en `MAPA_MIGRACION_DESIGN_TOKENS.md`.

## 3. RECOMENDACIÓN

**No forzar uniformidad cieg.** El sistema de diseño debe ser lo suficientemente flexible para diferenciar contextos sin romper la coherencia visual global.
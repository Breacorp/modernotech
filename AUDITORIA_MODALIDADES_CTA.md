# AUDITORÍA DE CTAs DE MODALIDADES DE DESARROLLO

## OBJETIVO

Verificar el correcto funcionamiento de los parámetros `?tipo=desarrollo`, `?tipo=hibrido`, `?tipo=prediseñado` en el flujo desde la landing page hasta el formulario de contacto.

## 1. ORIGEN DE LOS PARAMETROS

| Origen | Componente | Parámetro | Destino |
|---|---|---|---|
| `ModalidadesSection` | `src/components/ModalidadesSection.tsx` | `/?tipo=desarrollo#contacto` | `ContactSection` |
| `ModalidadesSection` | `src/components/ModalidadesSection.tsx` | `/?tipo=hibrido#contacto` | `ContactSection` |
| `ModalidadesSection` | `src/components/ModalidadesSection.tsx` | `/?tipo=prediseñado#contacto` | `ContactSection` |

## 2. COMPORTAMIENTO EN `ContactSection`

### Lectura de parámetro (líneas 61-71 de `src/components/ContactSection.tsx`):

```javascript
useEffect(() => {
  const params = new URLSearchParams(window.location.search);
  const tipo = params.get("tipo");
  if (tipo && PROJECT_TYPES.some((option) => option.value === tipo)) {
    setForm((current) => ({
      ...current,
      projectType: tipo as ProjectTypeValue,
    }));
  }
}, []);
```

### Hallazgos:

| Cuestión | Estado | Evidencia |
|---|---|---|
| Lectura en mount único | ✅ Implementada | `useEffect` sin dependencias que actualice en cada render |
| Validación contra PROJECT_TYPES | ✅ Implementada | `PROJECT_TYPES.some((option) => option.value === tipo)` |
| Persistencia en navegación SPA | ❌ No verificada | El `useEffect` solo se ejecuta al montar, no en cada navegación interna |
| Sincronización con URL en recarga | ⚠️ Limitada | La URL se lee, pero el estado no se comparte al compartir el enlace |
| Preselección en formulario | ✅ Funciona | Si el parámetro es válido, el `<select>` muestra la opción |
| Pérdida de datos al recargar | ⚠️ Riesgo | El formulario usa state local; recarga borra el `?tipo` si no está en URL |

### Flujo completo detectado:

1. Usuario hace click en "Consultar por esto" en ModalidadesSection
2. Navegación a `/#contacto?tipo=desarrollo` (o similar)
3. `ContactSection` monta y lee `?tipo` del `URLSearchParams`
4. El `<select>` de "Tipo de proyecto" queda preseleccionado con la opción correcta
5. Usuario completa y envía el formulario
6. `handleSubmit` abre `mailto:contacto@moderno.com.ar` con el asunto que incluye el `projectLabel`
7. El estado local se resetea (`setSubmitted(true)`), pero la URL persiste

### Puntos críticos:

| Problema | Gravedad | Comentario |
|---|---|---|
| El `?tipo` solo se lee al montar componente | Media | Si el usuario navega a `/contacto` sin el parámetro y luego lo agrega en la URL, no se preseleccionará sin recargar |
| Al compartir la URL `?tipo=X#contacto`, el receptor verá la preselección | Media | Depende de que el receptor cargue la página desde cero (SSR/first paint) |
| No hay manera de limpiar/borrar la preselección desde la UI | Baja | El state `projectType` es controlado, pero no hay botón "quitar preselección" |
| Al enviar el formulario, la URL del `?tipo` se pierde del view | Baja | El mailto: abre una nueva ventana/tab; el usuario vuelve a la landing sin el parámetro |

## 3. RECOMENDACIÓN

- Considerar `useEffect` con dependencias `[window.location.search]` para actualizar el preseleccionado en navegaciones SPA.
- O bien, sincronizar el parámetro en la URL al cambiar el `projectType` en el formulario (`updateField("projectType", value)` también podría `window.history.pushState`).
- Documentar claramente que el `?tipo` es una **preselección inicial**, no un dato persistente en la sesión.

**No se modificó código.** Este informe documenta el comportamiento observado.
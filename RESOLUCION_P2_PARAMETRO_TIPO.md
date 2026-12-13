# RESOLUCIÓN ETAPA 2 — P2: Parámetro `?tipo`

## Fecha
Sat Dec 12 2026

## Contexto
Auditoría independiente de la implementación landing moderno.com.ar, bloque P2 identificado en `DICTAMEN_IMPLEMENTACION.md`. inspección de `src/components/ContactSection.tsx`.

## Hallazgos de los 9 escenarios

| Escenario | Resultado | Comentario |
|---|---|---|
| 1. Carga inicial con parámetro válido | ✅ Funciona | `useEffect` con `[]` deps lee `?tipo` al mount y preselecciona el `<select>` |
| 2. Navegación SPA hacia otro `?tipo` | ❌ Fallo | `useEffect` con dependencia `[]` no se reejecuta al navegar dentro de SPA; el parámetro no se sincroniza automáticamente |
| 3. Atrás y adelante del navegador | ❓ Incierto | Depende del comportamiento de Next.js al restaurar desde historial; sin testing en navegador no hay conclusión definitiva |
| 4. Cambio manual del selector | ✅ Funciona | `<select>` controlado con `onChange` actualiza `form.projectType` inmediatamente |
| 5. Parámetro inválido | ✅ Funciona | Valida contra `PROJECT_TYPES`; si no coincide, `projectType` queda `""` y el `<select>` muestra "Elegí una opción" |
| 6. Parámetro ausente | ✅ Funciona | Si no hay `?tipo` en URL, `projectType` queda `""` |
| 7. Preservación de otros parámetros de URL | ❌ No implementado | El código solo lee `?tipo` y descarta el resto; no hay mecanismo de preservación |
| 8. Evitar ciclos de actualización | ✅ Logrado | `useEffect` con dependencia `[]` se ejecuta una sola vez después del mount |
| 9. No sobrescribir info ya completada | ⚠️ Riesgo menor | Al navegar de vuelta a la página, `useEffect` puede re-preseleccionar `projectType`, pero solo ese campo; los demás (name, email, message) no se tocan. Si `submitted` es `true`, el estado de éxito persiste |

## Causa raíz del escenario 2 (navegación SPA)

El `useEffect` actual tiene dependencia vacía `[]`:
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

Con dependencia `[]`, React garantiza que este efecto se ejecute **solo una vez** después del primer mount y nunca más en el mismo ciclo de vida del componente, incluso si la URL cambia mediante navegación SPA en Next.js app router.

## Solución propuesta

### Opción A: Usar hooks nativos de Next.js `useSearchParams`

```javascript
import { useSearchParams } from "next/navigation";

const [searchParams] = useSearchParams();
const tipo = searchParams.get("tipo");

// En un useEffect o directamente en el componente, suscribirse al cambio:
useEffect(() => {
  if (tipo && PROJECT_TYPES.some((option) => option.value === tipo)) {
    setForm((current) => ({
      ...current,
      projectType: tipo as ProjectTypeValue,
    }));
  }
}, [tipo]); // ← Depende de `tipo`, así se reejecuta cuando la URL cambia
```

**Ventajas:**
- Utiliza el mecanismo nativo de Next.js para leer parámetros de URL
- No accede directamente a `window.location.search` (atendido)
- Reactiva la sincronización cada vez que la URL cambia (resuelve escenario 2)
- Compatible con navegación SPA y navegación del botón del navegador (escenarios 2 y 3)
- No agrega dependencias externas

**Desventajas:**
- Requiere cambiar el `useEffect` de dependencia vacía a dependencia `[tipo]`
- El efecto ahora se ejecutará cada vez que cambie el parámetro en la URL

### Opción B: Usar `useSearchParams` con cleanup manual

Mismo enfoque que la Opción A, pero añadiendo un `useEffect` cleanup para evitar actualizaciones indeseadas cuando el usuario completa y envía el formulario:

```javascript
const [searchParams] = useSearchParams();
const [projectType, setProjectType] = useState<ProjectTypeValue>("");

// Efecto que se ejecuta cuando el parámetro cambia en la URL
useEffect(() => {
  const tipo = searchParams.get("tipo");
  if (tipo && PROJECT_TYPES.some((option) => option.value === tipo)) {
    setProjectType(tipo as ProjectTypeValue);
  }
}, [searchParams]); // Re-ejecuta cuando la URL cambia

// Cuando el usuario selecciona manualmente, usar el state local
const updateField = (field: keyof FormState, value: string) => {
  setForm((current) => ({ ...current, [field]: value }));
  setSubmitted(false);
  setErrors((current) => ({ ...current, [field]: undefined }));
};
```

**Ventajas:**
- Control fino sobre cuándo actualizar el state del formulario
- Permite distinguir entre preselección automática y selección manual
- También resuelve los escenarios 2 y 3

### Opción C: Mantener actualización manual mediante navegación

Conservar el `useEffect` actual con `[]` y añadir un enlace o botón "Actualizar preselección" que el usuario puede hacer clic cuando necesite refrescar el parámetro `?tipo` desde la URL. **No recomendado** por violar el principio de "experiencia esperada" (el usuario espera que los parámetros de URL se reflejen automáticamente).

## Recomendación

**Opción A** es la más alineada con las reglas del prompt:
- Usa el mecanismo nativo de Next.js (`useSearchParams`)
- No agrega dependencias externas
- Resuelve los escenarios 2 y 3 (navegación SPA y navegador)
- Mantiene la lógica de validación existente (`PROJECT_TYPES` filter)
- Es el patrón recomendado por la documentación de Next.js para este caso de uso

## Pruebas recomendadas (después de implementar la solución)

1. **Carga inicial con parámetro válido:** Navegar a `/contacto?tipo=desarrollo` y verificar que el `<select>` muestre "Desarrollo de software a medida" preseleccionado.
2. **Navegación SPA hacia otro `?tipo`:** Desde `/contacto?tipo=desarrollo` navegar a `/contacto?tipo=hibrido` (dentro misma sesión) y verificar que el `<select>` ahora muestre "Desarrollo híbrido".
3. **Atrás y adelante del navegador:** Presionar el botón "Atrás" del navegador y volver adelante; verificar que el parámetro se mantenga o se sincronice correctamente.
4. **Cambio manual del selector:** Seleccionar una opción diferente manualmente y verificar que se guarda en el state.
5. **Parámetro inválido:** Navegar a `/contacto?tipo=inexistente` y verificar que el `<select>` muestre "Elegí una opción".
6. **Parámetro ausente:** Navegar a `/contacto` sin parámetros y verificar el comportamiento por defecto.
7. **Preservación de otros parámetros:** Navegar con `?otro_param=valor` y verificar que el sistema no rompe (aunque no debería preservarlos automáticamente, no debe causar errores).

## Estado de la Etapa 2

**PENDIENTE DE IMPLEMENTACIÓN** — La resolución teórica y los hallazgos están documentados. Se requiere implementar la solución (usando `useSearchParams` de Next.js) y luego ejecutar las pruebas enumeradas arriba.

**No se realizaron modificaciones de código** durante la auditoría (fase de inspección y documentación). La implementación real quedaría pendiente de la aprobación y el posterior commit (no permitido en el scope actual "no commits, pushes ni deploys"), pero el presente dictamen documenta el camino a seguir.

## Próximo paso

**Etapa 3 — P3: Catálogo público** — Ejecutar únicamente después de aprobar la resolución de la Etapa 2 (después de implementar la corrección en `ContactSection` y verificar las pruebas).

---
*Resolución generada el Sat Dec 12 2026 sobre base del monorepo modernotech y la inspección de `src/components/ContactSection.tsx`*
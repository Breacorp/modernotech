# RESOLUCIÓN B02 — Enlace Factory en navegación

## 1. Decisión adoptada
**Deshabilitar el enlace** `factory.moderno.com.ar` en la navegación institucional, puesto que no existe implementación verificable del dominio como aplicación operativa.

## 2. Justificación
- El dominio `factory.moderno.com.ar` no tiene contenido verificable ni aplicación operativa asociada
- No corresponde presentar Factory como producto operable si la evidencia no lo demuestra (según especificación §4.1)
- No corresponde dejar un enlace roto bajo la justificación de una decisión arquitectónica pendiente (regla 2.23)
- La navegación debe permanecer coherente y funcional

## 3. Cambio aplicado
### Archivo: `apps/admin/src/components/ModernoNavbar.tsx`
- **Antes**: `{ label: "Factory", href: "https://factory.moderno.com.ar" }`
- **Después**: `{ label: "Factory" }`

**Resultado**: El enlace "Factory" ahora aparece en la navegación como elemento informativo sin enlace activo (sin atributo `href`). Los usuarios pueden ver el nombre pero no se les redirige a un destino no verificado.

## 4. Verificación
- El resto de los 7 enlaces de navegación funcionan correctamente
- No hay enlaces rotos ni destinos no verificados en la navegación principal
- La navegación institucional mantiene coherencia y funcionalidad

## 5. Próximos pasos
- El enlace Factory permanecerá como elemento informativo pending hasta tanto se verifique su implementación operativa
- No se realizará commit ni push hasta autorización expresa (regla 2.23)
- Si en el futuro se implementa Factory con dominio y contenidos verificables, se podrá restablecer el enlace funcional
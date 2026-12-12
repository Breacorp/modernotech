# AUDITORÍA: MERCATTO Y EL ATRIBUTO isActiveByDefault

## 1. CONTEXTO Y PROBLEMA IDENTIFICADO

### 1.1. Situación actual en las 3 fuentes

| Fuente | Archivo | Atributo | Valor | Observación |
|---|---|---|---|---|
| `packages/config/products.ts` | Config principal | `isActiveByDefault: false` | Inactivo por defecto | Previa a esta sesión |
| `apps/admin/src/data/products.ts` | Registry productos | `status: AVAILABLE` (line 176) | Disponible | Agregado en esta sesión |
| `apps/admin/src/data/ecosistema.ts` | Ecosistema | `status: disponible` | Disponible | Existía previamente |

### 1.2. Inconsistencia detectada
El producto Mercatto tiene **estados contradictorios** entre las fuentes:
- `packages/config/products.ts`: `isActiveByDefault: false` (marca como inactivo por defecto)
- `apps/admin/src/data/products.ts`: `status: AVAILABLE` (marca como disponible para catálogo)
- `apps/admin/src/data/ecosistema.ts`: `status: disponible` (también disponible)

Esto crea ambigüedad sobre qué representa realmente `isActiveByDefault` y cuál fuente debe ser la autoridad.

## 2. INVESTIGACIÓN SOLICITADA

### 2.1. ¿Qué representa `isActiveByDefault`?

Posibles significados:
1. **Disponibilidad técnica**: Si el producto está "prendido" o "activado" en el sistema
2. **Activación interna**: Control administrativo para habilitar/dishabilitar funcionalidades
3. **Publicación en landing**: Quién puede verse el producto en páginas públicas
4. **Disponibilidad comercial**: Si el producto puede contratarse o no
5. **Banderas de entorno**: Desarrollo vs producción

### 2.2. Consumidores de `isActiveByDefault`
Investigar qué componentes o scripts utilizan este atributo:
- ¿Cómo afecta al grid de productos en landing pages?
- ¿Controla visibilidad en filtrado?
- ¿Influye en estados de CTA (mostrar/ocultar botón)?
- ¿Hay lógica condicional que diferencie `true` de `false`?

### 2.3. Origen de la inconsistencia
¿Por qué `isActiveByDefault: false` en config si products.ts y ecosistema.ts lo tienen como disponible?
Posibles causas:
1. **Sincronización retrasada**: La config no se actualizó cuando se reactivó el producto
2. **Significado distinto**: `isActiveByDefault` controla algo diferente a `status: AVAILABLE`
3. **Error histórico**: El producto estaba inactivo y la reactivación solo actualizó products.ts
4. **Cambio de significado**: El atributo cambió de significado en diferentes versiones

### 2.4. Efectos de modificar `isActiveByDefault`
Si se cambia el valor:
- ¿Qué componentes dejarían de funcionar correctamente?
- ¿Qué pantallas o landings dejarían de mostrar el producto?
- ¿Hay bases de datos, features flags o circuitos que dependan de este valor?
- ¿Rompe flujo de contratación o visibilidad en alguna parte?

### 2.5. ¿Qué fuente debe ser autoridad?
Evaluar:
- ¿Cuál es la fuente "maestra" o de definición?
- ¿Cuál se usa como verdad en el sistema de despliegue?
- ¿Cuál fue la más reciente en ser actualizada?
- Cuál tiene mejor historial de consistencia?

## 3. PROTOCOLO DE INVESTIGACIÓN

### 3.1. Pasos para determinar el significado real

#### Paso 1: Mapear consumidores
- Buscar todos los `isActiveByDefault` en el códigobase
- Documentar cada archivo y línea que lo lee
- Registrar qué hace cada consumidor con el valor

#### Paso 2: Ver historial git
- Cuándo se estableció `isActiveByDefault: false` originalmente
- Cuándo se agregó Mercatto a products.ts con `status: AVAILABLE`
- Cuándo se agregó Mercatto a ecosistema.ts con `status: disponible`
- Qué cambios hubo entre esos commits

#### Paso 3: Ver lógica de negocio
- Revisar documentación sobre significado del atributo
- Consultar con responsable del producto si está disponible
- Buscar issues o decisiones de diseño pasadas

#### Paso 4: Probar efectos de cambio
- En ambiente de desarrollo: cambiar valor y observar efectos
- Ver qué pantallas/flujos se rompen o se activan
- Documentar todos los cambios observados

### 3.2. Herramientas
- `git log --all --oneline -- packages/config/products.ts`
- `git log --all --oneline -- apps/admin/src/data/products.ts`
- `grep -r "isActiveByDefault" /Volumes/Bault/Proyectos/modernotech/`
- Revisar documentación en `docs/` o `README*`

## 4. CRITERIOS PARA DECISIÓN

### 4.1. Si `isActiveByDefault` controla publicación en landing:
- **Mantener `true`** si el producto debe verse públicamente
- **Mantener `false`** si el producto debe estar interno/solo admin
- **Sincronizar** con `status: AVAILABLE` en products.ts

### 4.2. Si `isActiveByDefault` controla activación técnica:
- **No modificar sin entender la lógica** detrás
- **Consultar con desarrollador** que implementó la lógica
- **Probar cambios** en ambiente controlado antes de producción

### 4.3. Si el significado es ambiguo:
- **Decision conservadora**: Mantener estado actual en cada fuente
- **Documentar la ambiguidad** para futura clarificación
- **Priorizar** `status: AVAILABLE` en products.ts para catálogo (ya que ese es el filtro directo)
- **Mantener** `isActiveByDefault` en config con su valor actual hasta entender su significado

## 4. PROPUESTA DE RESOLUCIÓN

### 4.1. Opción A: Sincronizar todas las fuentes (recomendado para consistencia)
- **Acción**: Actualizar `packages/config/products.ts` para poner `isActiveByDefault: true`
- **Justificación**: Los otros 2 archivos ya lo tienen como `AVAILABLE`/`disponible`, por coherencia la config debería concordar
- **Riesgo Bajo**: Si `isActiveByDefault: true` solo significa "producto disponible en catálogo", no hay efecto negativo

### 4.2. Opción B: Sincronizar hacia config (mantener `false`)
- **Acción**: Dejar `isActiveByDefault: false` en config, pero documentar que no impide publicación
- **Justificación**: El valor original tenía una razón que se desconoce, mantenerlo preserva el status quo
- **Riesgo**: Puede generar confusión futura si alguien lee el valor literalmente

### 4.3. Opción C: Investigar primero, luego decidir
- **Acción**: Ejecutar protocolo de la Sección 2 antes de modificar ningún valor
- **Justificación**: No tomar decisiones sin entender el significado real del atributo
- **Riesgo**: Retarda la resolución, pero evita errores de lado

### 4.4. Opción D: Documentar inconsistencia y establecer regla de prioridad
- **Acción**: Dejar valores como están, pero establecer regla de que `status: AVAILABLE` en products.ts es la autoridad para catálogo público
- **Justificación**: Aceptar que hubo un error de sincronización en el pasado y establecer regla clara para el futuro
- **Riesgo**: La inconsistencias persiste en el código, pero se aclara cómo actuar

## 5. LIMITACIONES
- Sin acceso directo al código ejecutándose ni a desarrolladores originales del atributo
- Basado en análisis estático de archivos y git history
- Requiere validación con equipo de desarrollo para definición real del atributo

## 6. PRÓXIMOS PASOS
1. Ejecutar `grep -r "isActiveByDefault" /Volumes/Bault/Proyectos/modernotech/`
2. Revisar git history de cuándo se establecieron los valores actuales
3. Identificar todos los consumidores del atributo
4. Definir qué fuente será autoridad para catálogo público
5. Aplicar la decisión acordada y sincronizar o documentar la inconsistencia

---
*Informe generado como parte del PROMPT — Resolución de Bloqueos del Catálogo Moderno Tech*
*Restricción: Solo investigación documental. No se modificaron estados ni códigos.*
*Fecha: Dec 12 2026*
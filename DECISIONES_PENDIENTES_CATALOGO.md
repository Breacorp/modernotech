# DECISIONES PENDIENTES PARA INTEGRACIÓN DEL CATÁLOGO

## 1. RESUMEN EJECUTIVO

Este documento sintetiza las tres decisiones pendientes identificadas en la auditoría final y propone resoluciones documentales para autorizar la integración definitiva del catálogo institucional.

**Estado actual**: La integración está CONDICIONAL. No se puede aprobar la publicación de los 6 productos como AVAILABLE sin resolver los bloqueos documentados.

**3 preguntas que deben responderse sin ambigüedad** (delPrompt anterior):
1. ¿Qué productos funcionan realmente?
2. ¿Cuáles pueden ofrecerse comercialmente?
3. ¿Cuáles estamos autorizados a presentar en moderno.com.ar?

---

## 2. DECISIÓN 1: ACADEMIA ONLINE

### 2.1. Hallazgos
- **Estado previo**: dominio academy.moderno.com.ar devolvía 404 (auditorías previas)
- **Estado actual (post-sesión)**: products.ts y ecosistema.ts lo tienen como `AVAILABLE`/`disponible`, pero **sin verificación nueva de funcionamiento**
- **Riesgo**: Clasificarlo AVAILABLE sin evidencia nueva viola "No inventar tecnologías"

### 2.2. Criterios de clasificación (del Informe_VERIFICACION_ACADEMIA_ONLINE.md)
| Condición | Clasificación | CTA |
|---|---|---|
| Funcionamiento verificado | AVAILABLE | "Inscribirse" |
| Desarrollo activo sin disponibilidad | COMING SOON | "Próximamente" - sin CTA de inscripción |
| Sin evidencia de actividad | NO VERIFICADO | Sin CTA de inscripción |
| Dominio con problemas (404, caído) | No verificado/Bloqueado | Sin CTA |

### 2.3. Decisión propuesta
**NO autorizar clasificación AVAILABLE sin evidencia nueva de funcionamiento.**

### 2.4. Acción recomendada
1. **Ejecutar verificación técnica** (DNS, TLS, HTTP, contenido) de academy.moderno.com.ar
2. **Según resultado**:
   - **Si funciona**: Clasificar como AVAILABLE, actualizar products.ts/ecosistema.ts, habilitar CTA "Inscribirse"
   - **Si hay desarrollo activo pero sin disponibilidad**: Clasificar como COMING SOON, quitar CTA de inscripción, mostrar info descriptiva
   - **Si no hay evidencia**: Mantener como NO VERIFICADO, excluir del grid de productos con CTA, mantener solo información descriptiva

### 2.4. Restricción
- **No modificar products.ts** hasta tener evidencia nueva
- **No asignar COMING SOON** sin documentación de desarrollo activo
- **No presentar en grid** con CTA de inscripción sin verificación

---

## 3. DECISIÓN 2: MERCATTO Y isActiveByDefault

### 3.1. Hallazgos
- **Inconsistencia**: `isActiveByDefault: false` en `packages/config/products.ts` vs `status: AVAILABLE` en products.ts y `status: disponible` en ecosistema.ts
- **3 opciones identificadas** (del AUDITORIA_MERCATTO_Y_ACTIVE_DEFAULT.md):
  - **Opción A**: Sincronizar config a `true` (recomendado para consistencia)
  - **Opción B**: Mantener `false` en config, documentar que no impide publicación
  - **Opción C**: Investigar primero, luego decidir (conservador)

### 3.2. Criterios para decisión
- **Si `isActiveByDefault` controla publicación en landing**: Sincronizar con `status: AVAILABLE`
- **Si controla activación técnica**: No modificar sin entender lógica, consultar desarrollador
- **Si significado es ambiguo**: Mantener estado actual, establecer regla de prioridad

### 3.3. Decisión propuesta
**Sincronizar `isActiveByDefault: true` en `packages/config/products.ts`, con documentación.**

### 3.4. Justificación
1. **Consistencia**: Los otros 2 archivos ya lo tienen como disponible, la config debería concordar
2. **Significado probable**: `isActiveByDefault: true` = "producto disponible en catálogo público", no necesariamente "activado técnicamente"
3. **Riesgo bajo**: Si el atributo solo afecta visibilidad en catálogo, no hay efecto negativo en funcionamiento
4. **Autoridad**: `status: AVAILABLE` en products.ts es la autoridad directa para el catálogo; `isActiveByDefault` en config debería alinearse

### 3.4. Acción recomendada
1. **Actualizar** `packages/config/products.ts`: cambiar `isActiveByDefault: false` a `isActiveByDefault: true`
2. **Añadir nota documentada** en el archivo explicando la sincronización
3. **Verificar que consumidores no se rompan**: Revisar lógica que lee este atributo en apps/admin
4. **Documentar decisión** en este archivo DECISIONES_PENDIENTES_CATALOGO.md

### 3.5. Restricción
- **No modificar sin antes mapear consumidores** (protocolo Sección 2.1 del AUDITORIA_MERCATTO_Y_ACTIVE_DEFAULT.md)
- **Probar en ambiente de desarrollo** antes de producir
- **Documentar todos los cambios** observados

---

## 4. DECISIÓN 3: VERIFICACIÓN DE PRODUCTOS Y DOMINIOS

### 4.1. Hallazgos
- **5 dominios a verificar**: access, play, hosting, mercatto, pay
- **Diferenciación clave**: Acceso a aplicación vs. contratación comercial
- **Clases de resultado** (del VERIFICACION_DOMINIOS_PRODUCTOS.md):
  - AVAILABLE: Dominio operativo + circuito comercial visible + CTA funcional
  - ACCESO A APLICACIÓN: Dominio operativo + aplicación funcional + sin circuito comercial
  - NO VERIFICADO: Sin evidencia suficiente
  - SIN DISPONIBILIDAD: Errores técnicos, 404, sin HTTPS

### 4.2. Clasificación preliminar (sin verificación nueva)

| Producto | Dominio | Clasificación Preliminar | Paso Siguiente |
|---|---|---|---|
| Moderno Access | access.moderno.com.ar | **AVAILABLE** ✅ | Evidencia consistente, dominios operativos previos |
| Moderno Play | play.moderno.com.ar | **AVAILABLE** ✅ | Evidencia consistente, dominios operativos previos |
| Hosting Premium | hosting/moderno.com.ar | **AVAILABLE** ⚠️ | Requerir verificación operativa actual |
| Mercatto | mercatto.moderno.com.ar | **NO VERIFICADO** ⚠️ | Pendiente de resolver isActiveByDefault |
| Moderno Pay | pay.moderno.com.ar | **AVAILABLE** ⚠️ | Autoridad comercial, verificar en todas fuentes |

### 4.3. Protocolo de verificación a ejecutar

#### Para cada dominio:
1. **DNS**: `dig <dominio>` - IPs, registrador, fechas
2. **TLS**: `openssl s_client` - certificado, fechas de vigencia
3. **HTTP**: `curl -I` y `curl -s` - código estado, headers, contenido
4. **Análisis**: ¿Hay circuito comercial visible? ¿Precios? ¿Formularios? ¿Login?
5. **Clasificar** según clases 4.2

#### Registrar para cada uno:
- DNS, TLS, HTTP, redirecciones
- Página de destino y funcionalidades visibles
- Acceso o registro posible
- Función real del CTA (acceso vs comercial)
- Disponibilidad comercial demostrable

### 4.3. Decisión propuesta
**Ejecutar protocolo de verificación técnica y comercial de los 5 dominios.**

### 4.4. Según resultados, clasificar cada uno:
- **Si los 5 dan AVAILABLE**: Pod autorizar integración definitiva del catálogo con los 6 productos
- **Si algunos son ACCESO A APLICACIÓN**: Clasificar esos sin CTA comercial, otros con CTA
- **Si algunos son NO VERIFICADO/SIN DISPONIBILIDAD**: Quitar CTA comercial, mantener solo información descriptiva
- **Actualizar products.ts y ecosistema.ts** según clasificaciones finales

### 4.5. Restricción crítica
- **No declarar AVAILABLE ningún producto basándose solo en HTTP 200**
- **No asumir que dominio activo = circuito comercial**
- **Diferenciar estrictamente**: acceso a app ≠ posibilidad de contratar
- **No modificar states** en products.ts hasta tener evidencia nueva

---

## 5. REGLAS GENERALES TRANSVERSALES

### 5.1. Nuevas reglas para prevenir futuras contradicciones

| Qué NO se debe asumir | Qué SÍ se debe hacer |
|---|---|
| AVAILABLE significa comercialmente disponible | Verificar circuito comercial visible |
| isActiveByDefault: true autoriza publicación | Mapear consumidores y documentar significado |
| HTTP 200 demuestra funcionamiento | Analizar contenido y funcionalidades reales |
| Un dominio activo demuestra circuito de contratación | Buscar planes, precios, formularios de pago |

### 5.2. Regla de oro para catálogo futuro
> **La landing institucional no debe presentar como disponible algo que no tiene evidencia de funcionamiento comercial.**

Cualquier incorporación futura debe pasar por:
1. Verificación técnica (DNS, TLS, HTTP, contenido)
2. Verificación comercial (precios visibles, formularios, gateway de pago)
3. Diferenciación acceso vs. contratación
4. Documentación de la clasificación y evidencia

---

## 6. PROXIMOS PASOS PARA CERRAR EL CATÁLOGO

### 5.1. Orden prioritario
1. **Ejecutar verificación** de academy.moderno.com.ar (Decisión 1)
2. **Actualizar** `isActiveByDefault` en config (Decisión 2), con mapeo de consumidores
3. **Verificar los 5 dominios** (Decisión 3): access, play, hosting, mercatto, pay
4. **Clasificar cada uno** según clases AVAILABLE/ACCESO A APLICACIÓN/NO VERIFICADO
5. **Actualizar products.ts y ecosistema.ts** según clasificaciones finales
6. **Definir CTA apropiado** en landing pages según cada clasificación
7. **Documentar todo** en DECISIONES_PENDIENTES_CATALOGO.md

### 5.2. Checklist para aprobado definitivo
- [ ] Academia Online: verificada y clasificada (no AVAILABLE sin evidencia)
- [ ] Mercatto: isActiveByDefault sincronizado, documentado
- [ ] access.moderno.com.ar: verificado como AVAILABLE o ACCESO A APLICACIÓN
- [ ] play.moderno.com.ar: verificado como AVAILABLE o ACCESO A APLICACIÓN
- [ ] hosting.moderno.com.ar: verificado como AVAILABLE o ACCESO A APLICACIÓN
- [ ] mercatto.moderno.com.ar: verificado y clasificado
- [ ] pay.moderno.com.ar: verificado como AVAILABLE (autoridad comercial)
- [ ] Todos los CTA en landing pages acoplados a clasificación correcta
- [ ] Documentos INFORME_VERIFICACION_ACADEMIA_ONLINE.md, AUDITORIA_MERCATTO_Y_ACTIVE_DEFAULT.md, VERIFICACION_DOMINIOS_PRODUCTOS.md completos
- [ ] Sin estados inventados, sin datos falsificados, sin circuits no verificados

### 5.3. Resultado esperado
Una vez completados estos pasos, podrán responderse sin ambigüedad las 3 preguntas finales:
1. **¿Qué productos funcionan realmente?** -> Cada uno clasificado según evidencia
2. **¿Cuáles pueden ofrecerse comercialmente?** -> Solo los que tengan circuito comercial visible + CTA funcional
3. **¿Cuáles estamos autorizados a presentar en moderno.com.ar?** -> Los que pasen los 2 filtros anteriores

---

## 7. CONCLUSIÓN

**La integración definitiva del catálogo está CONDICIONAL por resolver estos 3 bloqueos.**

Una vez ejecutadas las verificaciones técnicas y comerciales propuestas, y tomadas las decisiones documentales aquí propuestas, podrá autorizarse la integración del catálogo institucional con la clasificación final de cada producto.

**El resultado debe permitir responder tres preguntas sin ambigüedades:**
1. ¿Qué productos funcionan realmente?
2. ¿Cuáles pueden ofrecirse comercialmente?
3. ¿Cuáles estamos autorizados a presentar en moderno.com.ar?

**Solo cuando tengamos esas respuestas, podremos cerrar la clasificación y recién entonces implementar el catálogo canónico y el grid visual.**

**No aprobaría todavía la publicación de los seis productos como disponibles.** Estos informes y decisiones pendientes son el puente necesario hacia esa autorización.

---
*Informe generado como parte del PROMPT — Resolución de Bloqueos del Catálogo Moderno Tech*
*Restricciones aplicadas: Solo auditoría y correcciones documentales. No se modificó código ni fuentes de productos. No commits, pushes ni despliegues.*
*Fecha: Dec 12 2026*
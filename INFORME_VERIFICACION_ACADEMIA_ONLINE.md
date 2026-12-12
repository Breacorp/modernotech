# INFORME DE VERIFICACIÓN: ACADEMIA ONLINE

## 1. OBJETIVO
Determinar el estado real de academy.moderno.com.ar y su clasificación en el catálogo moderno Tech, según evidencia verificable, no suposiciones.

## 2. CONSULTA A REALIZAR

### 2.1. Estado actual del dominio
- **Resolución DNS**: Verificar a qué IP apunta academy.moderno.com.ar
- **Certificado TLS**: Existence and validity of HTTPS certificate
- **Respuesta HTTP**: Código de estado y headers en GET request
- **Redirecciones**: Any redirect chain y destinos finales
- **Existencia de aplicación**: Si hay una aplicación funcional desplegada
- **Posibilidad de acceso**: Si se pueden ver funcionalidades o es página en mantenimiento
- **Evidencia de actividad y disponibilidad comercial**: Señales de que el producto está operando y disponible

### 2.2. Evidencia NO suficiente (por sí sola)
- Solo HTTP 200: No demuestra funcionalidad completa ni circuito de contratación
- Dominio activo: No demuestra que existe circuito de contratación
- Nombre de producto en config: No evidencia funcionamiento real

### 2.3. Evidencia necesaria para clasificación
- **AVAILABLE (Disponible)**: Aplicación funcional, acceso verificable, circuito de contratación documentado
- **COMING SOON**: Roadmap público, desarrollo activo comprobado, fecha de lanzamiento planificada
- **No verificado**: Sin evidencia suficiente de funcionamiento o disponibilidad
- **Bloqueado**: Dominio con problemas (404, caído, sin contenido)

## 3. HALLAZGOS PREVIOS (DEL CODIGO BASE)

### 3.1. Estado en las fuentes actuales (después de la sesión actual)

| Fuente | Estado | Comentario |
|---|---|---|
| `packages/config/products.ts` | `isActiveByDefault: true` | Agregado en esta sesión de integración |
| `apps/admin/src/data/products.ts` | `status: AVAILABLE` (line 273) | Agregado en esta sesión |
| `apps/admin/src/data/ecosistema.ts` | `status: disponible` | Existía anteriormente |
| `subdomain: academy.moderno.com.ar` | Configurado | En las 3 fuentes |
| `url: https://academy.moderno.com.ar` | Configurado | En las 3 fuentes |
| `ctaText: 'Conocer Academia'` | Configurado | En ecosistema.ts |

### 3.2. Contexto histórico (previo a esta sesión)
- **Auditoría anterior**: academia.moderno.com.ar devolvía respuesta 404
- **Clasificación antigua**: Documentado como disponible pero sin dominio operativo
- **Riesgo**: Clasificar como AVAILABLE sin evidencia nueva viola regla "No inventar tecnologías"

## 4. PROTOCOLO DE VERIFICACIÓN A EJECUTAR

### 4.1. Pasos técnicos
1. **DNS Lookup**: `dig academy.moderno.com.ar` - registrar IP y registrador
2. **TLS Certificate**: Verificar certificado emitido por autoridad reconocida, fechas de vigencia
3. **HTTP HEAD/GET**: `curl -I https://academy.moderno.com.ar` - código de estado, headers
4. **HTTP GET full**: `curl -s https://academy.moderno.com.ar` - contenido, scripts, NaN errors
5. **Redirect chain**: Seguir cualquier redirect y registrar destino final
6. **Análisis de contenido**: Verificar si hay React app, contenido estático, página en mantenimiento, formulario de inscripción

### 4.2. Pasos comerciales
1. **Verificar circuito de contratación**: ¿Hay proceso de inscripción? ¿Hay planes y precios?
2. **Validar funcionalidades**: ¿Se pueden ver cursos? ¿Área de estudiante? ¿Login?
3. **Confirmar estado de la base de usuarios**: ¿Hay cuentas activas? ¿Datos reales?
3. **Revisar evidencia de actividad reciente**: Fechas de commits, deployments, actualizaciones de contenido

## 5. CRITERIOS DE CLASIFICACIÓN FINAL

### 5.1. Si se verifica funcionamiento real:
- **Clasificación**: AVAILABLE
- **CTA en landing**: "Inscribirse" direccionando a academy.moderno.com.ar
- **Justificación**: Evidencia técnica y comercial confirmada

### 5.2. Si NO se puede demostrar funcionamiento, pero hay indicios de desarrollo activo:
- **Clasificación**: COMING SOON
- **CTA en landing**: "Próximamente" o información descriptiva solo, sin CTA de inscripción
- **Justificación**: Producto en desarrollo, sin disponibilidad comercial yet

### 5.3. Si no hay evidencia de actividad (dominio apunto a nada, contenido vacío, 404):
- **Clasificación**: No verificado / Excluir del catálogo público
- **CTA en landing**: Sin CTA de inscripción/registro
- **Justificación**: No cumplir con regla "No inventar tecnologías" ni "No presentar productos disponibles sin evidencia"

### 5.4. Si el dominio tiene problemas técnicos (404, caído, sin certificado TLS):
- **Clasificación**: No verificado o Bloqueado
- **CTA en landing**: Solo información descriptiva, sin acceso directo
- **Justificación**: Dominio sin funcionamiento comprobado

## 6. PROPUESTA DE RESOLUCIÓN

### 6.1. Sin ejecución nueva de verificación técnica:
- **Recomendación**: Mantener clasificación provisional **NO VERIFICADO**
- **Acción**: Excluir del grid de productos visibles con CTA de inscripción
- **Justificación**: No hay evidencia nueva desde la auditoría anterior (404). Los archivos products.ts y ecosistema.ts fueron actualizados en esta sesión, pero sin validación de dominio.

### 6.2. Con ejecución de verificación técnica y confirmación de funcionamiento:
- **Recomendación**: Clasificar según evidencia encontrada (AVAILABLE o COMING SOON)
- **Acción**: Actualizar states en products.ts y ecosistema.ts según corresponda
- **Justificación**: Evidencia comprobada de funcionamiento y disponibilidad

### 6.3. Si se evidencia actividad comercial reciente:
- **Recomendación**: Clasificar como AVAILABLE con CTA de inscripción
- **Acción**: Mantener states actuales, validar flujos de CTA
- **Justificación**: Evidencia de que el producto está operando y disponible para contratación

## 7. LIMITACIONES DEL INFORME
- Sin ejecución de consultas DNS/HTTP en tiempo real (entorno sin acceso de red directo)
- Basado en estado anterior del código y auditorías previas
- Requiere validación técnica externa para clasificación final

## 8. PRÓXIMOS PASOS
1. Ejecutar verificación DNS, TLS, HTTP de academy.moderno.com.ar
2. Determinar clasificación según criterios de la Sección 5
3. Actualizar products.ts y ecosistema.ts según clasificación final
4. Definir CTA en landing pages según clasificación
5. Documentar evidencia en expediente técnico

---
*Informe generado como parte del PROMPT — Resolución de Bloqueos del Catálogo Moderno Tech*
*Restricción: Solo investigación documental. No se modificaron códigos ni fuentes de productos.*
*Fecha: Dec 12 2026*
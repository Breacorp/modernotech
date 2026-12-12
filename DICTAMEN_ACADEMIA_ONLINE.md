# DICTAMEN ESPECIAL: ACADEMIA ONLINE

## 1. CONTEXTO PREVIO Y BLOQUEO ACTUAL

### 1.1. Hallazgos anteriores
- **Auditorías previas**: dominio `academy.moderno.com.ar` devolvía respuesta **404**
- **Estado posterior a sesión de integración**: 
  - `packages/config/products.ts`: `isActiveByDefault: true` (agregado en esta sesión)
  - `apps/admin/src/data/products.ts`: `status: AVAILABLE` (agregado en esta sesión, line 273)
  - `apps/admin/src/data/ecosistema.ts`: `status: disponible` (existía previamente), subdomain: academy.moderno.com.ar

### 1.2. Riesgo identificado
Clasificar a Academia Online como `AVAILABLE` sin evidencia nueva de funcionamiento viola la regla fundamental:
> **"No inventar tecnologías"** y **"No presentar productos disponibles sin evidencia"**

## 3. PROTOCOLO DE VERIFICACIÓN INDEPENDIENTE

### 3.1. pasos técnicos a ejecutar
1. **DNS Lookup**: `dig academy.moderno.com.ar` - IP, registrador, fechas
2. **TLS Certificate**: `openssl s_client` - emisor, vigencia, validación
3. **HTTP HEAD/GET**: `curl -I` y `curl -s` - código estado, headers, contenido
4. **Análisis de contenido**: Framework detectado, funcionalidades visibles, forma de acceso
5. **Evidencia de actividad**: ¿Hay aplicación funcional? ¿Hay circuito de inscripción? ¿Hay planes y precios?

### 3.2. pasos comerciales a investigar
1. **Inscripciones activas**: ¿Hay formulario de registro visible?
2. **Planes y precios**: ¿Se ven públicamente o requieren login?
3. **Modalidad comercial**: Suscripción, pago único, solicitud de cotización, acceso por invitación
4. **CTA funcional**: ¿El botón "Inscribirse" lleva a un circuito de contratación?

## 4. CRITERIOS DE CLASIFICACIÓN (Según Evidencia)

| Condición | Clasificación | CTA autorizada |
|-----------|---------------|----------------|
| Funcionamiento verificado + circuito comercial | `AVAILABLE` | "Inscribirse" (direccionando a dominio) |
| Desarrollo activo sin disponibilidad comercial | `COMING SOON` | "Próximamente" (info descriptiva, sin CTA de inscripción) |
| Sin evidencia de actividad | `NO VERIFICADO` | Sin CTA de inscripción/registro |
| Dominio con errores (404, caído) | `NO VERIFICADO` / `BLOQUEADO` | Sin CTA, solo información descriptiva |

## 4. CLAUSULA DE SEGURIDAD
> **No autorizaré clasificación `AVAILABLE` para Academia Online basándome únicamente en HTTP 200 o en que aparezca en los archivos de configuración agregados durante esta sesión.**

La clasificación requiere evidencia técnica y comercial comprobada de funcionamiento real, no la mera existencia en archivos de producto.

## 5. PASO ACTUAL
Academia Online permanece en estado **`NO VERIFICADO`** hasta la ejecución del protocolo de verificación técnico y comercial independiente.

Cualquier clasificación diferente requeriría:
1. Ejecución efectiva del protocolo de verificación (DNS, TLS, HTTP, contenido)
2. Confirmación de circuito comercial visible
3. Documentación de la evidencia en expediente técnico

---
*Informe generado para FASE 1B — Dictamen Academia Online*
*Restricción: No cambiar estado a AVAILABLE sin evidencia nueva. Mantener bloqueado sin CTA hasta verificación completa.*
*Fecha: Dec 12 2026*
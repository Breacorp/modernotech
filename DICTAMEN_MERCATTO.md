# DICTAMEN ESPECIAL: MERCATTO

## 1. CONTEXTO DE INCONSISTENCIA
Actualmente existen tres fuentes con estados diferentes para Mercatto:

| Fuente | Atributo | Valor |
|--------|----------|-------|
| `packages/config/products.ts` | `isActiveByDefault` | `false` |
| `apps/admin/src/data/products.ts` | `status` | `AVAILABLE` |
| `apps/admin/src/data/ecosistema.ts` | `status` | `disponible` |

## 2. PROHIBICIÓN DE DECISIONES PREMATURAS
Queda expresamente prohibido:
- Sincronizar `isActiveByDefault` sin antes mapear sus consumidores
- Asumir que `AVAILABLE` en products.ts equivale a `isActiveByDefault: true`
- Modificar estados sin demostrar el efecto en los componentes consumidores
- Crear contradicciones adicionales para resolver la existente

## 3. OBSERVACIONES SOBRE LA DISCREPANCIA
1. `packages/config/products.ts` es el archivo de configuración principal con `isActiveByDefault: false`
2. `apps/admin/src/data/products.ts` es el registry de productos con `status: AVAILABLE`
3. `apps/admin/src/data/ecosistema.ts` refleja `status: disponible`

La discrepancia necesita investigación propia antes de tomar cualquier decisión de clasificación o integración.

## 4. CLASIFICACIÓN TEMPORAL SIN MODIFICACIÓN
Hasta tanto se ejecute la investigación sobre consumidores de `isActiveByDefault`, la clasificación comercial de Mercatto debe mantenerse en `unknown` o `unverified`, sin asignar `AVAILABLE` ni `COMING SOON` con CTA de contratación.

## 5. PASOS PREVIOS OBLIGATORIOS
Antes de cualquier cambio en este dictamen, es necesario:

1. **Ejecutar** `grep -r "isActiveByDefault" /Volumes/Bault/Proyectos/modernotech/`
   - Identificar cada archivo y línea que lee este atributo
   - Documentar el contexto de cada lectura

2. **Revisar git history** de cuándo se estableció `isActiveByDefault: false` originalmente en config
   - Compare con cuándo Mercatto fue agregado a products.ts con `status: AVAILABLE`
   - Compare con cuándo Mercatto fue agregado a ecosistema.ts con `status: disponible`

3. **Identificar la semántica** mediante la documentación o decisiones de diseño pasadas
   - ¿Controla visibilidad en landing?
   - Controla activación técnica interna?
   - Controla publicación en catálogo?
   - Otro significado?

4. **Probar en ambiente de desarrollo** los efectos de cambiar el valor
   - Ver qué pantallas/flujos se activan o rompen
   - Documentar todos los comportamientos observados

5. **Sólo después** de completados los pasos 1-4, decidir:
   - Sincronizar `isActiveByDefault: true` en config (si controla visibilidad en catálogo)
   - Mantener `false` con documentación de la razón (si tiene otro significado)
   - Establecer regla de prioridad (ej. `status: AVAILABLE` en products.ts es la autoridad para catálogo público)

## 5. FORMATO DEL DICTAMEN
Una vez completada la investigación de consumidores, el dictamen clasificará a Mercatto en:
- `purchasable` / `request-quote` / `informational` / `private-beta` / `not-for-sale` / `unknown`
- Con evidencia de por qué se toma esa decisión
- Con limitaciones y hallazgos del estudio de consumidores

---
*Informe generado para FASE 1B — Dictamen Mercatto*
*Restricción: No modificar `isActiveByDefault` ni estados de productos. Solo investigación documental de consumidores.*
*Fecha: Dec 12 2026*
# ROADMAP SPRINTS MODERNO PAY — Pasos Pequeños y Ordenados

## Contexto y Restricciones

**Estado actual**: Cuatro documentos de auditoría completados (AUDITORIA_MODERNO_PAY.md, MATRIZ_COMERCIAL_MODERNO_PAY.md, PLAN_UNIFICACION_COMERCIAL.md, GAP_ANALYSIS_MODERNO_PAY.md) y cinco documentos de validación (REVISION_TECNICA_MODERNO_PAY.md, ARQUITECTURA_COMERCIAL_VALIDADA.md, MODELO_DATOS_COMERCIAL_PROPUESTO.md, PLAN_MIGRACION_COMERCIAL_VALIDADO.md).

**Restricción clave**: Aún no se ha autorizado la ejecución del Sprint 1. Toda la documentación está en fase de diseño y validación. No se realiza ningún cambio en producción, código, Supabase ni bases de datos.

**Objetivo de este roadmap**: Proponer sprints pequeños, ordenados y con criterios de aceptación claros, para ser ejecutados DESPUÉS de la aprobación explícita del propietario del proyecto.

---

## Sprint 0 — Preparación y Validación (APROBACIÓN REQUERIDA)

| Campo | Detalle |
|---|---|
| **Objetivo** | Revisar arquitectura completa, validar modelo de datos CommercialPlan, aprobar diseño antes de comenzar cualquier implementación |
| **Actividades** | 1. Reunión de validación con stakeholders (Área Comercial, Equipo de Frontend, Dueños de Productos)<br>2. Revisión de REVISION_TECNICA_MODERNO_PAY.md y ARQUITECTURA_COMERCIAL_VALIDADA.md<br>3. Aprobación del modelo `CommercialPlan` en MODELO_DATOS_COMERCIAL_PROPUESTO.md<br>4. Definición del tipo de cambio USD/ARS a utilizar<br>5. Priorización de qué planes tener en el catálogo inicial<br>6. Aprobación formal del roadmap de sprints |
| **Entregables** | ✅ Aprobación formal por parte del propietario del proyecto<br>✅ Arquitectura validada y aceptada<br>✅ Modelo de datos aceptado<br>✅ Roadmap aprobado para ejecutarse |
| **Criterio de aceptación** | El propietario del proyecto firma off en el roadmap y autoriza el Sprint 1. Sin esta firma, ningún otro sprint comienza. |
| **Riesgo si no se aprueba** | Estancamiento en fase de diseño. Los hallazgos de auditoría permanecen como documentación, pero no hay camino a implementación. |

---

## Sprint 1 — Definición del Catálogo Base

| Campo | Detalle |
|---|---|
| **Objetivo** | Crear `packages/config/commercial-plans.ts` con el plano maestro de todos los planes comerciales. Este será el single source of truth que consumirán todos los dominios. |
| **Actividades** | 1. Crear archivo `packages/config/commercial-plans.ts` siguiendo el modelo `CommercialPlan` validado en MODELO_DATOS_COMERCIAL_PROPUESTO.md<br>2. Mapear todos los planes actuales del ecosistema (cloud-individual, cloud-family, play-vip, access-consorcio, cleaner-pro, cleaner-studio, suite-bundle, etc.)<br>3. Definir `priceUsdMonthly`, `priceUsdAnnual`, `currency: "USD"`, `modality`, `entitlementTier`, `limits`, `features` para cada plan<br>4. Verificar que la suma `priceUsdMonthly × 12` sea coherente con `priceUsdAnnual` (o refleje el descuento comercial)<br>5. Revisar con dueños de productos que las `features` descriptas coinciden con la realidad operativa<br>6. Hacer `npm run build` o `next build` para verificar que no hay errores TypeScript<br>7. Commit inicial del archivo (con mensaje: `feat: create commercial-plans.ts single source of truth` — pero SIN push a producción sin autorización posterior) |
| **Archivos afectados** | `packages/config/commercial-plans.ts` (NUEVO)<br>Sin modificaciones a producción aún |
| **Riesgos** | ⚠️ Si el archivo tiene errores de sintaxis, el build fallará. <br>⚠️ Si los precios no coinciden con los actuales, habrá cambio de comportamiento. <br>⚠️ Falta de coordinación con dueños de productos puede resultar en planes incompletos. |
| **Mitigaciones** | - Hacer build local antes de commit<br>- Tener lista la feature flag strategy para togglear si hay problemas<br>- Revisión por par de dueños de productos antes de finalizar<br>- Guardar versión anterior del archivo para posible rollback |
| **Criterio de aceptación** | ✅ Archivo `commercial-plans.ts` creado sin errores de build<br>✅ Todos los planes actuales del ecosistema tienen representación<br>✅ Precios en USD definidos y coherentes (priceUsdMonthly ≤ priceUsdAnnual × 12, o con descuento lógico)<br>✅ `modality` definido para cada plan (saas/one-time/custom/consultancy)<br>✅ Archivo listo para ser consumido por el frontend en el Sprint 2<br>✅ Commit realizado en repositorio (aún en rama de desarrollo, sin deploy a producción) |

---

## Sprint 2 — Migración del Frontend

| Campo | Detalle |
|---|---|
| **Objetivo** | Actualizar `apps/admin/src/app/pricing/page.tsx` y grids de categoría para consumir del nuevo catálogo central en lugar de precios hardcodeados. |
| **Actividades** | 1. Importar `{ COMMERCIAL_PLANS }` desde `@moderno/config/products` (o ruta relativa al archivo nuevo)<br>2. Modificar `apps/admin/src/app/pricing/page.tsx` para leer precios de los planes en lugar de valores literales `$XX.XX`<br>3. Implementar toggle de periodicidad (monthly/annual) desde el estado del plan (`periodicity: 'monthly' | 'annual'`)</br>4. Agregar conversión de moneda USD → ARS usando el tipo de cambio oficial definido en Sprint 0<br>5. Actualizar grid de `#ecosistema` en moderno.com.ar para que los cards lean nombre, descripción y badge del catálogo comercial<br>6. Actualizar grids por categoría (access, play, cloud, cleaner, etc.) consumiendo `COMMERCIAL_PLANS`<br>7. Agregar fallback gracefully: si un producto no tiene plan comercial definido, mostrar "Precio bajo cotización" o el precio hardcodeado anterior como fallback<br>8. Probar en staging: verificar que pricing page muestre precios coherentes, grids muestren información consistente, no hay JavaScript errors en consola<br>9. Commit de los cambios frontend (síntesis: `feat: update pricing page and grids to consume commercial-plans` — también en rama de desarrollo, sin deploy) |
| **Archivos afectados** | `apps/admin/src/app/pricing/page.tsx`<br>`apps/admin/src/components/` (varios componentes de grid y cards)<br>`apps/admin/src/app/[productos]-product-page/` (páginas de producto individuales) |
| **Riesgos** | ⚠️ Si el feature flag no funciona bien, los precios pueden desaparecer o volverse `NaN`.<br>⚠️ Tipos de cambio USD/ARS mal definidos pueden mostrar precios absurdos en ARS.<br>⚠️ Algunos productos pueden no tener plan comercial mapeado; el sistema debe manejar gracefully. |
| **Mitigaciones** | - Feature flag strategy definida en Sprint 0 (estados: legacy/new-catalog/hybrid)<br>- Script de validación automática para verificar precios después del toggle<br>- Fallback a hardcodeados si el catálogo no tiene el plan<br>- Testing exhaustivo en staging antes de cualquier deploy |
| **Criterio de aceptación** | ✅ Pricing page muestra precios (mismos que antes o calculados del catálogo, según feature flag)<br>✅ Grids por categoría muestran precios consistentes con pricing page<br>✅ No hay errores JavaScript en consola relacionados con imports o consumo de datos<br>✅ Feature flag puede togglear entre modo "hardcodeado" y modo "catálogo central"<br>✅ Staging pasa todas las pruebas de renderizado y consistencia |

---

## Sprint 3 — Consistencia entre Dominios

| Campo | Detalle |
|---|---|
| **Objetivo** | Verificar que moderno.com.ar, subdominios individuales, pay.moderno.com.ar y factory.moderno.com.ar (cuando se implemente) muestran información consistente proveniente del catálogo comercial. |
| **Actividades** | 1. Verificar moderno.com.ar / #ecosistema: grid de cards muestra precios y información consistente con pricing page y el nuevo catálogo<br>2. Verificar subdominios individuales:<br>   - access.moderno.com.ar: precio y modalidad consistentes con catálogo central<br>   - play.moderno.com.ar: precio y modalidad consistentes<br>   - hosting.moderno.com.ar / host.moderno.com.ar: precio y modalidad consistentes<br>   - Otros subdominios con planes comerciales<br>3. Verificar pay.moderno.com.ar: como autoridad comercial, muestra el catálogo completo con planes y precios idénticos a moderno.com.ar y pricing page<br>4. Verificar factory.moderno.com.ar (cuando esté implementado): consumir el mismo `COMMERCIAL_PLANS` que los demás dominios; no duplicar información comercial; mostrar solo resumen de planes y enlaces a productos respectivos<br>5. Ejecutar script de validación automática que lea `COMMERCIAL_PLANS` y verifique que todos los dominios muestren los mismos datos para cada plan<br>6. Reportar cualquier inconsistencia encontrada y definir acciones correctivas<br>7. Commit de las validaciones y ajustes (síntesis: `feat: validate commercial consistency across domains` — rama de desarrollo) |
| **Archivos afectados** | Sin modificaciones nuevas (validaciones y ajustes sobre archivos ya modificados en Sprint 2)<br>Posibles ajustes menores en componentes que muestren inconsistencias |
| **Riesgos** | ⚠️ Si algún dominio tiene código propio que sobreeescribe el consumo del catálogo, surgirán inconsistencias.<br>⚠️ factory.moderno.com.ar, al ser nuevo, puede tener su propia lógica de precios que no coincida con el resto. |
| **Mitigaciones** | - Validaciones manuales y automáticas antes de considerar el sprint completado<br>- Definir reglas claras para factory.moderno.com.ar antes de su implementación: debe consumir COMMERCIAL_PLANS sin modificaciones<br>- Script de detección de inconsistencias que se ejecute como parte de CI/CD |
| **Criterio de aceptación** | ✅ Todos los dominios muestran el mismo precio para el mismo plan<br>✅ No hay precios hardcodeados restantes en grids o landing que contradigan al catálogo<br>✅ Script de validación automática pasa sin inconsistencias reportadas<br>✅ factory.moderno.com.ar (si existe) consume COMMERCIAL_PLANS tal como los demás dominios |

---

## Sprint 4 — Limpieza y Documentación

| Campo | Detalle |
|---|---|
| **Objetivo** | Eliminar los últimos precios hardcodeados restantes y documentar el nuevo flujo de mantenimiento de precios. |
| **Actividades** | 1. Revisar `pricing/page.tsx` y remover cualquier `{$XX.XX}` que ya no sea necesario (porque viene del catálogo central)<br>2. Revisar grids por categoría y hacer lo mismo: eliminar precios hardcodeados ya consumidos del catálogo<br>3. Revisar páginas de producto individuales (access.moderno.com.ar, play.moderno.com.ar, etc.) y eliminar cualquier precio hardcodeado restante<br>4. Ejecutar validación final para asegurar que no queden precios hardcodeados críticos<br>5. Documentar nuevo flujo de mantenimiento de precios:<br>   - ¿Quién puede agregar un nuevo plan? (Proceso: solicitud → Moderno Pay → aprobación → agregar a `commercial-plans.ts` → rebuild → deploy)<br>   - ¿Cómo se cambia el precio de un plan existente? (Modificar archivo → rebuild → deploy)<br>   - ¿Cómo se convierte USD a ARS? (Usar tipo de cambio oficial definido en Sprint 0)<br>   - ¿Cuándo se debe actualizar `entitlementTier` en Supabase? (Cuando cambie el tier del plan)<br>6. Capacitación al equipo de frontend sobre el nuevo consumo de datos (reunión interna o documento de guía)<br>7. Commit de limpieza y documentación (síntesis: `docs: add commercial price maintenance guide` y `feat: remove remaining hardcoded prices` — ramas de desarrollo) |
| **Archivos afectados** | `apps/admin/src/app/pricing/page.tsx` (limpieza de hardcodeados)<br>`apps/admin/src/components/` (limpieza de grids)<br>`apps/admin/src/app/*-product-page/` (limpieza de producto individual)<br>Documentos internos de guía de mantenimiento |
| **Riesgos** | ⚠️ Si se eliminan precios hardcodeados antes de que todos los dominios consuman el catálogo, algunas páginas pueden mostrar precios `undefined` o fallos de renderizado.<br>⚠️ La capacitación puede no ser suficiente y el equipo necesite tiempo de adaptación. |
| **Mitigaciones** | - Verificar que el feature flag esté en 'new-catalog' antes de eliminar hardcodeados<br>- Hacer testing en staging antes del commit final<br>- Documentación paso a paso con capturas de pantalla<br>- Sesión de preguntas y respuestas con el equipo de frontend |
| **Criterio de aceptación** | ✅ No quedan precios hardcodeados críticos en el frontend (definir "crítico" = aquellos que afectan CTA de compra o mostrados en áreas públicas)<br>✅ Equipo de frontend comprende el nuevo flujo y sabe cómo mantenerlo (capacitación completada)<br>✅ Documentación interna completada y publicada en repositorio o wiki interna<br>✅ Staging pasa validación final de consistencia de precios |

---

## Sprint 5 — Cierre y Validación Final

| Campo | Detalle |
|---|---|
| **Objetivo** | Validación final completa, eliminación de feature flag (quedar en modo permanente) y certificación de que el sistema está en el estado objetivo. |
| **Actividades** | 1. Ejecutar validación final completa usando el checklist de la Sección 6 del PLAN_MIGRACION_COMERCIAL_VALIDADO.md<br>2. Verificar todos los ítems del checklist (build sin errores, planes mapeados, precios coherentes, feature flag operable, grids consistentes, conversión USD/ARS correcta, sin JS errors, validación automática pasa, equipo capacitado, documentación completada)<br>3. Si todos los ítems son ✅: togglear feature flag definitivamene a `'new-catalog'` (quitar la opción de regresar a legacy)<br>4. Remover la bandera `commercialFlag` del estado del componente o simplificar la lógica condicional al modo permanente<br>5. Realizar un deploy de producción con el estado definitivo<br>6. Enviar comunicado a usuarios si hubiera cambios visibles de precio (generalmente no hay cambio si la migración es transparente)<br>7. Cerrar el epic "Unificación Comercial Moderno Pay" con reporte de cierre<br>8. Commit de cierre de epic y archivo de reporte final |
| **Archivos afectados** | Todos los archivos modificados en sprints anteriores (pricing page, grids, comerciales-plans.ts)<br>Posible nuevo archivo de reporte de cierre<br>Actualización de documentación interna |
| **Riesgos** | ⚠️ Si la validación final falla en algún ítem, no se debe togglear el feature flag definitivamente y volver a la fase de debugging.<br>⚠️ Si los usuarios reportan cambios de precio inesperados, puede haber necesidad de ajustes rápidos. |
| **Mitigaciones** | - Checklist exhaustivo antes de togglear flag definitivo<br>- Monitoreo de métricas post-deploy durante las primeras 24-48 horas<br>- Rolloback plan listo si es necesario (volver a feature flag 'legacy')<br>- Comunicación proactiva a equipo y stakeholders sobre cierre de epic |
| **Criterio de aceptación** | ✅ Checklist completo de validación final (todos los ítems ✅)<br>✅ Feature flag toggled definitivamenta a 'new-catalog' (ya no hay opción legacy)<br>✅ Deploy a producción exitoso con estado definitivo<br>✅ Reporte de cierre del epic documentado y aprobado<br>✅ Equipo notificado y alineado con nuevo estado<br>✅ Sistema en estado objetivo: single source of truth comercial operativa |

---

## Resumen Ejecutivo de la Ruta

| Sprint | Nombre | Objeto Principal | Aprobación Requerida |
|---|---|---|---|
| **Sprint 0** | Preparación y Validación | Validar arquitectura, modelo y roadmap | **Sí** - Del propietario del proyecto (PARA CONTINUAR) |
| **Sprint 1** | Definición del Catálogo Base | Crear `commercial-plans.ts` | No (es el primer paso después de aprobado Sprint 0) |
| **Sprint 2** | Migración del Frontend | Actualizar pricing page y grids | No (depués de Sprint 1) |
| **Sprint 3** | Consistencia entre Dominios | Verificar consistencia en todos los dominios | No (depués de Sprint 2) |
| **Sprint 4** | Limpieza y Documentación | Eliminar hardcodeados, documentar mantenimiento | No (depués de Sprint 3) |
| **Sprint 5** | Cierre y Validación Final | Validación definitiva, flag permanente | No (depués de Sprint 4) |

**Estado actual**: Entre Sprint 0 y Sprint 1. awaiting approval.

**Próximo hito**: Aprobación explícita del propietario del proyecto para dar inicio a Sprint 0 (aunque el sprint en sí es de validación y preparación, su aprobación es el gatekeeper para todo lo que sigue).

**Estimación de tiempo total**: De la aprobación a tener el sistema en estado definitivo (Sprint 5 completado) se estiman de 2 a 3 meses siguiendo este roadmap de 5 sprints, dependiendo de la disponibilidad del equipo y la rapidez de las revisiones y aprobaciones intermedias.

---
*Roadmap generado como parte de la Prompt 11 - Revisión Técnica y Validación de Arquitectura Comercial Moderno Pay. Todo el contenido está en fase de diseño y validación. No se han realizado modificaciones en producción, código, Supabase ni bases de datos. Todos los archivos están en el repositorio pero en estado de documentación y diseño, listos para ejecutarse tras la autorización explícita.*
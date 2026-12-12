# PLAN DE MIGRACIÓN COMERCIAL VALIDADO

## Estrategia Incremental SIN Ejecución (Fase de Diseño y Validación)

### 1. Filosofía de la Migración

**Objetivo general**: Cerrar las brechas identificadas en la auditoría y el gap analysis sin modificar producción en esta fase. El plan está diseñado para ser ejecutado despues de la aprobación del Sprint 0 (validación arquitectónica).

**Principio rector**: La migración debe ser imperceptible para el usuario final en fases iniciales. Los precios hardcodeados actuales deben seguir funcionando mientras se construye el nuevo catálogo central. Ningún usuario debería notar cambio de comportamiento hasta que la migración esté completa y validada.

**Restricciones ineludibles**:
- ❌ No modificar código en producción
- ❌ No crear `packages/config/commercial-plans.ts` todavía
- ❌ No modificar precios en producción
- ❌ No alterar suscripciones ni facturación activa
- ❌ No realizar commits, pushes ni deploys
- ❌ No ejecutar migraciones de base de datos

### 2. Fases de la Migración

#### Fase A - Diseño y Validación (ACTUAL - Sin ejecución)

**Objetivo**: Tener todo el diseño validado y aprobado, listo para implementar.

**Actividades (documentación solo, sin código)**:

1. **Finalizar modelo `CommercialPlan`**: Definir todos los campos, tipos y valores por defecto. *Hecho en MODELO_DATOS_COMERCIAL_PROPUESTO.md*

2. **Aprobar tipo de cambio USD/ARS**: Definir cuál es el tipo de cambio oficial que se utilizará para convertir precios de USD a ARS en el frontend. *Pendiente de aprobación*.

3. **Validar mapeo producto-plan**: Cada producto en `packages/config/products.ts` debe tener uno o más planes mapeados en el modelo CommercialPlan. *Validado en MODELO_DATOS_COMERCIAL_PROPUESTO.md*.

4. **Identificar precios hardcodeados críticos**: Listado de todos los `$XX.XX` en el código que deberán migrarse. *Hecho en REVISION_TECNICA_MODERNO_PAY.md y ARQUITECTURA_COMERCIAL_VALIDADA.md*.

5. **Diseño de feature flag strategy**: Cómo se activará/desactivará el consumo del nuevo catálogo central. *Pendiente de definirse en Sprint 0*.

6. **Documentar rollback plan**: Quién hace qué para regresar al estado anterior si la migración falla. *Pendiente*.

**Resultados esperados de esta fase**:
- ✅ Modelo de datos validado y aprobado
- ✅ Lista completa de precios hardcodeados a migrar
- ✅ Estrategia de feature flags definida
- ✅ Plan de rollback documentado
- ✅ Aprobación formal para pasar a Sprint 1

**No se entregan cambios en producción**: Toda la documentación permanece en archivos Markdown. El código fuente permanece intacto.

#### Fase B - Implementación del Catálogo Base

**Objetivo**: Crear `packages/config/commercial-plans.ts` con el plano maestro de todos los planes.

**Actividades**:

1. **Crear archivo `packages/config/commercial-plans.ts`**:
   - Importar estructura `CommercialPlan` definida en MODELO_DATOS_COMERCIAL_PROPUESTO.md
   - Instanciar `COMMERCIAL_PLANS: CommercialPlan[]` con todos los planes actuales
   - Definir `priceUsdMonthly` y `priceUsdAnnual` basándose en los precios hardcodeados actuales, pero normalizados a USD
   - Asignar `modality` a cada plan (saas, one-time, custom, consultancy)
   - Definir `entitlementTier`, `limits`, `features` para cada plan

2. **Comunicar a equipo de frontend**: Notificación de que existe nuevo archivo que consumirán las páginas.

3. **Preparar feature flag**: En `apps/admin/src/app/pricing/page.tsx` y componentes relacionados, adicionar bandera que determine si los precios vienen del catálogo central o son los hardcodeados.

**Riesgos identificados**:
- ⚠️ Si el archivo se crea con errores de sintaxis, `turbo build` o `next build` fallará.
- ⚠️ Si los precios definidos no coinciden con los actuales, habrá cambio de comportamiento inmediato (necesitaría feature flag para suavizar).
- ⚠️ Falta de coordinación con dueños de productos puede resultar en planes incompletos o incorrectos.

**Criterios de aceptación para pasar a Fase C**:
- ✅ Archivo `commercial-plans.ts` creado sin errores de build
- ✅ Todos los planes actuales del ecosistema tienen representación en el archivo
- ✅ Precios en USD definidos y coherentes (priceUsdMonthly ≤ priceUsdAnnual × 12)
- ✅ Feature flag listo para togglear

#### Fase C - Migración del Frontend

**Objetivo**: Actualizar `pricing/page.tsx` y grids de categoría para consumir del catálogo central.

**Actividades**:

1. **Actualizar `apps/admin/src/app/pricing/page.tsx`**:
   - Importar `{ COMMERCIAL_PLANS }` desde `@moderno/config/products` (o ruta relativa)
   - Modificar la lógica de cada block de precio para leer del plan correspondiente en lugar de valores literales
   - Implementar toggle entre periodicidad (monthly/annual) desde el estado del plan
   - Agregar conversión de moneda USD → ARS usando el tipo de cambio definido

2. **Actualizar grid de `#ecosistema` en moderno.com.ar**:
   - Los cards de producto deben leer nombre, descripción y badge del catálogo comercial
   - Los precios deben obtenerse de `CommercialPlan` correspondiente (no hardcodeados)
   - Si un producto no tiene plan comercial definido, mostrar "Precio bajo cotización" o "Consultar"

3. **Actualizar grids por categoría** (access, play, cloud, cleaner, etc.):
   - Mismo proceso que el grid principal: leer plan desde catálogo central
   - Mantener compatibilidad: si falla la lectura del catálogo, fallback a hardcodeados (mientras feature flag esté en "modo legacy")

4. **Actualizar páginas de producto individuales**:
   - access.moderno.com.ar, play.moderno.com.ar, cloud.moderno.com.ar, etc.
   - Cada una debe importar y consumir el catálogo comercial
   - Eliminar progresivamente cualquier precio hardcodeado restante

5. **Probar en staging**:
   - Verificar que pricing page muestre los mismos valores que antes (o los nuevos, según feature flag)
   - Verificar que grids por categoría sean consistentes
   - Verificar que no hayá JavaScript errors en consola por imports faltantes

**Riesgos identificados**:
- ⚠️ Si el feature flag no funciona bien, los precios pueden desaparecer o volverse `NaN`.
- ⚠️ Tipos de cambio USD/ARS mal definidos pueden mostrar precios absurdos en ARS.
- ⚠️ Algunos productos pueden no tener plan comercial mapeado; el sistema debe manejar gracefully (fallback o mensaje informativo).

**Criterios de aceptación**:
- ✅ Pricing page muestra precios (mismos que antes o nuevos, según flag)
- ✅ Grids por categoría muestran precios consistentes con pricing page
- ✅ No hay errores JavaScript en consola por imports fallidos
- ✅ Feature flag puede togglear entre modo "hardcodeado" y modo "catálogo central"

#### Fase D - Consistencia entre Dominios

**Objetivo**: Verificar que todos los dominios muestran información consistente.

**Actividades**:

1. **Verificar moderno.com.ar / #ecosistema**:
   - Grid de cards muestra precios y información consistente con pricing page
   - Estados de producto son coherentes (no hay "available" con CTA si plan está `inactive`)

2. **Verificar subdominios individuales**:
   - access.moderno.com.ar: precio y modalidad consistentes con catálogo central
   - play.moderno.com.ar: precio y modalidad consistentes
   - hosting.moderno.com.ar / host.moderno.com.ar: precio y modalidad consistentes
   - play.moderno.com.ar: precio y modalidad consistentes

3. **Verificar pay.moderno.com.ar**:
   - Como autoridad comercial, debe mostrar el catálogo completo
   - Los planes y precios deben ser los mismos que en moderno.com.ar y pricing page
   - Si pay.moderno.com.ar tiene planes propios (ej. tarifas de procesamiento), deben estar claramente diferenciados

4. **Verificar factory.moderno.com.ar** (cuando se implemente):
   - Debe consumir el mismo `COMMERCIAL_PLANS` que los demás dominios
   - No debe duplicar información comercial
   - Solo mostrar resumen de planes y enlaces a los productos respectivos

5. **Script de validación automática**:
   - Ejecutar script que lea `COMMERCIAL_PLANS` y verifique que todos los dominios muestren los mismos datos para cada plan
   - Reportar cualquier inconsistencia encontrada

**Riesgos identificados**:
- ⚠️ Si algún dominio tiene código propio que sobreeescribe el consumo del catálogo, surgirán inconsistencias.
- ⚠️ factory.moderno.com.ar, al ser nuevo, puede tener su propia lógica de precios que no coincida con el resto.

**Criterios de aceptación**:
- ✅ Todos los dominios muestran el mismo precio para el mismo plan
- ✅ No hay precios hardcodeados restantes en grids o landing que contradigan al catálogo
- ✅ Script de validación automática pasa sin inconsistencias

#### Fase E - Limpieza y Documentación

**Objetivo**: Eliminar los últimos precios hardcodeados y documentar el nuevo flujo.

**Actividades**:

1. **Eliminar precios hardcodeados restantes**:
   - Revisar `pricing/page.tsx` y remover cualquier `{$XX.XX}` que ya no sea necesario (porque viene del catálogo)
   - Revisar grids por categoría y hacer lo mismo
   - Revisar páginas de producto individuales

2. **Documentar nuevo flujo de mantenimiento de precios**:
   - ¿Quién puede agregar un nuevo plan? (Proceso: solicitud → Moderno Pay → aprobación → agregar a `commercial-plans.ts` → rebuild → deploy)
   - ¿Cómo se cambia el precio de un plan existente? (Modificar archivo → rebuild → deploy)
   - ¿Cómo se convierte USD a ARS? (Usar tipo de cambio oficial definido)
   - ¿Cuándo se debe actualizar `entitlementTier` en Supabase? (Cuando cambie el tier del plan)

2. **Capacitación al equipo**:
   - Reunión con equipo de frontend para explicar el nuevo consumo de datos
   - Documentación interna del proceso de agregado de planes
   - Guía de debugging si el feature flag falla

**Riesgos identificados**:
- ⚠️ Si se eliminan precios hardcodeados antes de que todos los dominios consuman el catálogo, algunos páginas pueden mostrar precios `undefined` o fallos de renderizado.
- ⚠️ La capacitación puede no ser suficiente y el equipo necesite tiempo de adaptación.

**Criterios de aceptación**:
- ✅ No quedan precios hardcodeados críticos en el frontend (definir "crítico" = aquellos que afectan CTA de compra)
- ✅ Equipo de frontend comprende el nuevo flujo de mantenimiento
- ✅ Documentación interna completada y publicada

### 3. Feature Flag Strategy (Estrategia de Bandera de Característica)

**Recomendado para migrar sin breaks en producción**:

```typescript
// Tipo para la bandera (añadiríamos a tipos del proyecto)
type CommercialFlagState = 'legacy' | 'new-catalog' | 'hybrid';

// Ejemplo de uso en pricing/page.tsx
const [commercialFlag, setCommercialFlag] = useState<CommercialFlagState>('legacy');

// En el componente, lógica condicional:
{commercialFlag === 'legacy' ? 
  // Mostrar precios hardcodeados actuales
  <div>${priceHardcodeado}</div> :
  // Mostrar precios del catálogo central
  <div>{commercialPlan?.priceUsdMonthly !== undefined ? 
    `${commercialPlan.priceUsdMonthly} USD / ${convertToARS(commercialPlan.priceUsdMonthly)} ARS` 
    : 'Precio por cotizar'}</div>
}
```

**Estados posibles**:
1. `'legacy'` - Precios hardcodeados actuales. Sin consumo de `commercial-plans.ts`. Mantener para rollback.
2. `'new-catalog'` - Todos los precios vienen de `COMMERCIAL_PLANS`. Los hardcodeados son ignorados o muestran como "información histórica".
3. `'hybrid'` - Período de transición: algunos precios del catálogo, otros hardcodeados. Se usa mientras se migra poco a poco.

**Script de toggle** (solo concepto, no ejecutar):
```bash
# Ejemplo de cómo se activaría la bandera en producción
# A través de variable de entorno o panel de features
NEXT_PUBLIC_COMMERCIAL_FLAG=new-catalog next dev
# O
NEXT_PUBLIC_COMMERCIAL_FLAG=legacy next dev
```

### 4. Riesgos y Mitigaciones

| Riesgo | Probabilidad | Impacto | Mitigación |
|---|---|---|---|
| Precios desincronizados durante fase C | Alta | Alto (confusión usuario) | Feature flag con rollback instantáneo; script devalidación antes de togglear |
| Tipo de cambio USD/ARS incorrecto | Media | Medio | Definir tipo oficial antes de Fase C; testing con conversión manual primero |
| Algunos planes sin mapear en CommercialPlan | Media | Medio | Durante Fase A, hacer inventario completo; para planes sin mapear, usar `modality: "custom"` y precio "under negotiation" |
| Feature flag atascado en 'hybrid' indefinitely | Baja | Medio | Establecer fecha de cutoff para migrar definitivamente o regresar a legacy |
| Team frontend no comprende nuevo consumo | Media | Alto | Capacitación previa (Fase E) y documentación paso a paso |
| factory.moderno.com.ar tiene lógica de precios propia | Baja | Alto | Definir antes de implementar factory que debe consumir COMMERCIAL_PLANS sin modificaciones |

### 5. Rollback Plan

**Si en cualquier fase la migración causa problemas críticos**:

1. **Immediate (segundos/minutos)**:
   - Toggelear feature flag de `'new-catalog'` o `'hybrid'` back a `'legacy'`
   - Los precios hardcodeados reaparecen inmediatamente
   - No se pierde datos de usuarios ni entitlements

2. **Corto plazo (horas)**:
   - Verificar logs de error para identificar qué componente falló
   - Revisar si el problema es importación de `commercial-plans.ts`, conversión de moneda, o lógica de muestra
   - Aplicar rollback y debugging en staging

3. **Mediano plazo (días)**:
   - Si el archivo `commercial-plans.ts` tiene errores sintácticos, corregirlos y rebuild
   - Si los precios definidos son incorrectos, actualizar valores y redeploy
   - Comunicar a usuarios si hubo cambio temporal de precios

4. **Largo plazo (post-migración)**:
   - Una vez validada la migración exitosa durante 2-4 semanas, eliminar la opción de rollback a legacy
   - Documentar lecciones aprendidas para futuras migraciones
   - Mantener `commercial-plans.ts` como source of truth permanente

### 6. Validación Final (Checklist Before Producción)

**Estos elementos deben verificarse antes de considerar la migración completada**:

- [ ] Archivo `commercial-plans.ts` creado y pasa `turbo build` / `next build` sin errores
- [ ] Todos los planes del ecosistema tienen representación en el archivo (contar total vs. mapeados)
- [ ] Precios `priceUsdMonthly` y `priceUsdAnnual` son números válidos (no NaN, no Infinity)
- [ ] `modality` está definido para cada plan (saas/one-time/custom/consultancy)
- [ ] `entitlementTier` coincide con estructura `user_product_entitlements.tier` existente
- [ ] Feature flag puede togglear entre 'legacy' y 'new-catalog' sin errores de runtime
- [ ] Pricing page muestra precios coherentes (mismos que antes o calculados correctamente)
- [ ] Grids por categoría muestran precios consistentes con pricing page
- [ ] Conversión USD→ARS usa tipo de cambio oficial y muestra valores razonables
- [ ] No hay errores JavaScript en consola relacionados con el nuevo consumo de datos
- [ ] Script de validación automática entre dominios pasa todas las verificaciones
- [ ] Equipo de frontend comprende el nuevo flujo y sabe cómo mantenerlo
- [ ] Documentación interna de mantenimiento de precios completada

### 6. Próximos Pasos Post-Aprobación

Una vez aprobado este plan de migración validado:

1. **Sprint 1**: Crear `packages/config/commercial-plans.ts` con todos los planes mapeados
2. **Sprint 2**: Implementar feature flag y actualizar `pricing/page.tsx` para consumir catálogo
3. **Sprint 3**: Actualizar grids de categoría y páginas de producto individuales
4. **Sprint 4**: Ejecutar validación automática entre dominios; corregir inconsistencias
5. **Sprint 5**: Eliminar precios hardcodeados restantes;documentar flujo de mantenimiento
6. **Sprint 6**: Remover feature flag (quedar en 'new-catalog' permanente); limpieza final

**Fecha estimada de completación**: Depende de la aprobación y disponibilidad del equipo, pero siguiendo este roadmap se estima de 6-8 sprints (6-8 semanas) desde el inicio del Sprint 1.

---
*Documento generado como parte de la Prompt 11 - Revisión Técnica y Validación de Arquitectura Comercial Moderno Pay. Este plan de migración está diseñado SIN ejecución en producción. Todos los cambios quedaría pendientes de autorización explícita. Contenido basado en hallazgos verificados contra repositorio.*
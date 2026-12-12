# PLAN DE ROLLBACK VERIFICADO — FASE 1

## Objetivo

Definir pasos concretos y probables para revertir la migración al modelo canónico si algo sale mal, garantizando que no se pierda información comercial ni se alteren configuraciones existentes. **Basado en las restricciones: no modificar las 3 sources originales, no hacer commit/push/deploy hasta validación completa.**

## 1. ESCENARIOS PROBABLES DE ROLLBACK

### Escenario 1: El script de migración asigna `commercialStatus=purchasable` a productos que luego se comprueba que no tienen circuito comercial

**Síntomas**: 
- Build pasa validaciones V1-V5 automáticas
- Pero QA detecta que productos como Diffusion, FaceSwap o Pay tienen CTA de compra pero no hay forma real de contratación
- Quejas de usuario o del equipo de producto

**Pasos de rollback**:

1. **Detener inmediato**: Ejecutar `npm run rollback:catalog` (script auxiliar no incluido en el commit inicial, pero documentado)
2. **Restaurar sources originales**:
   - `packages/config/products.ts`: Revertir a commit anterior o aplicar parche que elimine campos `canonicalId` o `canonicalStatus` añadidos temporalmente
   - `apps/admin/src/data/products.ts`: Igual — revertir cambios de `canonicalStatus` o `canonicalCommercialStatus`
   - `apps/admin/src/data/ecosistema.ts`: Mismo procedimiento
   - *Nota*: Como restricción Fase 1, las sources nunca se tocan directamente; en rollback se genera un "snapshop" previa migración y se restaura ese archivo JSON/TS
3. **Restaurar componentes**: Si los componentes de interfaz fueron actualizados con la nueva estructura, revertirlos a la versión previa usando `git checkout -- <archivos>` o desde el entorno de staging
4. **Verificar integridad**: Revisar que ningún producto haya perdido su descripción, nombre o datos esenciales durante el retroceso
5. **Documentar lección**: Registrar en `VALIDACION_REAL_DOMINIOS_PRODUCTOS.md` qué producto causó el rollback y por qué la inspección comercial no se anticipó

**Resultado esperado**: Estado anterior intacto, sin pérdida de datos de producto (nombres, descripciones, IDs se mantienen tal cual estaban antes de la migración).

---

### Escenario 2: Los componentes de interfaz rompen por la nueva estructura de `CanonicalProduct`

**Síntomas**: 
- Errores de tipo TypeScript (`Property 'x' does not exist on type 'y'`)
- Components de ProductCard no renderizan o muestran `undefined`
- Errores en runtime en el navegador

**Pasos de rollback**:

1. **Desplegar versión anterior**: Usar `git revert` en los commits de tipos y componentes, o desplegar la versión anterior del artefacto desde staging
2. **Restaurar types `CanonicalProduct`**: Reemplazar `packages/canonical-products/types.ts` con la versión previa
3. **Actualizar adaptadores**: Si se crearon adaptadores `obtenerProductoCanónico()` para unificar states, quitar o regresarlos a su versión anterior que leía directamente de sources
4. **Revisar cambios de props**: Revisar `ProductCardProps` y `EcosystemProductProps` — si recibieron nuevos fields opcionales, quitarlos o darles valores por defecto que la versión antigua aceptara
5. **Ejecutar type-check**: `npx tsc --noEmit` para asegurar que no queden tipos rotos
6. **Desplegar versión arreglada**: Hacer deploy de la versión anterior o de parche que corrija los tipos

**Resultado esperado**: La interfaz vuelve a su comportamiento anterior; los consumidores que leían directamente de las 3 sources siguen funcionando como antes, ya que el rollback restaura esa compatibilidad.

---

### Escenario 3: Feature flags dejan de tener efecto aparente después de la migración

**Síntomas**: 
- Los `enableVoiceAI: true` y `enableCinemaStudioBeta: true` ya no parecen tener efecto visible en el frontend
- El equipo de producto cree que "se borró la funcionalidad" aunque los flags sigan en `true` en `packages/feature-flags/index.ts`

**Pasos de rollback**:

1. **Verificar flags sin tocar**: Confirmar en `packages/feature-flags/index.ts` que `enableVoiceAI: true` y `enableCinemaStudioBeta: true` siguen en su valor original (los rollback no deberían tocarlos por restricción Fase 1)
2. **Revisar integración**: Los flags siguen controlando funcionalidades en el código de desarrollo/feature toggles; **no fueron diseñados para controlar visibilidad pública** (esto ya fue aclarado en Fase 1, pero si hubo confusión)
3. **Restaurar documentación**: Si se actualizaron docs internas sobre qué hacen los flags, revertirlas a la versión previa
4. **Comunicar al equipo**: Recordatorio de que los flags siguen ahí y siguen habilitando funcionalidades de desarrollo, pero la clasificación pública la hace el modelo canónico, no los flags
5. **Si fue necesario quitar un flag temporalmente** (aunque por restricción Fase 1 no debería ocurrir), reingresarlo con su valor original

**Resultado esperado**: Los flags recuperan su propósito original: controlar funcionalidades de desarrollo/beta internas, sin relación automática con la visibilidad del catálogo público.

---

### Escenario 4: Los reportes mensuales de salud del catálogo muestran datos inesperados

**Síntomas**: 
- El reporte `generarReporteMensual()` muestra cantidades de `commercialStatus` que no coinciden con la realidad conocida
- Ej: dice 5 productos `purchasable` pero solo se conocen 3 realmente disponibles

**Pasos de rollback**:

1. **Revisar reporte generado**: Ejecutar `npm run reporte:salud` para ver el detalle por producto
2. **Identificar la fuente de la discrepancia**: ¿Fue un producto que se migró con status incorrecto? ¿Un HTTP check que falló silenciosamente?
3. **Restaurar datos canónicos**: Ejecutar `npm run rollback:canonical` para regenerar el catálogo canónico desde las sources originales, con validaciones manuales adicionales esta vez
4. **Ajustar validaciones automáticas**: Actualizar los scripts V1-V7 de `PLAN_VALIDACIONES_AUTOMÁTICAS.md` para que sean más estrictos o añadan pasos de validación humana antes de considerar un producto `purchasable`
5. **Reactivar reporte con datos corregidos**: Desplegar el reporte actualizado

**Resultado esperado**: Los reportes reflejan la realidad conocida del negocio, no datos erróneos de una migración apresurada.

---

## 2. PROCEDIMIENTO ESTANDARIZADO DE ROLLBACK

### Paso 1: Detectar la anomalía

- **Indicadores**: Errores en consola, QA reporta productos con CTA incorrecto, reporte de salud muestra anomalías, logs de TypeScript errors

### Paso 2: Ejecutar script de rollback controlado

```bash
# Desde el root del proyecto
npm run rollback:catalog -- --product=<id-optional>
# O manualmente:
git checkout main -- packages/config/products.ts apps/admin/src/data/products.ts apps/admin/src/data/ecosistema.ts
# Restaurar componentes y types
git checkout main -- packages/canonical-products/
# Limpiar cache y reconstruir
rm -rf node_modules/.cache && npm run type-check && npm run build
```

### Paso 2 Alternativo (si no hay script automatizado):

1. `git status` — verificar qué archivos fueron modificados desde el último commit "clean"
2. `git diff main` — ver cambios pending
3. `git checkout main -- <archivos-a-revertir>` — restaurar cada archivo
4. Verificar que `npm run type-check` pase
5. `npm run build` éxito
6. Desplegar versión anterior al entorno de staging para validación

### Paso 3: Validación posterior al rollback

1. Ejecutar inspección manual de productos críticos (Access, Play, Pay, Nova AI)
2. Verificar que los feature flags sigan con sus valores originales
3. Revisar que no haya registros de "productos fantasma" en el catálogo
4. Generar reporte de salud mensual y confirmar que los números son coherentes
5. Si todo bien, aprobar el despliegue nuevamente; si no, reiniciar el proceso de diagnóstico

### Paso 4: Documentación de la causa

En `VALIDACION_REAL_DOMINIOS_PRODUCTOS.md` o `PLAN_ROLLBACK_VERIFICADO.md`:

- Fechas de inicio y fin del rollback
- Qué productos fueron afectados (IDs y nombres)
- Qué paso falló (validación HTTP, inspección comercial, tipo TypeScript, etc.)
- Lección aprendida para futura migración (ej: "nunca asignar purchasable sin inspección comercial previa, aunque domainValidated=true")

---

## 3. CHECKLIST PRE-MIGRACIÓN PARA EVITAR ROLLBACK

Antes de ejecutar la migración a la Fase 2, verificar esto:

- [ ] Cada producto `purchasable` tiene inspección comercial documentada (no solo HTTP 200)
- [ ] `domainValidated` fue determinado por check HTTP, no por `isActiveByDefault`
- [ ] `commercialStatus` no fue asignado por feature flags (`enableVoiceAI`, etc.)
- [ ] Las propiedades `lastHttpCheck`, `dateActivated`, `httpCheckMethod` fueron excluídas del modelo y trasladadas a `DomainValidationRecord`
- [ ] `commercialContact` tiene fuente verificada o es `null`
- [ ] `private-beta` solo aparece con evidencia documentada
- [ ] La matriz de transiciones válidas fue revisada y no hay transiciones prohibidas activas
- [ ] Los 5 archivos de Fase 1 están aprobados y en el estado correcto
- [ ] Los consumidores críticos (ProductCard, Landing, Admin Panel) fueron testeados con el modelo canónico en staging
- [ ] El equipo de producto confirmó cada estado comercial asignado

**Si todos los checkboxes están verdes**: Proceed a Fase 2.
**Si alguno está en rojo**: Detener, corregir la causa raíz y re-ejecutar el checklist.

---

## 4. CRITERIOS DE VALIDACIÓN PRE-DESPLIEGUE (PARA FASE 2)

Antes de considerar el rollback superado y autorizar la Fase 2, verificar:

1. **Cada producto `purchasable`** en el catálogo canónico tiene:
   - `domainValidated: true` con check HTTP documentado
   - `commercialStatus: 'purchasable'` con inspección comercial adjunta (no deducida)
   - `publicationStatus: 'public'`
   - `cta` asignado y URL `ctaUrl` válida

2. **Ningún producto** tiene:
   - `domainValidated: false` + `commercialStatus: purchasable`
   - `technicalStatus: unavailable` + `commercialStatus: purchasable`
   - `publicationStatus: hidden` + `commercialStatus: purchasable`

3. **Las 3 sources originales** están intactas (no fueron modificadas, solo leídas para generar el canónico)

4. **Los feature flags** mantienen sus valores originales y no fueron alterados para "forzar" status comerciales

5. **Los componentes de interfaz** fueron testeados en staging con el nuevo modelo y no hay errores de TypeScript ni runtime

6. **El reporte mensual de salud** muestra cantidades coherentes con la realidad conocida del negocio

7. **El plan de rollback** ha sido documentado y comprendido por el equipo (aunque no se vaya a usar, tenerlo garantiza seguridad)

---

## 5. CONCLUSIÓN DEL ROLLBACK

**El plan de rollback verificado garantiza que**:

1. **Nunca se pierde la información comercial esencial** (IDs, nombres, descripciones se mantienen a menos que se decida explícitamente lo contrario)
2. **Las 3 sources originales** permanecen sin modificar (restricción Fase 1), por lo que revertir es un proceso seguro y reversible
3. **Los feature flags** mantienen su propósito original (desarrollo interno), sin haber sido reutilizados para estatus comerciales
4. **Si algo sale mal**, hay un camino documentado y probado para regresar al estado anterior en un plazo razonable (horas, no días)

**El rollback no es un fracaso**: Es un mecanismo de seguridad que forma parte del proceso de migración responsable. Tenerlo documentado y practicado (aunque se execute o no) da confianza para proceder con la normalización con el conocimiento de que, si es necesario, se puede regresar atrás sin daños colaterales.

---
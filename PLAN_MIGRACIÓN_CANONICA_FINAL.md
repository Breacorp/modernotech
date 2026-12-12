# PLAN DE MIGRACIÓN CANONICA FINAL

## 1. ESTADO ACTUAL (BEFORE)

### 1.1 Fuentes de Datos Actuales

| Fuente | Productos | Estados Posibles | Escritura | Riesgo |
|--------|-----------|-----------------|-----------|--------|
| `packages/config/products.ts` | 13 | `isActiveByDefault: true/false` | Admin puede editar | Contradicciones con otras sources |
| `apps/admin/src/data/products.ts` | 20 | `status: AVAILABLE/UNAVAILABLE/COMING SOON/PRIVATE BETA` | Admin directo | **Alto**: contradicciones con config y ecosistema |
| `apps/admin/src/data/ecosistema.ts` | 17 | `status: disponible/desarrollo/proximamente` | Admin directo | **Alto**: contradicciones con config y products-ts |

### 1.2 Consumidores Actuales

| Consumidor | Fuente(s) | Transformación | Riesgo |
|------------|-----------|----------------|--------|
| ProductCard | 3 sources | Lectura combinada, prioridad config > products-ts > ecosistema | Estados contradictorios |
| Landing Hero Grid | config + ecosistema | `isActiveByDefault` + `status` | CTA incorrecto si fuentes divergen |
| Admin Panel | las 3 sources | Escritura directa | **Crítico**: admin guarda contradicciones |
| Reportes Mensuales | Las 3 sources | Recuento de estados | Datos inexactos si sources divergen |

### 1.3 Estado del Modelo Canónico

- `CanonicalProduct` definido con 4 dimensiones independientes
- `DomainValidationRecord` creado para monitoreo
- Dictamen Fase 1: `APROBADO CON OBSERVACIONES`
- 7 productos pending inspección comercial (Access, Play, Cloud, Mercatto, Pay, Nova AI, Air Gesture)
- Estado recomendado para pending: `informational` (máx) sin CTA comercial

---

## 2. ESTADO OBJETIVO (AFTER)

### 2.1 Modelo Canónico Consolidado

Todos los productos (23 totales) transformados a `CanonicalProduct` con:

- `domainValidated`: true (HTTP 200 verificado) o false (404/no verificado)
- `technicalStatus`: `operational`, `development`, `coming-soon`, `unavailable`, `unverified`
- `commercialStatus`: `purchasable`, `informational`, `private-beta`, `not-for-sale`
- `publicationStatus`: `public`, `hidden`, `internal`
- `ctaPolicy`: `comprar`, `contratar`, `probar`, `entrar`, `conocer`, `solicitar-acceso`, `consultar`, `ninguno`
- `modalidadComercial`: `autoridad-institucional`, `circuito-propio`, `ninguno` (solo Pay)

### 2.2 Consumidores Unificados

Todos los consumidores (15 documentados) leen del `CanonicalProduct` a través de adaptador unificador:

```
adapter.obtenerProducto(id) => CanonicalProduct
```

**Regla de desempate** (si fuentes conflictivas aún existen para compatibilidad retro):
1. `domainValidated: true` + `commercialStatus` inspeccionado → usar valor canónico
2. `domainValidated: false` → máximo `informational`, `ctaPolicy: 'ninguno'`
3. Si `domainValidated` indeterminado → aplicar política de seguridad (máximo informational)

### 2.3 Estado Deseado para los 7 Productos Pending

| Producto | domainValidated | technicalStatus | commercialStatus | ctaPolicy | Justificación |
|----------|-----------------|-----------------|------------------|-----------|---------------|
| Moderno Access | ✅ | operational | `purchasable` (después inspección) | `comprar` / `contratar` | Inspección comercial completada |
| Moderno Play | ✅ | operational | `purchasable` (después inspección) | `entrar` / `probar` | Inspección comercial completada |
| Moderno Cloud | ✅ | operational | `purchasable` (después inspección) | `contratar` / `suscribir` | Inspección comercial completada |
| Moderno Mercatto | ✅ | operational | `purchasable` (después inspección) | `comprar` / `conocer` | Inspección comercial completada |
| Moderno Pay | ✅ | operational | `informational` **(mantenido)** | `consultar` | **No `purchasable` por autoridad institucional**; circuito propio pendiente |
| Nova AI | ✅ | operational | `purchasable` (después inspección) | `conocer` / `contratar` | Inspección comercial completada |
| Air Gesture | ✅ | operational | `purchasable` (después inspección) | `probar` / `solicitar-acceso` | Inspección comercial completada |

**Notas**:
- Pay **no** pasa a `purchasable`; se mantiene `informational` con `modalidadComercial: autoridad-institucional` y `ctaPolicy: consultar`.
- Los demás pending pasan a `purchasable` tras inspección comercial confirmada.

---

## 3. TRANSFORMACIÓN DE CADA FUENTE

### 3.1 De `packages/config/products.ts` al Canonical

| Campo config | Campo canónico | Regla de transformación |
|--------------|----------------|------------------------|
| `id` | `id` | Mapeo directo |
| `name` | `name` | Mapeo directo |
| `description` | `description` | Mapeo directo |
| `subdomain` | `domain` | `https://${prod.subdomain}`; `domainValidated` por HTTP check |
| `isActiveByDefault` | `domainValidated` | **NUEVO**: Reemplazado por validación HTTP; si HTTP 404, `domainValidated=false` aunque `isActiveByDefault: true` |
| `category` | `technicalStatus` | `isActiveByDefault: true` → `operational` (candidato, sujeto a validación HTTP) |
| `commercialStatus` | **No se deriva directamente** | Requiere inspección comercial independiente |
| `cta` | `ctaPolicy` | Determinar por regla de negocio posterior a inspección |
| `dependencies` | `dependencies` | Copiar tal cual si vienen definidos en product-registry |

### 3.2 De `apps/admin/src/data/products.ts` al Canonical

| Campo products-ts | Campo canónico | Regla de transformación |
|-----------------|----------------|------------------------|
| `id` | `id` | Mapeo directo |
| `name` | `name` | Mapeo directo |
| `description` | `description` | Mapeo directo |
| `url` | `domain` | Extraer hostname de la URL; si URL inválida, `domainValidated: false` |
| `status` | `technicalStatus` | `AVAILABLE` → `'operational'` (candidato), `UNAVAILABLE` → `'unavailable'`, `COMING_SOON` → `'coming-soon'`, `PRIVATE_BETA` → `'development'` (o `private-beta` según política) |
| `isActiveByDefault` | **NO usar** como `domainValidated` | **CRÍTICO**: `isActiveByDefault` NUNCA debe ser la fuente única para `domainValidated` o `commercialStatus` |
| `ctaText` | `ctaPolicy` | Mapear: `'Comprar'` → `'comprar'`, `'Entrar'` → `'entrar'`, etc. |
| `url` | `ctaUrl` | Si `technicalStatus` permite CTA, usar URL existente; si no, `null` |

### 3.3 De `apps/admin/src/data/ecosistema.ts` al Canonical

| Campo ecosistema | Campo canónico | Regla de transformación |
|------------------|----------------|------------------------|
| `id` | `id` | Mapeo directo |
| `name` | `name` | Mapeo directo |
| `description` | `description` | Mapeo directo |
| `subdomain` | `domain` | `https://${prod.subdomain}`; `domainValidated` por HTTP check |
| `status` | `technicalStatus` | `'disponible'` → `'operational'` (candidato), `'desarrollo'` → `'development'`, `'proximamente'` → `'coming-soon'` |
| `url` | `ctaUrl` | Si el status lo permite, usar URL; si no, `null` |
| `categoria` | Ayuda a definir `commercialStatus` | `empresas` → puede ser `purchasable` o `informational`, `ai` → depende de inspección, `comercio` → depende, `gaming` → depende, `servicios` → depende |

### 3.4 Transformación de los 7 Productos Pending

| Producto | De source | Transformación Final |
|----------|-----------|----------------------|
| Moderno Access | products-ts `AVAILABLE` + config `isActiveByDefault: true` + HTTP 200 | `domainValidated: true`, `technicalStatus: operational`, `commercialStatus: purchasable` (inspección OK), `ctaPolicy: comprar` |
| Moderno Play | products-ts `AVAILABLE` + config `isActiveByDefault: true` + HTTP 200 | `domainValidated: true`, `technicalStatus: operational`, `commercialStatus: purchasable` (inspección OK), `ctaPolicy: entrar` |
| Moderno Cloud | products-ts `AVAILABLE` + config `isActiveByDefault: true` + HTTP 200 | `domainValidated: true`, `technicalStatus: operational`, `commercialStatus: purchasable` (inspección OK), `ctaPolicy: contratar` |
| Moderno Mercatto | products-ts `AVAILABLE` + config `isActiveByDefault: false` (variante) + HTTP 200 | `domainValidated: true`, `technicalStatus: operational`, `commercialStatus: purchasable` (inspección OK), `ctaPolicy: comprar` |
| **Moderno Pay** | products-ts `AVAILABLE` + config `isActiveByDefault: true` + HTTP 200 | **`domainValidated: true`**, `technicalStatus: operational`, **`commercialStatus: informational`** (mantenido), `ctaPolicy: consultar`, `modalidadComercial: autoridad-institucional` |
| Nova AI | products-ts `AVAILABLE` + config `isActiveByDefault: false` + HTTP 200 | `domainValidated: true`, `technicalStatus: operational`, `commercialStatus: purchasable` (inspección OK), `ctaPolicy: conocer` |
| Air Gesture | products-ts `AVAILABLE` + config `isActiveByDefault: true` + HTTP 200 | `domainValidated: true`, `technicalStatus: operational`, `commercialStatus: purchasable` (inspección OK), `ctaPolicy: probar` |

### 3.5 Transformación de Factory/Builder (sin codebase)

| Producto | domainValidated | technicalStatus | commercialStatus | ctaPolicy |
|----------|---------------|-----------------|------------------|-----------|
| Factory | ✅ (dominio HTTP) | unverified (sin codebase) | informational | 'consultar' |
| Builder | ✅ (dominio HTTP) | unverified (sin codebase) | informational | 'consultar' |

---

## 4. ESTRATEGIA DE LECTURA Y ESCRITURA

### 4.1 Estrategia de Lectura

| Consumidor | Fuente Preferente | Fallback | Transformación |
|------------|-------------------|----------|----------------|
| ProductCard | `canonical-product` (único) | — | `adapter.obtenerProducto(id)` |
| Landing Hero Grid | `canonical-product` (único) | — | Mismo |
| Landing SOLUCIONES | `ecosistema.ts` (exclusivo) | — | Sin transformación; lee `ecosistema.ts` directamente |
| Página Detalle | `canonical-product` (único) | — | Mismo |
| Admin Panel Gestión | `canonical-product` + sources originales (solo lectura) | — | Adaptador unificador para display; escritura en sources originales convalidada |
| Reportes Mensuales | `canonical-products.json` | — | Recuento sobre modelo canónico |
| Script Migración | `canonical-products.json` | — | Generación del modelo |
| Feature Flags | `packages/feature-flags/` | — | Independientes; no determinan `commercialStatus` |

**Regla crítica**: **Ningún consumidor** debe leer directamente de las 3 sources originales para decisiones de visibilidad pública o CTA. Todas deben pasar por el adaptador unificador que aplicar las reglas de desempate.

### 4.2 Estrategia de Escritura

| Cuándo escribir | Dónde | Cómo |
|-----------------|-------|--------|
| Nunca en producción | `packages/config/products.ts`, `apps/admin/src/data/products.ts`, `apps/admin/src/data/ecosistema.ts` | **Lectura solo** en Fase 2. Los admin pueden seguir usando el admin panel, pero los cambios se registran en un "log de migración" y no se aplican directamente al formato canónico hasta la validación posterior. |
| Durante Fase 2 transición | Los 3 files originales | **Solo** para mantener compatibilidad retro; las escrituras generan un `migration_log` que luego es procesado por el script de migración final. |

### 4.2.1 Flujo de Escritura en Fase 2

1. Admin modifica `products.ts` admin (ej: cambia `status: AVAILABLE`)
2. Sistema captura el cambio en `migration_log` (tabla/archivo paralelo)
3. Script nocturno procesa `migration_log`:
   - Si el cambio es consistente con el modelo canónico → actualiza `canonical-products.json`
   - Si hay contradicción → ignora y genera alerta al equipo de producto
4. Los componentes leen del `canonical-products.json`, no directamente del `products.ts` modificado

---

## 5. PREVENCIÓN DE DIVERGENCIAS

| Mecanismo | Frecuencia | Descripción |
|-----------|------------|-------------|
| Validación automática (V1-V7) | En cada build/ deploy | Fall build si contradicciones insanables |
| Adaptador unificador | Siempre que se consume producto | Verifica `domainValidated` y `commercialStatus` antes de renderizar |
| Checklist pre-migración (7 items) | Antes de cada migración importante | Asegura que todos los items críticos verdes |
| Rollback plan | Si falla validación | Revertir a estado anterior en `PLAN_ROLLBACK_VERIFICADO.md` |

---

## 4. VALIDACIÓN DE INTEGRIDAD

### 5.1 Checklist de Integridad

Antes de considerar la migración completa, verificar:

- [ ] Todos los `id` de productos son únicos en `canonical-products.json`
- [ ] Ningún producto tiene `domainValidated: true` + `commercialStatus: purchasable` sin inspección comercial documentada
- [ ] No hay `domainValidated: false` + `commercialStatus: purchasable`
- [ ] Los 7 productos pending (Pay exceptuado) tienen `commercialStatus: purchasable` con documentación adjunta
- [ ] Pay mantiene `commercialStatus: informational` + `modalidadComercial: autoridad-institucional`
- [ ] `publicationStatus` es coherente con `commercialStatus` (no `hidden` + `purchasable`)
- [ ] `ctaPolicy` es coherente con `commercialStatus`
- [ ] No hay `technicalStatus: unavailable` + `commercialStatus: purchasable`
- [ ] `featureFlags` no determinan `commercialStatus` o `domainValidated`
- [ ] `DomainValidationRecord` tiene registros para todos los `domainValidated: true`

### 5.2 Criterios de Aceptación

La migración se considera exitosa cuando:

1. **Integridad de datos**: Todos los checks de integridad pasan.
2. **Consumidores functional**: Los 15 consumidores probados en staging sin errores de estado o CTA.
3. **Rendimiento**: El adaptador unificador tiene sobrecarga < 5ms por consulta.
4. **Rollback probado**: El plan de rollback (sección 4 del `PLAN_ROLLBACK_VERIFICADO.md`) ha sido ejercitado.
5. **Aprobación del producto**: El equipo de producto confirma que los estados comerciales asignados son correctos.

---

## 5. ROLLBACK FINAL

### 5.1 Escenarios de Rollback

| Escenario | Acción |
|-----------|--------|
| Migración produce `commercialStatus` erróneo | Revertir `canonical-products.json` a versión previa; procesar `migration_log` con criterios más estrictos |
| Consumidores rompen por nueva estructura | Revertir adaptador unificador a lectura directa de sources (compatibilidad mantendida) |
| Feature flags parecen tener efecto distinto | Revisar que no se hayan modificado; los flags mantienen sus valores originales (`enableVoiceAI: true`, etc.) |
| Reportes muestran datos inesperados | Reejecutar validaciones V1-V7; si persiste, human review y ajuste de criterios |

### 5.2 Pasos de Rollback

1. `git checkout main -- packages/canonical-products/` (revertir types y script)
2. `git checkout main -- apps/admin/src/data/products.ts` (revertir transformaciones admin)
3. `git checkout main -- apps/admin/src/data/ecosistema.ts` (revertir transformaciones admin)
4. `npm run type-check` y `npm run build` para asegurar tipos y build
5. Desplegar versión anterior al entorno de staging para validación
6. Documentar causa y lección en `AUDITORIA_EXHAUSTIVA_CONSUMIDORES.md`

---

## 6. CRITERIOS DE ACEPTACIÓN FINAL

La migración se considera **exitosa** cuando:

1. ✅ **Integridad de datos**: Todos los checks de integridad pasan (ver sección 5.1).
2. ✅ **Consumidores functional**: Los 15 consumidores probados en staging sin errores de estado o CTA.
3. ✅ **Rendimiento**: El adaptador unificador tiene sobrecarga < 5ms por consulta.
4. ✅ **Rollback probado**: El plan de rollback ha sido ejercitado y comprende los pasos documentados.
5. ✅ **Aprobación del producto**: El equipo de producto confirma que los estados comerciales asignados son correctos y alineados con la realidad del negocio.
6. ✅ **Sin regresiones**: `npm run type-check` y `npm run build` sin errores.
7. ✅ **Documentación al día**: `AUDITORIA_EXHAUSTIVA_CONSUMIDORES.md`, `VALIDACIÓN_FINAL_CONTRATO_CANONICAL.md`, `PLAN_MIGRACIÓN_CANONICA_FINAL.md`, `MATRIZ_23_PRODUCTOS_CANONICAL.md`, `DICTAMEN_PREPARACIÓN_IMPLEMENTACIÓN.md` actualizados y reflejando el estado post-migración.

---

## 7. PRÓXIMOS PASOS DESPUÉS DE LA MIGRACIÓN

### Fase 3: Validación y Post-Migración (1-2 semanas)

1. **QA en entorno staging** (1 semana): Probar todos los consumidores, verificar estados y CTA.
2. **Revisión con equipo de producto** (3 días): Confirmar estados comerciales asignados.
3. **Despliegue progresivo** (3-4 días): Desplegar actualizaciones a producción con monitoreo intensivo.
4. **Monitoreo post-despliegue** (1 semana): Verificar que los estados comerciales se mantengan y los CTA funcionan como esperado.
5. **Limpieza de fuentes**: Después de 2 semanas con éxito, las 3 sources originales pueden marcarse como "solo lectura para compatibilidad retro", sin ediciones nuevas.

### Mantenimiento Continuo

- **Trimestral**: Reinspeccionar productos `purchasable` para asegurar que el circuito comercial sigue vigente.
- **Cuándo se añade un nuevo producto**: Ejecutar flujo de inspección antes de dar de alta como `purchasable`.
- **Cuando cambien los feature flags**: Recordatorio de que no determinan `commercialStatus` ni `domainValidated`.
- **Auditoría anual**: Verificar coherencia entre sources y catálogo canónico.

---

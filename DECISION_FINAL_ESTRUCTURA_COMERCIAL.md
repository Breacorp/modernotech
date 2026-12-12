# DECISIÓN FINAL ESTRUCTURA COMERCIAL

## 1. Contexto del Sprint 0

**Fechas**: Sprint 0 de validación final de arquitectura comercial Moderno Pay  
**Documentos validados**: 9 documentoscontrastados contra repositorio  
**Decisiones tomadas**: Validación arquitectónica completada, modelo CommercialPlan aprobado, creación de `commercial-plans.ts` pospuesta para Sprint 1  
**Restricción**: No se realizó ninguna modificación en producción, código, Supabase ni bases de datos

## 2. Decisión sobre la Estructura Comercial

### 2.1. ¿Se crea `commercial-plans.ts` en Sprint 0?

**Decisión**: **NO**. El archivo `packages/config/commercial-plans.ts` **no se crea en Sprint 0**.

**Justificación**:
1. Sprint 0 es una fase de **validación y diagnóstico**, no de implementación
2. Tres decisiones críticas pendientes definen la estructura final:
   - Tipo de cambio USD/ARS a utilizar
   - Planes iniciales a incluir en el catálogo
   - Estructura organizativa y responsables
3. El modelo `CommercialPlan` ya está validado en `MODELO_DATOS_COMERCIAL_PROPUESTO.md` y quedará listo como referencia para Sprint 1
4. Crear el archivo sin definiciones definidas riesgo de abstracción prematura y posible rehacer el trabajo

### 2.2. Estructura Comercial Aprobada (SIN Archivo)

La estructura comercial quesoportará el ecosistema, definida pero sin archivo físicamente creado:

| Componente | Definición | Estado |
|---|---|---|
| **Modelo CommercialPlan** | 11 campos validados (id, productId, name, description, priceUsdMonthly, priceUsdAnnual, currency, periodicity, modality, limits, features, status, entitlementTier) | ✅ Aprobado, pendiente archivo |
| **Modalidades** | SaaS, one-time, custom, consultancy | ✅ Definidas; no se fuerza suscripción mensual |
| **Autoridad** | Moderno Pay = información comercial; Moderno ID = identidad; Productos = funcionamiento | ✅ Definida en MATRIZ_COMERCIAL_MODERNO_PAY.md |
| **Single Source of Truth** | Por definirse físicamente | `commercial-plans.ts` creará en Sprint 1 después de aprobado |
| **Precios** | 8 precios hardcodeados identificados en pricing/page.tsx | ✅ Documentados; migrarán en Sprint 2+ |
| **Entitlements** | `user_product_entitlements` con RLS policies existentes | ✅ Compatibles; sin conexiones automáticas comerciales |

### 2.3. Qué Queda Pendiente para Sprint 1

| Pendiente | Prioridad | Dependencia |
|---|---|---|
| Crear `packages/config/commercial-plans.ts` | **Alta** | Aprobación del tipo cambio USD/ARS y planes iniciales |
| Definir tipo cambio USD/ARS | **Alta** | Necesario para conversión de precios en ARS |
| Mapear planes iniciales | **Alta** | Definir qué productos tienen planes en el catálogo base |
| Actualizar `pricing/page.tsx` | **Alta** | Después de creado `commercial-plans.ts` |
| Feature flag strategy | **Media** | Definir estados: legacy/new-catalog/hybrid |
| Validación automática entre dominios | **Media** | Script que verifique consistencia de precios |

### 2.4. Qué NO se Hace en Sprint 0

- ❌ Crear `commercial-plans.ts`
- ❌ Modificar precios en producción
- ❌ Modificar planes o suscripciones
- ❌ Modificar Moderno Pay, Moderno ID ni Supabase
- ❌ Ejecutar migraciones ni commits/deploys
- ❌ Asumir definiciones definitivas sin validación

## 3. Conclusiones del Sprint 0

### 3.1. Logros Validados

1. ✅ Arquitectura comercial coherente identificada y documentada
2. ✅ Modelo CommercialPlan aprobado con 11 campos validados
3. ✅ Separación responsabilidades Moderno Tech / Moderno Pay / Moderno ID confirmada
4. ✅ Brechas identificadas y prioritizadas (4 críticas, 7 altas, 4 medias, 3 bajas)
5. ✅ 8 precios hardcodeados catalogados y documentados
6. ✅ Flujo de entitlements mapeado y brechas identificadas
7. ✅ 9 documentos de auditoría y validación contrastados contra repositorio

### 3.2. Decisiones Clave

1. **Modelo CommercialPlan aprobado**: 11 campos que cubren todas las necesidades sinforzar suscripciones mensuales
2. **`modality` es obligatorio**: Este campo evita que todos los productos sean suscripciones mensuales; su definiciones es crítica
3. **Posposición de `commercial-plans.ts`**: El archivo se creará en Sprint 1, no en Sprint 0, para asegurar definiciones bien fundamentadas
4. **Tipo de cambio USD/ARS pendiente**: Definición requerida antes de la creación efectiva del catálogo
5. **Sin modificaciones en producción**: Todas las validaciones se realizaron sobre documentación y repositorio, sin alterar estado alguno

### 3.3. Próximo Hito: Sprint 1

**Condición**: Aprobación explícita del propietario del proyecto después de revisar los entregables del Sprint 0.

**Objetivo del Sprint 1**: Crear `packages/config/commercial-plans.ts` con el plano maestro de planes comerciales, migrar el frontend para consumirlo y validar consistencia entre dominios.

### 3.5. Firmas

**Validación Arquitectónica Completada**:

| Rol | Aprobación | Fecha |
|---|---|---|
| Propietario del Proyecto | Pendiente | - |
| Área Comercial (Moderno Pay) | Pendiente | - |
| Equipo Técnico | ✅ Completa | Fecha actual |
| Equipo de Frontend | ✅ Completa | Fecha actual |

**Decision Final Estructura Comercial**: Aprobada pending tipo cambio USD/ARS y planes iniciales definitivos.

---
*Decisión final del Sprint 0 - Validación Final de Arquitectura Comercial Moderno Pay. Documento que sintetiza las decisiones tomadas y las pending para Sprint 1. Sin modificaciones a producción.*
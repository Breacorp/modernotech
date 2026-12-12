# PLAN DE MIGRACIÓN DEL CATÁLOGO MODERNO A FUENTE ÚNICA DE VERDAD

## Objetivo

Migrar de 3 fuentes de datos independientes (`packages/config/products.ts`, `apps/admin/src/data/products.ts`, `apps/admin/src/data/ecosistema.ts`) a una única fuente canónica (`canonical-products`) que sirva como fuente de verdad para todas las decisiones de visibilidad pública y CTA del catálogo.

## 1. ALCANCE DE LA MIGRACIÓN

### Qué se migra:
- Los 23 productos identificados en la auditoría ecosistema
- Estados técnicos, comerciales y de publicación
- Dominios HTTP y validación de disponibilidad
- Textos CTA y URLs asociadas
- Feature flags aplicables

### Qué NO se migra (se mantiene por compatibilidad backwards):
- Estructuras internas de cada source actual (no se modifican)
- Consumidores existentes que lean de sources individuales
- Feature flags en `packages/feature-flags/index.ts` (se integran al canónico pero no cambian valores)
- IDs de producto en codebase existente (se mantienen, se añade ID canónico nuevo)

### Qué se genera nuevo:
- `packages/canonical-products/types.ts` - TypeScript types
- `packages/canonical-products/index.ts` - Motor de generación de catálogo canónico
- `canonical-products.json` - Datos canónicos generados (o module export)
- `AUDITORIA_INCONSISTENCIAS_CATALOGO.md` - Ya creado (base de la migración)
- `MODELO_CANONICO_PRODUCTOS.md` - Ya creado (especificación del modelo)
- `MATRIZ_ESTADOS_Y_CTA.md` - Ya creado (reglas de CTA)
- Scripts de validación HTTP y transformación

---

## 2. PASOS DE MIGRACIÓN

### Fase 1: Preparación (Duración: 3-5 días)

#### Paso 1.1: Validación HTTP de todos los dominios
- Ejecutar fetch HTTPS a los 23 subdominios identificados
- Guardar resultados (status 200/404/errors) en reporte
- Productos con dominio 200: `access, play, cloud, marcatto, pay, track, nova, diffusion, faceswap, air-gesture, hosting` (= 11 productos confirmados)
- Productos con dominio 404: `one, cinema, support, ticket, voice, home, academy, style, ai, cleaner, weather` (= 11 productos sin despliegue)
- Productos sin dominio en sources: `tracker` (= 1 producto detectado HTTP pero no en sources)

#### Paso 1.2: Catalogar inconsistencias detectadas
- Reunir los 12+ problemas de inconsistencias documentados en `AUDITORIA_INCONSISTENCIAS_CATALOGO.md`
- Priorizar P0 (Academia One, Academia Online) y P1 (Mercatto naming, Diffusion/FaceSwap, Voice/Cinema flags, Style, Soporte, host/hosting)
- Definir decisiones políticas para cada caso borde

#### Paso 1.3: Preparar entorno de script
- Crear `packages/canonical-products/` directory
- Escribir `types.ts`, `index.ts` con types y funciones de transformación
- Preparar script de ejecución: `node scripts/ generar-canonical.js`
- Asegurar que el script tiene acceso a las 3 sources actuales

---

### Fase 2: Ejecución de migración (Duración: 5-7 días)

#### Paso 2.1: Ejecutar generator de catálogo canónico
```bash
# Desde el directorio root del proyecto
node packages/canonical-products/index.js
```

#### Paso 2.2: Revisar resultados generados
- Verificar `canonical-products.json` o salida del script
- Revisar cada producto contra la realidad conocida
- Ajustar manualmente casos borde si el script no los detectó automáticamente

#### Paso 2.3: Validar que NINGÚN producto purchasable tenga domainValidated=false
- Esta es la validación más crítica
- Si algún producto tiene `commercialStatus='purchasable'` pero `domainValidated=false`, corregir manualmente:
  - O cambiar a `informational`
  - O cambiar a `private-beta`
  - O validar el dominio manualmente antes de categorizar

#### Paso 2.3: Revisar la tabla de CTAs
- Verificar que cada `commercialStatus` tenga el CTA correcto
- Asegurar que no haya `purchasable` sin CTA o `informational` con CTA de compra

---

### Fase 3: Integración con consumidores (Duración: 7-10 días)

#### Paso 3.1: Actualizar `/packages/config/products.ts`
- Agregar importación o referencia al catálogo canónico
- Opcional: Marcar `isActiveByDefault` como derivado del status canónico
- No borrar estructura existente, añadir campo `canonicalId` para referencia
- Ejemplo de ajuste:
  ```typescript
  // Antes (línea existente):
  isActiveByDefault: true,
  
  // Después - añadir referencia canónica:
  canonicalId: 'access', // ID en el catálogo canónico
  isActiveByDefault: productCanonical.commercialStatus === 'purchasable',
  ```

#### Paso 3.2: Actualizar `/apps/admin/src/data/products.ts`
- Similar al paso 3.1 pero para products.ts admin
- Mapear `status: 'AVAILABLE'` → `technicalStatus: 'operational'` si el producto es purchasable en el canónico
- Mapear `status: 'UNAVAILABLE'` → `technicalStatus: 'unavailable'`
- Mapear `status: 'COMING SOON'` → `technicalStatus: 'coming-soon'`
- Mapear `status: 'PRIVATE BETA'` → `technicalStatus: 'private-beta'`
- Añadir `canonicalStatus` field con status derivado

#### Paso 3.3: Actualizar `/apps/admin/src/data/ecosistema.ts`
- Mapear `status: 'disponible'` → `technicalStatus: 'operational'` si purchasable en canónico
- Mapear `status: 'desarrollo'` → `technicalStatus: 'development'`
- Mapear `status: 'proximamente'` → `technicalStatus: 'coming-soon'`
- Añadir `canonicalCommercialStatus` field
- Resolver contradicciones: si ecosistema dice 'disponible' pero products.ts dice 'UNAVAILABLE', gana la regla más estricta (unavailable/informational)

#### Paso 3.4: Actualizar componentes de interfaz
- `ProductCard`, `EcosystemProduct`, componentes del landing
- Implementar lógica `useEcosystemProduct` vista en MATRIZ_ESTADOS_Y_CTA.md
- Probar que CTA solo aparezca en productoscorrectos
- Revisar responsive y UX en todos los estados

---

### Fase 4: Validación y retroalimentación (Duración: 5-7 días)

#### Paso 4.1: QA en entorno staging
- Probar todas las páginas que muestran productos: landing, grids, detail pages, filtros
- Verificar que productos purchasables tengan CTA y link correctos
- Verificar que productos no purchasables NO tengan CTA de compra
- Confirmar que estados development/coming-soon/private-beta tengan mensajes apropiados

#### Paso 4.2: Revisión con equipo de producto
- Presentar catálogo canónico resultado
- Validar decisiones políticas (qué productos are purchasable vs informational)
- Ajustar si algún producto fue clasificado incorrectamente

#### Paso 4.3: Pruebas de regresión
- Confirmar que no se hayan roto funcionalidades existentes
- Verificar que feature flags sigan funcionando en sus contextos originales
- Confirmar que ningún despliegue se haya visto afectado
- Revisar que URLs antiguas aún funcionen (redirección o compatibilidad)

#### Paso 4.3: Firma off
- Aprobar versión final del catálogo canónico
- Documentar decisiones tomadas para el registro

---

### Fase 5: Despliegue y monitoreo (Duración: 3-5 días)

#### Paso 5.1: Despliegue a producción
- Desplegar actualizaciones de types, scripts, datos canónicos
- Desplegar actualizaciones de componentes de interfaz
- Monitorear logs en primeros 24h para detectar errores

#### Paso 5.2: Monitoreo post-despliegue
- Dashboard de errores relacionados con catálogo
- Monitoreo de CTA clicks y conversión
- Recolección de feedback de usuarios/ventas
- Ajustes menores si es necesario

#### Paso 5.3: Cierre oficial
- Actualizar documentación interna
- Comunicar cambios al equipo
- Marcar migración como completada en reporte mensual

---

## 3. ROLLBACK PLAN (Si algo sale mal)

### Scenario 1: El script genera comerciales_status incorrectos para muchos productos
- **Acción**: Revertir cambios en `/packages/config/products.ts`, `/apps/admin/src/data/products.ts`, `/apps/admin/src/data/ecosistema.ts`
- **Restaurar**: Estructuras originales intactas
- **Lección**: Revisar lógica de transformación, ejecutar validación manual adicional antes de aplicar

### Scenario 2: Los componentes de interfaz rompen por cambios de estructura
- **Acción**: Mantener compatibilidad hacia atrás - los fields nuevos (`canonicalId`, `canonicalStatus`) son opcionales (`optional`) y tienen defaults
- **Restaurar**: Si los componentes totalmente rompen, revertir cambios de componentes, mantener solo tipos y datos canónicos en archivos aislados
- **Lección**: Los types y el script de generación deben ser independientes de la UI; la UI debe ser gracefully degradable

### Scenario 3: Feature flags dejan de tener efecto
- **Acción**: Verificar que los flags en `packages/feature-flags/index.ts` no hayan sido modificados
- **Restaurar**: Los flags mantienen sus valores originales; el canónico los integra pero no los reemplaza
- **Lección**: Los feature flags son independientes; el canónico los usa solo para mapear commercialStatus, no para controlar flags

### Scenario 4: Algunos productos desaparecen del catálogo público inesperadamente
- **Acción**: Revisar por qué - probablemente `domainValidated=false` los estaba poniendo en `informational`/`hidden`. Decidir si eso es correcto o necesidad de manual validation.
- **Restaurar**: Ajustar decisiones manuales para productos críticos de negocio
- **Lección**: Validación humana para productos flag-ship o con alto reconocimiento de marca

### Scenario 5: Quejas de clientes sobre CTA roto o links inválidos
- **Acción**: Revisar logs, corregir URLs específicas, ajustar comercialStatus si es necesario
- **Restaurar**: Mantener comunicación con clientes sobre cambios de estado
- **Lección**: Comunicación anticipada sobre migración de productos y estados

---

## 4. RIESGOS Y MITIGACIÓN DETALLADA

| Riesgo | Probabilidad | Impacto | Mitigación |
|---|---|---|---|
| Productos críticos perdidos del catálogo (ej. Moderno One con followers) | Media | Alta | Validación manual de productos con base de clientes existente antes de ponerlos `hidden`; comunicar cambios |
| Inconsistencia entre teams (algunos usan source A, otros source B) | Alta | Media | Forzar comunicación: "A partir de la fecha X, todas las decisiones públicas usan canonical-products. Sources individuales solo para desarrollo interno." |
| Pérdida de ventas por poner productos en "informational" al ser "purchasable" | Alta | Alta | Fase de validación QA extensiva; para productos dudad duvidoso, mantener `purchasable` temporalmente y hacer ajuste después de 2 semanas de datos |
| Confusión en team de ventas sobre por qué algunos productos tienen CTA y otros no | Media | Media | Documentación clara + sesión de entrenamiento + tabla resumida (la que traje en MATRIZ_ESTADOS_Y_CTA.md) |
| Feature flags dejados en estado inconsistente después | Baja | Baja | Revisar flags después de la migración; documentar que siguen vigentes para desarrollo interno |
| HTTP validation da falsos negativos (dominio caído momentáneamente) | Media | Media | Ejecutar validación HTTP en ventana de 5-10 minutos, no puntual; o considerar validación humana para borderline cases |

---

## 5. CRONOGRAMA RESUMIDO

| Semana | Actividad principal |
|---|---|
| **Semana 1** | Validación HTTP, catalogar inconsistencias, preparar scripts |
| **Semana 2** | Ejecutar generator canonical, revisar resultados, ajustar manualmente |
| **Semana 3-4** | Integrar con consumidores (3 sources + interfaces) |
| **Semana 5-6** | QA, revisión producto, pruebas de regresión |
| **Semana 7** | Despliegue producción, monitoreo, cierre oficial |

**Duración total estimada: 7 semanas (aprox. 1.5 meses)**

---

## 6. RECURSOS NECESARIOS

### Humanos:
- Equipo de desarrollo TypeScript/Next.js (2-3 desarrolladores)
- Equipo de producto (1 persona para validar decisiones comerciales)
- QA/Testing (1 persona para validación de regresión)
- DevOps (opcional, para despliegue y monitoreo)

### Técnicos:
- Entorno Node.js para scripts de transformación
- Acceso a las 3 sources actuales (`packages/config`, `apps/admin/src/data`, repositorios git)
- Herramientas de fetch HTTP (Node fetch, o similar)
- Entorno de staging idéntico o similar a producción

### Entregables:
- `packages/canonical-products/types.ts` ✅ (planeado)
- `packages/canonical-products/index.js` ✅ (planeado)
- `canonical-products.json` o export module
- Scripts de validación HTTP añadidos a `scripts/`
- Actualizaciones a 3 sources existentes (compatibilidad backwards)
- Actualizaciones a componentes de interfaz
- Documentación de decisiones (estos 5 archivos que estamos creando)
- Guía de migración para futuros equipos

---

## 7. PREGUNTAS PARA RESOLVER ANTES DE MIGRAR

Antes de ejecutar la Fase 2, es necesario definir 3 decisiones clave:

### 1. ¿Nova AI es `purchasable` o `informational`?
- Ya tiene dominio HTTP 200 y status consistente en sources
- Decisión: Given HTTP 200 + status consistente, debería ser `purchasable`

### 2. ¿Qué hacer con Academia Online y Moderno One (dominios 404)?
- Opción A: Poner `informational` + `hidden` (no visibles en catálogo público principal)
- Opción B: Poner `private-beta` con CTA 'solicitar-acceso' (si hay intención de reactivarlos)
- Opción C: Mantener `not-for-sale` (producto dado de baja permanentemente)
- **Recomendación**: Opción A para el inmediato, dejar abierta la Opción B si hay roadmap de reactivación

### 3. ¿Voice AI y Cinema Studio AI son `development` o `private-beta`?
- Tienen `enableVoiceAI: true` y `enableCinemaStudioBeta: true` por defecto en flags
- Pero dominios 404
- Decisión: Los flags no deberían tornar estos `purchasable`. Status debería ser `development` o `informational` maximo, dada la realidad HTTP.
- **Recomendación**: `development` + `informational`, sin CTA de compra. Los flags continúan activos para desarrollo interno.

### 4. ¿Moderno Style & Tech es `private-beta` o `not-for-sale`?
- dice `PRIVATE BETA` en products.ts admin pero dominio 404
- Decisión: Si el dominio no existe, no puede ser beta privada accessible. Máximo `informational` o `not-for-sale`.
- **Recomendación**: `informational` + `hidden` hasta tener dominio reactivado o producto definido.

### 5. ¿tracker.moderno.com.ar tiene CTA o es solo información?
- HTTP 200 pero no en ninguna source
- Decisión: Tratar como `operational` + `informational` con CTA `'conocer'` si hay relevancia comercial, o `informational` sin CTA si es nuevo/sin definir.
- **Recomendación**: `informational` con CTA `'conocer'` dado que es un producto funcional detectado.

---

## 8. CONCLUSIÓN

La migración a una fuente única de verdad del catálogo Moderno es necesaria y urgente para evitar que las contradicciones entre las 3 sources actuales continúen multiplicándose con cada nuevo producto añadido.

**Beneficios esperados**:
1. Catálogo público consistente - mismo producto siempre mismo estado en todas las páginas
2. CTA correctos - comprar solo en productos realmente disponibles
3. Menor mantenimiento - un solo punto de verdad en lugar de sincronizar 3 sources
4. Decisiones basadas en realidad HTTP - no en suposiciones de `isActiveByDefault`
5. Facilitación de incorporación de nuevos productos - el script de migración puede ser reutilizado

**Riesgo de no migrar**:
- Continuar contradicciones cada vez más fuertes
- Mostrar productos con CTA llevando a dominios 404 o productos unavailable
- Confusión en equipos y clientes
- Dificultad creciente para añadir nuevos productos sin generar más inconsistencias

**Próximo paso crítico**: Definir las 5 preguntas clave (sección 7) y obtener aprobación para ejecutar la Fase 1 (validación HTTP y preparación de scripts).

---
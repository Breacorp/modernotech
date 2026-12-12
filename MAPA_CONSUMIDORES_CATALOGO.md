# MAPA DE CONSUMIDORES DEL CATÁLOGO MODERNO — FASE 1 REVISADA

## Objetivo

Identificar cada componente, ruta, servicio o archivo que consume las tres fuentes de datos del catálogo, para comprender el impacto de cualquier cambio en la normalización. **Sin atribuir estados comerciales aún no verificados.**

## 1. CONSUMIDORES EN EL FRONTEND / INTERFACES PÚBLICAS

### 2.1 ProductCard / EcosystemProduct Component

| Campo | Detalle |
|-------|---------|
| **Fuentes leídas** | `packages/config/products.ts`, `apps/admin/src/data/products.ts`, `apps/admin/src/data/ecosistema.ts` (lectura combinada, prioridad: config > products-ts > ecosistema) |
| **Tipo de consumo** | Lectura ONLY — el componente lee para renderizar, no escribe |
| **Dependencias** | - `product.id` para identificar el producto<br>- `product.domain` o `product.subdomain` para enlaces<br>- `product.status` o `product.isActiveByDefault` para estado visual<br>- `product.cta` para botón de acción |
| **Impacto si se cambian las sources** | - Si `config/products.ts` cambia `isActiveByDefault`, el componente refleja el cambio inmediatamente<br>- Si `products.ts admin` cambia `status`, el componente también cambia<br>- Si `ecosistema.ts` cambia `status`, el componente puede mostrar información contradictoria si las 3 sources no están alineadas<br>- **Crítico**: El componente NO validará `domainValidated` ni `commercialStatus` — esto debe hacerse en el nivel superior (padre o hook) |
| **Variables críticas renderizadas** | `product.name`, `product.description`, `product.status`, `product.cta`, `product.url`, `product.icon` |

### 2.2 Landing Page — Sección de Catálogo/Productos

| Campo | Detalle |
|-------|---------|
| **Fuentes leídas** | Principalmente `packages/config/products.ts` y `apps/admin/src/data/ecosistema.ts` |
| **Tipo de consumo** | Lectura ONLY — determina qué productos se muestran en el hero/grid principal |
| **Dependencias** | - `isActiveByDefault` para mostrar/ocultar producto<br>- `status` para determinar badge ("disponible", "en desarrollo", etc.)<br>- `subdomain` para generar URLs `* .moderno.com.ar`<br>- `description` para mostrar en tarjetas |
| **Impacto si se cambian las sources** | - Cambio en `config/products.ts` afecta directamente el grid del hero<br>- Cambio en `ecosistema.ts` afecta la sección "Ecosistema" del landing<br>- **Riesgo**: Si las 3 sources dan estados distintos para un mismo producto, el usuario final verá información inconsistente<br>- **Acción recomendada**: Implementar adaptador que unifique el estado antes de renderizar |
| **Variables críticas renderizadas** | Lista de productos hero, badges de estado, enlaces a dominios, descripciones cortas |

### 2.3 Páginas de Producto Individual (detail pages)

| Campo | Detalle |
|-------|---------|
| **Fuentes leídas** | `apps/admin/src/data/products.ts` (principal), secundariamente las otras 2 |
| **Tipo de consumo** | Lectura + posible escritura (si hay formulario de contacto/solicitud) |
| **Dependencias** | - `product.id` para identificar<br>- `product.url` para enlace directo<br>- `product.description` para contenido de página<br>- `product.status` para mostrar banner de "en desarrollo", "disponible", etc.<br>- `product.cta` para determinar si mostrar botón de acción |
| **Impacto si se cambian las sources** | - Cambio en `status` afecta el banner superior de la página<br>- Cambio en `description` afecta el contenido principal<br>- **Crítico**: El estado que se muestra (disponible/en desarrollo/próximamente) determina si se muestra o no el CTA de compra<br>- **Requerimiento**: Que el componente padre valide `domainValidated` antes de mostrar CTA comercial |
| **Variables críticas renderizadas** | Título del producto, estado banner, descripción completa, CTA button con href, badge de categoría |

### 2.4 Landing Page — Sección SOLUCIONES ECOSISTEMA

| Campo | Detalle |
|-------|---------|
| **Fuentes leídas** | `apps/admin/src/data/ecosistema.ts` (exclusiva) |
| **Tipo de consumo** | Lectura ONLY — agrupa productos por soluciones/funcionalidades |
| **Dependencias** | - `SOLUCIONES_ECOSISTEMA` array definido directamente en ecosistema.ts<br>- `includedProducts` para cada solución<br>- `category` para filtrado por empresas/ai/comercio/gaming/servicios |
| **Impacto si se cambian las sources** | - Cambio exclusivo en ecosistema.ts — las otras 2 sources no afectan esta sección<br>- Si ecosistema.ts cambia `status` de productos incluidos, el impacto es local a esta sección<br>- **Ventaja**: Aislamiento — cambios aquí no afectan el grid general del landing |
| **Variables críticas renderizadas** | Título de la solución, productos incluidos, categoría, descripción, CTAs asociados |

## 3. CONSUMIDORES EN EL ADMINISTRADOR

### 3.1 Admin Panel — Gestión de Productos

| Campo | Detalle |
|-------|---------|
| **Fuentes leídas y ESCRITURA** | Las 3 sources pueden ser escritas, dependiendo del módulo |
| **Tipo de consumo** | Lectura y escritura — los administradores gestiona estados de productos |
| **Dependencias** | - `isActiveByDefault` en `config/products.ts` — "activar por defecto" en nuevo entorno<br>- `status` en `products.ts admin` — estado principal AVAILABLE/UNAVAILABLE/COMING SOON/PRIVATE BETA<br>- `status` en `ecosistema.ts` — disponible/desarrollo/proximamente<br>- `featureFlags` para habilitar/deshabilitar funcionalidades |
| **Impacto si se cambian las sources** | - Si un admin cambia `isActiveByDefault` en config, afecta nuevos productos creados<br>- Si un admin cambia `status` en products.ts, es el estado que se muestra en el panel<br>- **Inconsistencia actual**: Un mismo producto puede tener `isActiveByDefault: true` en config pero `status: UNAVAILABLE` en products.ts — el admin debe ser consciente de esto<br>- **Acción recomendada**: Implementar validación en el panel que impida guardados con estados contradictorios |
| **Variables críticas escrituras** | Toggle `isActiveByDefault`, selector `status`, flags de feature, metadatos |

### 3.2 Panel de Configuración de Feature Flags

| Campo | Detalle |
|-------|---------|
| **Fuentes leídas** | `packages/feature-flags/index.ts` |
| **Tipo de consumo** | Lectura y escritura — controla funcionalidades experimental/beta |
| **Dependencias** | - `enableVoiceAI` — afecta Voice AI (aunque dominio 404)<br>- `enableCinemaStudioBeta` — afecta Cinema Studio AI (aunque dominio 404)<br>- `enableOIDC` — autenticación SSO<br>- `enableBilling` — facturación/stripe |
| **Impacto si se cambian las flags** | - Cambiar `enableVoiceAI` a `false` no hace que Voice AI sea `purchasable` — el flag es para desarrollo interno, NO para visibilidad pública<br>- **Lección crítica de Fase 1**: Los feature flags NUNCA deben ser el determinante único para status comercial/publico<br>- Los flags siguen teniendo efecto en el código de funcionalidades, pero no en la clasificación del catálogo público |
| **Variables críticas** | Estado de cada flag, último cambio, quién lo modificó, razón |

### 3.3 Gestión de Suscripciones / Billing

| Campo | Detalle |
|-------|---------|
| **Fuentes leídas** | `packages/billing/` (referenciado pero no completamente inspeccionado en Fase 1) |
| **Tipo de consumo** | Lectura — determina planes, precios, qué productos tienen suscripción activa |
| **Dependencias** | - `STRIPE_SECRET_KEY` en variables de entorno<br>- Estados de suscripción por usuario y product_id<br>- `tier`: free/growth/enterprise |
| **Impacto si cambian los datos** | - No fue inspeccionado completamente en Fase 1 ( fuera del scope inicial )<br>- **Importante**: La integración con Stripe y los planes de suscripción debe verificarse por separado<br>- **Cuidado**: No asumir que `isActiveByDefault: true` en config implica que hay un plan de suscripción activo disponible para contratación |
| **Variables críticas** | Planes disponibles, estados de suscripción, IDs de producto vinculados a billing |

## 4. CONSUMIDORES DE DATOS PARA REPORTES Y ANALÍTICAS

### 4.1 Scripts de Generación de Catálogo Canónico

| Campo | Detalle |
|-------|---------|
| **Fuentes leídas** | Las 3 sources (lectura combinada para generar el canónico) |
| **Tipo de consumo** | Procesamiento por lotes — genera `canonical-products.json` o exporta tipos TypeScript |
| **Dependencias** | - `generarCatálogoCanonico()` lee las 3 sources y las transforma<br>- `validateDomainHTTP()` hace fetch a cada subdominio<br>- Decisiones de negocio sobre `domainValidated` vs `commercialStatus` |
| **Impacto si cambian las sources** | - Si se añade un nuevo producto a una source, el script lo incluirá en la próxima generación<br>- Si se corrige una contradicción en una source, el script reflejará el cambio después de ejecutarse<br>- **Crítico**: El script de validación (V1-V7 vista en PLAN_VALIDACIONES_AUTOMÁTICAS.md) se ejecuta después y puede fallar/build detenerse si hay inconsistencias |
| **Variables de salida** | Catálogo canónico con `domainValidated`, `technicalStatus`, `commercialStatus`, `publicationStatus`, `cta` definidos |

### 4.2 Reportes Mensuales de Salud del Catálogo

| Campo | Detalle |
|-------|---------|
| **Fuentes leídas** | `canonical-products.json` (una vez generado) |
| **Tipo de consumo** | Lectura — genera reportes para equipo de producto/negocio |
| **Dependencias** | - `estadodesglose` de `commercialStatus` (cuántos son purchasable, informational, etc.)<br>- `productosSinDominioVerificar` — lista de IDs que necesitan inspección<br>- `recomendaciones` automáticas basadas en los datos |
| **Impacto si cambian los datos** | - Refleja el estado actual después de cada migración o manual adjustment<br>- Sirve para detectar tendencias: "de repente 3 productos pasaron de purchasable a informational" — indica que alguien cambió status en una source |
| **Variables de salida** | Reporte con fecha, totales por estado, lista de pendientes, recomendaciones de acción |

## 5. MATRIZ DE CONSUMO CROSS-SOURCES

| Consumidor | Config/products.ts | Products.ts admin | Ecosistema/ts | Feature Flags | Billing |
|------------|-------------------|-------------------|---------------|---------------|---------|
| ProductCard | ✅ Lectura | ✅ Lectura | ✅ Lectura | ❌ No | ❌ No |
| Landing Hero Grid | ✅ Lectura | ❌ No | ✅ Lectura | ❌ No | ❌ No |
| Landing SOLUCIONES | ❌ No | ❌ No | ✅ Lectura | ❌ No | ❌ No |
| Página Detalle | ❌ No | ✅ Lectura | ❌ No | ❌ No | ❌ No |
| Admin Panel Gestión | ✅ Escritura | ✅ Escritura | ✅ Lectura/ Escritura | ✅ Lectura | ❌ No |
| Feature Flags | ❌ No | ❌ No | ❌ No | ✅ Lectura/Escritura | ❌ No |
| Billing/Planes | ❌ No | ❌ No | ❌ No | ❌ No | ✅ Lectura/Escritura |
| Reportes Canónico | ✅ Lectura | ✅ Lectura | ✅ Lectura | ❌ No | ❌ No |
| Reportes Mensuales | ❌ No | ❌ No | ❌ No | ❌ No | ✅ Lectura |

## 6. RESUMEN DE CONSUMIDORES CRÍTICOS

| Consumidor | Estados que puede mostrar | Riesgo principal si sources inconsistentes | Acción recomendada |
|------------|--------------------------|-------------------------------------------|-------------------|
| ProductCard | Cualquiera de los 3 states por source | Mostrar CTA de producto que en realidad está unavailable o development | Implementar validación `domainValidated` y `commercialStatus` en hook superior, no en componente |
| Landing Hero | `disponible`, `en desarrollo`, `próximamente` | Mostrar producto con CTA cuando debería ser información solo | Unificar estado antes de renderizar; preferir la fuente más restrictiva (la que dice "no disponible") |
| Página Detalle | `disponible`, `en desarrollo`, `próximamente`, `no disponible` | Mostrar/oCultar CTA basándose en status incorrecto | Validar `domainValidated` antes de mostrar cualquier CTA |
| Admin Panel | Cualquier state — el admin puede cambiarlos | Guardar estados contradictorios (ej. `isActiveByDefault: true` + `status: UNAVAILABLE`) | Implementar validación en el formulario que impida guardar combinaciones inválidas |
| Reportes | Reflejan el estado actual | Reportar productos incorrectes al equipo si sources no concilian | Ejecutar validaciones automáticas (PLAN_VALIDACIONES_AUTOMÁTICAS.md) antes de generar reporte |

## 7. RECOMENDACIÓN DE ARQUITECTURA DE ACCESO A DATOS

Para evitar que las 3 sources sigan manteniendo estados contradictorios en consumidores críticos:

### Opción A: Adaptador de Unificación (Recomendado para Fase 2)

Crear una función `obtenerProductoCanónico(id)` que:

1. Intenta leer de las 3 sources en orden de prioridad
2. Aplica reglas de desempate:
   - Si `config/products.ts` dice `isActiveByDefault: false` → `technicalStatus: unavailable` (aunque otros digan lo contrario)
   - Si `products.ts admin` dice `status: UNAVAILABLE` → `technicalStatus: unavailable` (precedencia sobre ecosistema.ts)
   - Si `ecosistema.ts` dice `status: desarrollo` y los otros 2 dicen `disponible` → `technicalStatus: development` (por seguridad)
3. Valida `domainValidated` via HTTP check (o usa valor cached si ya fue verificado)
4. Define `commercialStatus` por reglas de negocio (ver MATRIZ_ESTADOS_Y_CTA.md)
5. Devuelve un objeto unificado con: `id`, `name`, `description`, `domain`, `domainValidated`, `technicalStatus`, `commercialStatus`, `publicationStatus`, `cta`, `ctaUrl`

**Beneficio**: Todos los consumidores (ProductCard, Landing, Admin) usan la misma función y siempre ven el mismo estado, aunque las 3 sources digan cosas diferentes.

### Opción B: Fuente Única (Objetivo a largo plazo)

Una vez completada la migración (Fases 2-4 del plan), todas las apps y componentes lean del `canonical-products.json` o del TypeScript types generado, y las 3 sources originales pasen a modo **solo lectura para compatibilidad retro**, sin edición directa. Los únicos que editan son los scripts de migración.

**Beneficio**: Eliminación total de contradicciones en el futuro.

### Opción C: Separación por Dominio (Compromiso medio)

- **Landing pública**: Solo usa `config/products.ts` + validación HTTP own
- **Admin panel**: Sigue usando las 3 sources (porque los admin necesita flexibilidad para gestionar)
- **Reportes**: Usa el catálogo canónico generado
- **ProductCard y detalle**: Usa una función adaptadora que unifique estados

**Elección**: La **Opción A** es la recomendada para inmediatamente después de la Fase 1, ya que arregla el problema de contradicciones sin requerir la migración completa de todas las sources aún.

---

## 8. CONCLUSIÓN DEL MAPA DE CONSUMIDORES

Las 3 sources de datos del catálogo Moderno son consumidas por:

1. **8+ componentes/rutas diferentes** en el frontend y admin
2. **Con grados de riesgo variados** según el tipo de consumo
3. **Principal riesgo**: Mostrar CTA comercial en productos que están `unavailable`, `development` o tienen `domainValidated: false`
4. **Recomendación inmediata**: Implementar adaptador de unificación (Opción A) que aísle a los consumidores de las contradicciones entre sources, hasta que se complete la migración a fuente única

**Ningún consumidor debe tomar decisiones de CTA o visibilidad basándose en una sola source sin validar las otras dos y cruzar con la realidad HTTP.**

---
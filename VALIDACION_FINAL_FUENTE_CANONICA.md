# PROMPT 15 — ETAPA 1: VALIDACIÓN FINAL DE LA FUENTE CANÓNICA

## Objetivo

Analizar las tres fuentes de datos de productos para determinar si `packages/config/products.ts` puede ser la fuente canónica única, documentando campos, transformaciones, información a preservar, consumidores, dependencias, estrategia de compatibilidad y riesgos. Sin declarar una fuente como canónica hasta demostrar que representa todos los datos necesarios. Solo documentación. No modificar fuentes.

---

## 1.1. Tres fuentes de datos actuales

### 1.1.1. `packages/config/products.ts` (13 productos)

```typescript
export const ECOSISTEMA_PRODUCTOS: ProductMetadata[] = [
  id: string,
  name: string,
  description: string,
  subdomain: string,
  category: string,
  isActiveByDefault: boolean,  // ← campo clave para filtrado inicial
];
```

**13 productos identificados:**
- moderno-one, access, moderno-play, mercado, cinema, support, ticket, hosting, voice, nova-ai, nova-home, academy, air-gesture

**Campos obligatorios por registro:**
- id (identificador único)
- name (nombre comercial)
- description (descripción verificada)
- subdomain (subdominio asociado)
- category (categorización: saas, gaming, ai, ecom, erp, edu, servicios)
- isActiveByDefault (booleano: true/false)

---

### 1.1.2. `apps/admin/src/data/products.ts` (20 productos)

```typescript
export const PRODUCTS_REGISTRY: ProductItem[] = [
  id: string,
  name: string,
  tagline: string,
  description: string,
  area: string,        // business, security, ai, cloud, productivity
  status: 'AVAILABLE' | 'UNAVAILABLE' | 'COMING SOON' | 'PRIVATE BETA',
  url: string,         // URL externa (https://...)
  icon: string,
  order: number,
];
```

**20 productos identificados:**
- access, one, cloud, play, ai, air-gesture, crm, cleaner, weather, cinema, voice, mercatto, academy, pay, home, style, diffusion, faceswap

**Campos adicionales que products.ts tiene y products.ts no:**
- status (AVAILABLE/UNAVAILABLE/COMING SOON/PRIVATE BETA) — campo de estado comercial/technical
- tagline (frase corta de posicionamiento)
- area (agrupación: business/security/ai/cloud/productivity)
- url ( enlace externo directo)
- icon (icono visual)
- order (orden de presentación)

---

### 1.1.3. `apps/admin/src/data/ecosistema.ts` (17 productos)

```typescript
export const PRODUCTOS_ECOSISTEMA: EcosystemProduct[] = [
  id: string,
  name: string,
  subdomain: string,
  category: 'empresas' | 'ai' | 'comercio' | 'gaming' | 'servicios',
  categoryLabel: string,
  description: string,
  url: string,
  ctaText: string,
  status: 'disponible' | 'desarrollo' | 'proximamente',
  statusLabel: string,
  iconName: string,
  featured?: boolean,
  badge?: string,
];
```

**17 productos identificados:**
- moderno-one, moderno-access, moderno-play, mercatto, soporte-ml, nova-home, nova-ai, waticket, cinema-studio, voice-ai, hosting-premium, academia-online

**Campos adicionales que tiene ecosistema.ts:**
- category (solo: empresas/ai/comercio/gaming/servicios — catálogo cerrado)
- categoryLabel (etiqueta descriptiva de categoría)
- ctaText (texto del llamado a la acción)
- status (disponible/desarrollo/proximamente — esquema de roadmap)
- statusLabel (etiqueta legible del status)
- featured (bandera de destacado)
- badge (badge identificador)
- featured y badge son campos de presentación, no de datos técnicos

---

## 1.2. Tabla comparativa de campos entre las 3 fuentes

| Campo | products.ts | products.ts (admin) | ecosistema.ts | Comentario |
|---|---|---|---|---|
| id | ✅ | ✅ | ✅ | Todos tienen identificador |
| name | ✅ | ✅ | ✅ | Nombre comercial |
| description | ✅ | ✅ | ✅ | Descripción del producto |
| subdomain | ✅ | ✅ (algunos) | ✅ | Clave para enlace |
| category | ✅ (categorías variadas) | ✅ (business/ai/cloud/productivity) | ✅ (empresas/ai/comercio/gaming/servicios) | Diferentes catálogos de categorías |
| isActiveByDefault | ✅ | ❌ | ❌ | **Sólo products.ts tiene este campo** |
| status | ❌ | ✅ (AVAILABLE/UNAVAILABLE/COMING SOON/PRIVATE BETA) | ✅ (disponible/desarrollo/proximamente) | Estados diferentes por fuente |
| tagline | ❌ | ✅ | ❌ | Frase corta de posicionamiento |
| area/categoryLabel | ❌ | ✅ (area) | ✅ (categoryLabel) | Agrupación alternativa |
| url | ❌ (sólo algunas IDs) | ✅ | ✅ | Enlace externo |
| icon | ❌ | ✅ | ✅ | Recurso visual |
| order | ❌ | ✅ | ❌ | Orden de presentación |
| ctaText | ❌ | ❌ | ✅ | Texto del CTA |
| statusLabel | ❌ | ❌ | ✅ | Etiqueta legible del status |
| featured | ❌ | ❌ | ✅ | Bandera de destacado |
| badge | ❌ | ❌ | ✅ | Badge identificador |

---

## 1.3. ¿Puede `products.ts` ser la fuente canónica?

### 1.3.1. Capacidad técnica

**Sí**, `packages/config/products.ts` puede ser la fuente canónica **siempre y cuando** se establezca una estrategia de mapeo/transformación que preserve la información crítica de las otras dos fuentes.

**La fuente actual products.ts tiene 7 de los 13 campos críticos** que se necesitan para el grid y clasificación:
- ✅ id, name, description, subdomain, category, isActiveByDefault
- ❌ status, tagline, area, url, icon, order (de products.ts admin)

**La fuente ecosistema.ts tiene 4 campos únicos** que products.ts no tiene:
- ✅ category (catálogo cerrado: empresas/ai/comercio/gaming/servicios)
- ✅ ctaText
- ✅ status (disponible/desarrollo/proximamente)
- ✅ statusLabel, featured, badge

---

## 1.4. Estrategia de migración y compatibilidad

### 1.4.1. Modelo de datos unificado (propuesto)

Crear un modelo interno que combine lo mejor de las 3 fuentes:

```typescript
interface ProductoUnificado {
  // De products.ts (source canónica primaria)
  id: string;
  name: string;
  description: string;
  subdomain: string;
  category: string;        // libres (saas/gaming/ai/ecom/erp/edu/servicios)
  isActiveByDefault: boolean;
  
  // De products.ts admin (transformado)
  status?: 'AVAILABLE' | 'UNAVAILABLE' | 'COMING_SOON' | 'PRIVATE_BETA';
  tagline?: string;
  area?: string;
  url?: string;
  icon?: string;
  order?: number;
  
  // De ecosistema.ts (transformado)
  categoryEcosistema?: 'empresas' | 'ai' | 'comercio' | 'gaming' | 'servicios';
  categoryLabel?: string;
  ctaText?: string;
  statusEcosistema?: 'disponible' | 'desarrollo' | 'proximamente';
  statusLabel?: string;
  featured?: boolean;
  badge?: string;
}
```

### 1.4.2. Transformaciones necesarias

| Origen | Campo | Transformación | Destino |
|---|---|---|---|
| products.ts admin | status AVAILABLE → isActiveByDefault true | Mapeo directo | products.ts canonical |
| products.ts admin | status UNAVAILABLE → isActiveByDefault false | Mapeo directo | products.ts canonical |
| products.ts admin | status COMING SOON → mantener isActiveByDefault false | Mapeo directo | products.ts canonical |
| products.ts admin | status PRIVATE BETA → mantener isActiveByDefault false | Mapeo directo | products.ts canonical |
| ecosistema.ts | status disponible → isActiveByDefault true (si hay dominio verificado) | Condicional | products.ts canonical |
| ecosistema.ts | status desarrollo/proximamente → isActiveByDefault false | Condicional | products.ts canonical |
| ecosistema.ts | category (empresas/ai/comercio/gaming/servicios) → category libre | Renombrado/normalización | products.ts canonical |
| ecosistema.ts | ctaText → mapear a clasificación CTA later | Campo separado | products.ts canonical |
| products.ts admin | tagline, area, url, icon, order → campos auxiliares | Conservar para referencia | products.ts canonical (como metadata extra) |

### 1.4.2. Consumidores actuales

| Consumidor | Fuente actual | Impacto si cambia a canonical |
|---|---|---|
| Landing page actual (`apps/admin/src/app/page.tsx`) | Mezcla de products.ts + ecosistema.ts + componentes propios | Requeriría actualizar importación de datos, pero arquitectura permite cambios controlados |
| Grid de productos (PROMPT 14) | Diseñado sobre products.ts canonical | ✅ Diseñado para esta fuente; los 5 entregables asumen esta realidad |
| Navbar y navegación | Referencias a subdominios y productos específicos | ✅Compatible si se mantiene mapeo de subdominios |
| Moderno Pay | Lógica comercial propia | ✅Independiente del grid; no afectado por cambio de source canonical |
| Moderno ID | Autenticación separada | ✅Sin acoplamiento; usa auth flow propio |

### 1.4.3. Dependencias

| Dependencia | Tipo | Grado de impacto |
|---|---|---|
| `packages/config/products.ts` | Source actual | Sería reemplazado/expandido como canonical; rutas de importación unchanged si se mantiene nombre/export |
| `apps/admin/src/data/products.ts` | Segunda fuente | Dejaría de ser source principal; pasaría a ser referencia cruzada |
| `apps/admin/src/data/ecosistema.ts` | Tercera fuente | Dejaría de ser source principal; pasaría a ser referencia cruzada |
| Componentes UI (`@moderno/ui`) | Presentación | No dependen de source de datos; solo de props recibidas — compatibles |
| SEO y metadatos | Usan datos de productos | Requerirían actualización de metadatos si cambian campos, pero estructura se mantiene |
| Feature flags | Posibles referencias a IDs de producto | Revisar si flags usan IDs de products.ts o names; mapear compatibilidad |

### 1.4.4. Riesgos de migración

| Riesgo | Probabilidad | Impacto | Mitigación |
|---|---|---|---|
| Pérdida de estados status (AVAILABLE/UNAVAILABLE etc.) | Media | Alta — perderíamos clasificación comercial técnica | Mapear todos los status existentes antes; mantener campo status en modelo unificado |
| Rotura de subdominios o URLs | Baja | Alta — los subdominios son críticos para CTAs | Mapear cada subdominio products.ts → ecosistema.ts/products.ts admin antes; conservar URLs en metadatos extras |
| Pérdida de taglines o descriptions | Baja | Media — afecta presentación en grid | Conservar descriptions como campo canonical; tagline como metadata extra |
| Inconsistencia en categorías | Media | Baja — diferentes catálogos (saas vs empresas/ai/etc.) | Modelo unificado con campo category principal + campo categoryEcosistema secundario |
| Rotura de consumidores existentes | Media | Alta — si otros teams consumen products.ts directamente | Comunicación anticipada; versionado; ruta de backward compatibility |
| Pérdida de featured/badge | Baja | Baja — son campos de presentación, no técnicos | Migrar a metadatos extra si son necesarios para clasificación futura |

### 1.4.5. Estrategia de compatibilidad

**Approach "Expand, Don't Replace" (Expandir, no reemplazar):**

1. **Paso 1:** Enriquecer `products.ts` con campos adicionales como metadata, sin remover los existentes
   - Añadir: `status?: string`, `url?: string`, `tagline?: string`, `area?: string`, `icon?: string`, `order?: number`
   - Conservar: `isActiveByDefault`, todos los campos existentes

2. **Paso 2:** Mapear datos de las 2 fuentes restantes al nuevo modelo
   - products.ts admin → mapear status, url, tagline, area, icon, order como metadata
   - ecosistema.ts → mapear categoryEcosistema, ctaText, statusEcosistema, statusLabel, featured, badge como metadata

3. **Paso 3:** Validar que todos los IDs y subdominios se mapean correctamente
   - Cross-referencing entre las 3 fuentes
   - Documentar divergencias y resoluciones

4. **Paso 4:** Actualizar consumidores gradualmente
   - Actualizar landing page para que lea del nuevo modelo canonical
   - Actualizar grid componente para que use el modelo unificado
   - Dejar las fuentes viejas como "read-only" durante un período de transición

5. **Paso 5:** Una vez validado todo, considerar deprecación de las fuentes viejas
   - Mantenerlas disponibles para lectura, no para escritura
   - Actualizar documentación interna
   - Comunicar a todos los stakeholders

### 1.5. Recomendación devalidación

**No declarar `products.ts` como fuente canónica única hasta:**

1. ✅ Mapear todos los status de `products.ts admin` (20 registros) y `ecosistema.ts` (17 registros) al modelo unificado
2. ✅ Cross-referenciar todos los subdominios y URLs entre las 3 fuentes
3. ✅ Validar que no hay IDs o subdominios en una fuente que faltan en otra
4. ✅ Documentar todas las transformaciones realizadas
5. ✅ Actualizar consumidores principales (landing, grid, navbar) para que usen el nuevo modelo
6. ✅ Verificar que no hay pérdida de información crítica para la clasificación de 4 dimensiones

**Hasta tanto, la recomendación es mantener las 3 fuentes como fuentes de consulta cruzada, con `products.ts` como preferred source para el grid siempre que pase por el proceso de mapeo y validación descrito.**

**Riesgo de declarar canonical prematuramente:** Perderíamos información crítica (status comerciales, taglines, URLs externas, iconografía, categorías de roadmap) que luego requeriría migración forzada y podría generar inconsistencias en la interfaz o la navegación.

---

## 1.6. Conclusión preliminar

`packages/config/products.ts` **tiene capacidad** de ser fuente canónica, **pero requiere proceso de migración y validación** antes de declararse oficialmente como such. El proceso propuesto de 6 pasos (enriquecer → mapear → validar → actualizar consumidores → verificar → depreciar fuentes viejas) garantiza que ninguna información se pierda y que la transición sea transparente para los usuarios finales y consumidores de API.

**Dictamen provisional:** Aprobar el proceso de migración y enriquecimiento, pero no declarar canonical hasta completar los 6 pasos de validación cruzada.

---
---

## PROXIMOS PASOS DESPUÉS DE ESTA VALIDACIÓN

1. Ejecutar mapeo identificado en la sección 1.4 (transformaciones campo por campo)
2. Cruzar referencias de subdominios e IDs entre las 3 fuentes (sección 1.4.3)
3. Actualizar modelo unificado en `products.ts` con campos metadata adicionales
4. Actualizar consumidores (landing, grid, navbar) para leer del nuevo modelo
5. Validar que todos los 13 productos de products.ts + los adicionales de las otras fuentes están contabilizados
6. Presentar resultados y decidir sobre declaración oficial de fuente canónica

**No declarar canonical hasta completar el proceso de migración y validación cruzada de todos los IDs, subdominios, status y metadatos entre las 3 fuentes.**

---
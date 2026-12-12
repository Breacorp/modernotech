# MODELO CANÓNICO DE PRODUCTOS MODERNO

## Objetivo

Diseñar una estructura canónica única que sirva como fuente de verdad para las tres fuentes de datos actuales:
- `/packages/config/products.ts`
- `/apps/admin/src/data/products.ts`
- `/apps/admin/src/data/ecosistema.ts`

## 1. ESTRUCTURA CANÓNICA

### Interfaz TypeScript del producto canónico

```typescript
export interface CanonicalProduct {
  // ID ESTABLE - Nunca debe cambiar
  id: string; // Ej: "access", "play", "nova-ai", etc.

  // NOMBRE OFICIAL - Documentado y verificado
  name: string; // Ej: "Moderno Access"

  // DESCRIPCIÓN VERIFICADA - Basada en documentación real
  description: string; // Sin marketing inventado, basada en features comprobadas

  // DOMINIO - Validado por HTTP
  domain: string; // Ej: "access.moderno.com.ar"
  domainValidated: boolean; // true si HTTP 200, false si no verificado

  // ESTADO TÉCNICO
  technicalStatus: 'operational' | 'partially-operational' | 'development' | 'unavailable' | 'unverified';

  // ESTADO COMERCIAL
  commercialStatus: 'purchasable' | 'request-quote' | 'informational' | 'private-beta' | 'not-for-sale';

  // ESTADO DE PUBLICACIÓN
  publicationStatus: 'public' | 'hidden' | 'internal';

  // CTAs DISPONIBLES - Solo uno por producto
  cta: 'comprar' | 'contratar' | 'probar' | 'entrar' | 'conocer' | 'solicitar-acceso' | 'consultar' | null;

  // DESTINO DEL CTA - URL real validada
  ctaUrl?: string; // Solo si domainValidated es true

  // EVIDENCIA
  evidence: {
    source: 'config' | 'products-ts' | 'ecosistema' | 'http-check';
    dateVerified: string; // Formato ISO
    httpStatus?: number;
    notes?: string;
  };

  // DEPENDENCIAS
  dependencies?: string[]; // IDs de productos que este requiere

  // FLAGS APLICABLES
  featureFlags?: string[]; // Ej: ["enableVoiceAI"] si corresponde
}
```

## 2. REGLAS DE TRANSFORMACIÓN DE LAS 3 SOURCES ACTUALES

### De `/packages/config/products.ts` a Canonical

| Campo Canonical | Origen en config/products.ts | Regla de transformación |
|---|---|---|
| `id` | `prod.id` | Mapeo directo |
| `name` | `prod.name` | Mapeo directo |
| `description` | `prod.description` | Mantener tal cual |
| `domain` | `prod.subdomain` | Validar HTTP 200 después; si no hay dominio real, `domainValidated: false` |
| `technicalStatus` | `prod.isActiveByDefault` ? 'operational' : 'unavailable' | `isActiveByDefault: true` → 'operational', pero SOLO si domainValidated=true |
| `commercialStatus` | Depende | Ver tabla siguiente |
| `publicationStatus` | No definido | Default: 'public' si technicalStatus='operational', si no → 'hidden' |
| `cta` | No definido | Determinar por commercialStatus (ver matriz CTA) |
| `ctaUrl` | No definido | `https://${prod.subdomain}` si domainValidated=true, si no → null |
| `evidence.source` | 'config' | Fijo |
| `evidence.dateVerified` | Ahora | Fecha de ejecución del script de migración |
| `evidence.httpStatus` | No definido | Ejecutar fetch HTTPS y guardar resultado |
| `dependencies` | No definido | Revisar packages/product-registry/index.ts |
| `featureFlags` | No definido | Revisar packages/feature-flags/index.ts |

**Regla crítica**: `isActiveByDefault` en config/products.ts **NUNCA** debe ser la única fuente para determinar `commercialStatus` o visibilidad pública. Debe combinarse con validación HTTP.

---

### De `/apps/admin/src/data/products.ts` a Canonical

| Campo Canonical | Origen en products.ts admin | Regla de transformación |
|---|---|---|
| `id` | `product.id` | Mapeo directo |
| `name` | `product.name` | Mapeo directo |
| `description` | `product.description` | Mantener tal cual |
| `domain` | `product.url` | Extraer hostname de la URL; si url es externa validar |
| `technicalStatus` | `product.status` | Mapear: AVAILABLE→'operational', UNAVAILABLE→'unavailable', COMING SOON→'coming-soon', PRIVATE BETA→'private-beta' |
| `commercialStatus` | No definido directamente | Mapear desde technicalStatus + validación HTTP |
| `publicationStatus` | No definido | Default: 'public' si status='AVAILABLE', si no → 'hidden' |
| `cta` | No definido | Mapear desde commercialStatus |
| `ctaUrl` | `product.url` | Usar URL existente si status!='UNAVAILABLE' |
| `evidence.source` | 'products-ts' | Fijo |
| `evidence.dateVerified` | Ahora | Fecha de migración |
| `evidence.httpStatus` | No definido | Validar HTTP 200/404 |
| `dependencies` | No definido | Revisar product-registry |
| `featureFlags` | No definido | Revisar feature-flags |

**Mapeo technicalStatus → commercialStatus**:
- AVAILABLE → 'purchasable' (si domainValidated=true)
- UNAVAILABLE → 'not-for-sale'
- COMING SOON → 'informational'
- PRIVATE BETA → 'private-beta'

---

### De `/apps/admin/src/data/ecosistema.ts` a Canonical

| Campo Canonical | Origen en ecosistema.ts | Regla de transformación |
|---|---|---|
| `id` | `prod.id` | Mapeo directo |
| `name` | `prod.name` | Mapeo directo |
| `description` | `prod.description` | Mantener tal cual |
| `domain` | `prod.subdomain` | Validar HTTP 200 |
| `technicalStatus` | `prod.status` | Mapear: 'disponible'→'operational', 'desarrollo'→'development', 'proximamente'→'coming-soon' |
| `commercialStatus` | No definido | Mapear desde technicalStatus + domainValidated |
| `publicationStatus` | No definido | 'public' si operational y domainValidated, si no → 'hidden' |
| `cta` | No definido | 'conocer' si purchasable, 'solicitar-acceso' si private-beta, 'informational' si development/coming-soon |
| `ctaUrl` | `prod.url` | Si domainValidated=true |
| `evidence.source` | 'ecosistema' | Fijo |
| `evidence.dateVerified` | Ahora | Fecha de migración |
| `evidence.httpStatus` | No definido | Validar HTTP |
| `dependencies` | No definido | - |
| `featureFlags` | No definido | Relacionar con enableVoiceAI, enableCinemaStudioBeta |

**Mapeo ecosistema status → commercialStatus**:
- 'disponible' + domainValidated=true → 'purchasable'
- 'disponible' + domainValidated=false → 'informational'
- 'desarrollo' → 'development' (informational, sin CTA)
- 'proximamente' → 'coming-soon' (informational, sin CTA)

---

## 3. MATRIZ DE TRANSFORMACIÓN ESTADO-COMERCIAL

| technicalStatus | domainValidated | commercialStatus | publicationStatus | cta | Notes |
|---|---|---|---|---|---|
| operational | true | purchasable | public | 'comprar' / 'contratar' | Mostrar CTA principal |
| operational | false | informational | hidden | null | Mostrar info, sin CTA |
| development | true/false | development | hidden | 'solicitar-acceso' / 'informational' | Solo info, banner "en desarrollo" |
| coming-soon | true/false | coming-soon | hidden | 'informational' | "Próximamente", sin CTA |
| private-beta | true | private-beta | public | 'solicitar-acceso' | Beta privada, solicitud requerida |
| private-beta | false | private-beta | hidden | null | Sin exposición pública |
| unavailable | true/false | not-for-sale | hidden | null | Ocultar del catálogo público |
| unverified | true | informational | hidden | 'consultar' | Documentado pero sin confirmar |
| unverified | false | not-for-sale | hidden | null | Sin datos suficientes |

**Regla de oro**: Si `domainValidated=false` (domínio HTTP 404 o no verificado), el `commercialStatus` MÁXIMO puede ser 'informational'. Nunca 'purchasable'.

---

## 4. CONSOLIDACIÓN DE FEATURE FLAGS

### Integración con el modelo canónico

| Producto | Feature Flag | Affects | Regla |
|---|---|---|---|
| Voice AI | `enableVoiceAI` | commercialStatus | El flag NO determina status comercial. Si domainValidated=false, status='not-for-sale' independientemente del flag |
| Cinema Studio AI | `enableCinemaStudioBeta` | technicalStatus | Flag controla desarrollo interno, NO visibilidad pública |
| Moderno ID | `enableOIDC` | domainValidated | Flag OIDC no afecta disponibilidad de dominio |
| Billing | `enableBilling` | commercialStatus | Solo si status='purchasable', habilita pasarela Stripe |

**Regla crítica**: Las feature flags son para control de lanzamiento DESENVOLLO, no para políticas comerciales PUBLICAS. Cambiar un flag no debería poder tornar un producto "disponible" si el dominio no existe o está marcado como unavailable.

---

## 5. EJEMPLO DE PRODUCTOS CANÓNICOS RESULTANTES

### Moderno Access (ejemplo consolidado)

```typescript
{
  id: 'access',
  name: 'Moderno Access',
  description: 'Control de acceso inteligente Multi-Tenant para edificios y oficinas corporativas.',
  domain: 'access.moderno.com.ar',
  domainValidated: true, // HTTP 200 confirmado
  technicalStatus: 'operational',
  commercialStatus: 'purchasable',
  publicationStatus: 'public',
  cta: 'comprar',
  ctaUrl: 'https://access.moderno.com.ar',
  evidence: {
    source: 'config+http',
    dateVerified: '2026-12-12',
    httpStatus: 200,
    notes: 'Dominio verificado en auditoría completa'
  },
  dependencies: [],
  featureFlags: []
}
```

### Academia Online (ejemplo consolidado - después de corregir)

```typescript
{
  id: 'academy',
  name: 'Academia Online',
  description: 'Cursos de programación, IA, marketing y desarrollo de habilidades del futuro.',
  domain: 'academy.moderno.com.ar',
  domainValidated: false, // HTTP 404 en verificación
  technicalStatus: 'unverified',
  commercialStatus: 'informational',
  publicationStatus: 'hidden', // O 'internal' si es solo para clientes existentes
  cta: 'consultar', // O null si totalmente hidden
  ctaUrl: null,
  evidence: {
    source: 'ecosistema+http',
    dateVerified: '2026-12-12',
    httpStatus: 404,
    notes: 'Estado inconsistente entre sources, dominio no desplegado. Pendiente de definición.'
  },
  dependencies: [],
  featureFlags: []
}
```

### Moderno Diffusion (ejemplo de inconsistencia corregida)

```typescript
{
  id: 'diffusion',
  name: 'Moderno Diffusion',
  description: 'Generación local de imágenes con Inteligencia Artificial.',
  domain: 'diffusion.moderno.com.ar',
  domainValidated: true, // HTTP 200 confirmado
  technicalStatus: 'operational',
  commercialStatus: 'purchasable', // O 'informational' dependiendo decisión política
  publicationStatus: 'public',
  cta: 'probar', // O 'comprar' dependiendo modelo de negocio
  ctaUrl: 'https://diffusion.moderno.com.ar',
  evidence: {
    source: 'ecosistema+http',
    dateVerified: '2026-12-12',
    httpStatus: 200,
    notes: 'HTTP 200 confirma despliegue, pero codebase marca isActiveByDefault: false. Decisión: considerar disponible por realidad HTTP.'
  },
  dependencies: [],
  featureFlags: []
}
```

---

## 6. ARCHIVO CANÓNICO TYPEScript PROPUESTO

### `packages/canonical-products/types.ts`

```typescript
export interface CanonicalProduct {
  id: string;
  name: string;
  description: string;
  domain: string;
  domainValidated: boolean;
  technicalStatus: 'operational' | 'partially-operational' | 'development' | 'unavailable' | 'unverified';
  commercialStatus: 'purchasable' | 'request-quote' | 'informational' | 'private-beta' | 'not-for-sale';
  publicationStatus: 'public' | 'hidden' | 'internal';
  cta: 'comprar' | 'contratar' | 'probar' | 'entrar' | 'conocer' | 'solicitar-acceso' | 'consultar' | null;
  ctaUrl?: string;
  evidence: {
    source: 'config' | 'products-ts' | 'ecosistema' | 'http-check';
    dateVerified: string;
    httpStatus?: number;
    notes?: string;
  };
  dependencies?: string[];
  featureFlags?: string[];
}

export interface CanonicalCatalog {
  products: CanonicalProduct[];
  lastUpdated: string;
  verificationMethod: 'batch-http-check' | 'manual' | 'mixed';
}

export function isPurchasable(product: CanonicalProduct): boolean {
  return product.commercialStatus === 'purchasable' && product.domainValidated === true;
}

export function canShowCTA(product: CanonicalProduct): boolean {
  return product.publicationStatus === 'public' && product.cta !== null;
}

export function getCTAText(product: CanonicalProduct): string | null {
  if (!canShowCTA(product)) return null;
  return product.cta;
}
```

### `packages/canonical-products/index.ts` - Motor de migración

```typescript
import { ECOSISTEMA_PRODUCTOS } from "@moderno/config/products";
import { PRODUCTS_REGISTRY } from "@moderno/admin/src/data/products";
import { PRODUCTOS_ECOSISTEMA } from "@moderno/admin/src/data/ecosistema";
import { CanonicalProduct, CanonicalCatalog } from "./types";

// Fuentes de datos
const configProducts = ECOSISTEMA_PRODUCTOS;
const adminProducts = PRODUCTS_REGISTRY;
const ecosystemProducts = PRODUCTOS_ECOSISTEMA;

// Función para validar dominio por HTTP (simulada - en producción usaría fetch real)
async function validateDomain(domain: string): Promise<boolean> {
  try {
    const response = await fetch(`https://${domain}`);
    return response.ok;
  } catch {
    return false;
  }
}

// Transformar un producto de config/products.ts
function transformFromConfig(product: any): CanonicalProduct {
  return {
    id: product.id,
    name: product.name,
    description: product.description,
    domain: product.subdomain,
    domainValidated: false, // Se validará después en lote
    technicalStatus: product.isActiveByDefault ? 'operational' : 'unavailable',
    commercialStatus: 'informational', // Default hasta validar HTTP
    publicationStatus: 'hidden',
    cta: null,
    ctaUrl: null,
    evidence: {
      source: 'config',
      dateVerified: new Date().toISOString(),
      notes: 'Pending HTTP validation'
    },
    dependencies: [], // Cargar de product-registry después
    featureFlags: [] // Cargar de feature-flags después
  };
}

// Transformar un producto de products.ts admin
function transformFromProductsTs(product: any): CanonicalProduct {
  const statusMap: Record<string, 'operational' | 'unavailable' | 'coming-soon' | 'private-beta'> = {
    AVAILABLE: 'operational',
    UNAVAILABLE: 'unavailable',
    COMING_SOON: 'coming-soon',
    PRIVATE_BETA: 'private-beta'
  };

  const technicalStatus = statusMap[product.status] || 'unverified';
  
  let commercialStatus: 'purchasable' | 'request-quote' | 'informational' | 'private-beta' | 'not-for-sale';
  let cta: 'comprar' | 'contratar' | 'probar' | 'entrar' | 'conocer' | 'solicitar-acceso' | 'consultar' | null = null;

  switch (technicalStatus) {
    case 'operational':
      commercialStatus = 'purchasable';
      cta = 'comprar';
      break;
    case 'unavailable':
      commercialStatus = 'not-for-sale';
      cta = null;
      break;
    case 'coming-soon':
      commercialStatus = 'informational';
      cta = 'informational';
      break;
    case 'private-beta':
      commercialStatus = 'private-beta';
      cta = 'solicitar-acceso';
      break;
    default:
      commercialStatus = 'informational';
      cta = null;
  }

  return {
    id: product.id,
    name: product.name,
    description: product.description,
    domain: new URL(product.url).hostname,
    domainValidated: false, // Validar después
    technicalStatus,
    commercialStatus,
    publicationStatus: 'public',
    cta,
    ctaUrl: product.url,
    evidence: {
      source: 'products-ts',
      dateVerified: new Date().toISOString(),
      httpStatus: undefined,
      notes: undefined
    },
    dependencies: [],
    featureFlags: []
  };
}

// Transformar un producto de ecosistema.ts
function transformFromEcosistema(prod: any): CanonicalProduct {
  const statusMap: Record<string, 'operational' | 'development' | 'coming-soon'> = {
    disponible: 'operational',
    desarrollo: 'development',
    proximamente: 'coming-soon'
  };

  const technicalStatus = statusMap[prod.status] || 'unverified';
  
  let commercialStatus: 'purchasable' | 'request-quote' | 'informational' | 'private-beta' | 'not-for-sale';
  let cta: 'comprar' | 'contratar' | 'probar' | 'entrar' | 'conocer' | 'solicitar-acceso' | 'consultar' | null = null;

  switch (technicalStatus) {
    case 'operational':
      commercialStatus = 'purchasable';
      cta = 'conocer';
      break;
    case 'development':
      commercialStatus = 'informational';
      cta = 'informational';
      break;
    case 'coming-soon':
      commercialStatus = 'informational';
      cta = 'informational';
      break;
    default:
      commercialStatus = 'informational';
      cta = null;
  }

  return {
    id: prod.id,
    name: prod.name,
    description: prod.description,
    domain: prod.subdomain,
    domainValidated: false,
    technicalStatus,
    commercialStatus,
    publicationStatus: 'public',
    cta,
    ctaUrl: prod.url,
    evidence: {
      source: 'ecosistema',
      dateVerified: new Date().toISOString(),
      httpStatus: undefined,
      notes: undefined
    },
    dependencies: [],
    featureFlags: []
  };
}

// Motor principal de migración
export function generarCatálogoCanonico(): CanonicalCatalog {
  const products: CanonicalProduct[] = [];
  
  // Transformar de todas las sources
  configProducts.forEach(prod => products.push(transformFromConfig(prod)));
  adminProducts.forEach(prod => products.push(transformFromProductsTs(prod)));
  ecosystemProducts.forEach(prod => products.push(transformFromEcosistema(prod)));
  
  // Validar dominios HTTP en lote (pendiente ejecutar)
  // products.forEach(async prod => {
  //   prod.domainValidated = await validateDomain(prod.domain);
  // });
  
  // Determinar commercialStatus final después de validación HTTP
  // products.forEach(prod => {
  //   if (!prod.domainValidated) {
  //     // Si no pasó HTTP, maximo puede ser informational
  //     if (prod.commercialStatus === 'purchasable') {
  //       prod.commercialStatus = 'informational';
  //       prod.cta = null;
  //     }
  //   }
  // });
  
  return {
    products,
    lastUpdated: new Date().toISOString(),
    verificationMethod: 'mixed' // Config + products-ts + ecosistema + pending HTTP
  };
}
```

---

## 7. REGLA DE EXCLUSIÓN DEL CATÁLOGO PÚBLICO

### Productos que NUNCA deben aparecer con CTA de compra en catálogo público:

| Condición | Acción |
|---|---|
| `domainValidated=false` | Ocultar CTA, mostrar como "informational" máximo |
| `commercialStatus='not-for-sale'` | Ocultar del catálogo público o mostrar solo en interno |
| `commercialStatus='private-beta'` | Mostrar con CTA 'solicitar-acceso', nunca 'comprar' |
| `technicalStatus='unavailable'` | Ocultar del catálogo público |
| `technicalStatus='development' || 'coming-soon'` | Mostrar banner informativo, SIN CTA de compra |
| `publicationStatus='hidden'` | No aparecer en catálogo público visible |

### Productos que SÍ pueden aparecer con CTA de compra:

| Condición | CTA Permitido |
|---|---|
| `domainValidated=true` + `commercialStatus='purchasable'` | 'comprar' / 'contratar' |
| `domainValidated=true` + `commercialStatus='private-beta'` | 'solicitar-acceso' |
| `domainValidated=true` + otros states | Definir según política comercial |

---

## 8. PLAN DE EJECUCIÓN PASO A PASO

### Fase 1: Generación del catálogo canónico (esta semana)
1. Ejecutar script `generarCatálogoCanonico()` 
2. Validar dominios HTTP para los 23 productos
3. Ajustar commercialStatus según resultados
4. Generar archivo `canonical-products.json` con resultados

### Fase 2: Actualización de consumidores (2 semanas)
1. Actualizar `/packages/config/products.ts` para que consuma del canónico
2. Actualizar `/apps/admin/src/data/products.ts` idem
3. Actualizar `/apps/admin/src/data/ecosistema.ts` idem
4. Verificar que no haya pérdidas de funcionalidad en apps existentes

### Fase 3: Implementación en interfaces (3 semanas)
1. Actualizar componentes ProductCard/EcosystemProduct para usar el nuevo modelo
2. Implementar validaciones automáticas en tiempo de renderizado
3. Probar que CTA solo aparezca en productos correctos
4. Revisar accesibilidad y UX de estados informational vs purchasable

### Fase 4: Validación y retroalimentación (1 semana)
1. QA en entorno staging
2. Revisión con equipo de producto
3. Ajustes finales
4. Despliegue a producción

---

## 9. RIESGOS Y MITIGACIÓN

| Riesgo | Probabilidad | Impacto | Mitigación |
|---|---|---|---|
| Pérdida de productos del catálogo actual | Media | Alta | Validar HTTP antes de quitar CTA; productos "informational" siguen visibles |
| Quejas de clientes por productos "ya disponibles" que ahora no lo son | Alta | Media | Comunicación clara de qué productos cambiaron de estado y por qué |
| Inconsistencia entre teams que usan sources distintas | Alta | Media | Forzar uso del canónico en nuevos desarrollos; deprecación gradual de sources antiguas |
| Feature flags dejados sin efecto después de la normalización | Baja | Baja | Documentar relación flags-status; los flags siguen teniendo efecto en desarrollo, no en visibilidad pública |
| HTTP validation falla o es inconsistente | Media | Media | Ejecutar validación en múltiples horarios/días; considerar validación humana para casos borderline |

---

## 10. CONCLUSIONES

El modelo canónico resuelve las inconsistencias fundamentales identificadas en la auditoría:

1. **Una sola fuente de verdad**: Los 3 sources actuales se transforman al canónico, no al revés
2. **Estados independientes**: technicalStatus, commercialStatus y publicationStatus están separados, no mezclados
3. **CTA explícitos**: Cada producto tiene una acción CTA definida, no asignada automáticamente
4. **Validación HTTP como techo**: El dominio HTTP 200 es el límite superior para commercialStatus='purchasable'
5. **Feature flags aislados**: Los flags no pueden sobrescribir el estado comercial/publico

La implementación requiere:
- Script de migración TypeScript
- Validación HTTP de todos los dominios (23 productos)
- Actualización de las 3 sources actuales (read-only, generar nuevas versiones desde el canónico)
- Actualización de componentes de interfaz

**Próximo paso**: Ejecutar el script de generación del catálogo canónico con validación HTTP real y revisar los resultados antes de actualizar consumidores.
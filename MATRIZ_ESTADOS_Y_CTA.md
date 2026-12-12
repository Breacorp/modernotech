# MATRIZ DE ESTADOS Y CTAs DEL CATÁLOGO MODERNO

## Objetivo

Definir explícitamente, para cada posible combinación de estados, qué debe mostrarse en el catálogo público: si hay CTA, cuál es el texto, y qué acción corresponde. Basado en el modelo canónico `CanonicalProduct`.

## 1. ESTADOS TÉCNICOS DISPONIBLES

| Código | Nombre | Significado | Cuándo aplicar |
|---|---|---|---|
| `operational` | Operativo | Producto en producción, funcional, disponible | HTTP 200 + status consistente en sources |
| `partially-operational` | Parcialmente operativo | Funciona pero con limitaciones conocidas | Algún feature desactivado, modo degradado |
| `development` | En desarrollo | En proceso de construcción, no es versión final | `status: 'desarrollo'` en ecosistema, flag enabled pero dominio en beta |
| `coming-soon` | Próximamente | Anunciado pero no disponible aún | `status: 'proximamente'` en ecosistema, `COMING SOON` en products.ts |
| `unavailable` | No disponible | Producto dado de baja o sin disponibilidad | `status: 'UNAVAILABLE'` en products.ts, `isActiveByDefault: false` |
| `unverified` | No verificado | No hay suficiente evidencia | Dominio 404, sources contradictorias, sin validación HTTP |

## 2. ESTADOS COMERCIALES DISPONIBLES

| Código | Nombre | Significado | CTA asociado |
|---|---|---|---|
| `purchasable` | Comprar | Producto disponible para contratación inmediata | `'comprar'`, `'contratar'`, `'probar'`, `'entrar'`, `'conocer'` |
| `request-quote` | Solicitar cotización | Producto requiere cotización personalizada | `'solicitar-acceso'`, `'consultar'` |
| `informational` | Información solo | Producto documentado pero no para contratación directa | Sin CTA de compra, información visible |
| `private-beta` | Beta privada | Acceso restringido, solicitud requerida | `'solicitar-acceso'` (solicitud de ingreso a beta) |
| `not-for-sale` | No a la venta | Producto no disponible para contratación | Oculto del catálogo público o información solo |

## 3. ESTADOS DE PUBLICACIÓN

| Código | Nombre | Visibilidad en catálogo público |
|---|---|---|
| `public` | Público | Producto visible en catálogo principal, con CTA si corresponde |
| `hidden` | Oculto | No aparece en catálogo público visible, pero accesible internamente |
| `internal` | Interno | Solo para uso interno, empleados, partners |

## 4. MATRIZ COMPLETA ESTADO × CTA

### Formato: [technicalStatus] [domainValidated] → [commercialStatus] → [publicationStatus] → [cta permitido] → [texto CTA]

#### NIVEL 1: Productos disponibles para compra (el objetivo)

| technicalStatus | domainValidated | commercialStatus | publicationStatus | cta permitido | Texto CTA |
|---|---|---|---|---|---|
| operational | true | purchasable | public | ✅ Sí | `'comprar'` |
| operational | true | purchasable | public | ✅ Sí | `'contratar'` |
| operational | true | purchasable | public | ✅ Sí | `'probar'` |
| operational | true | purchasable | public | ✅ Sí | `'entrar'` |
| operational | true | purchasable | public | ✅ Sí | `'conocer'` |

**Ejemplos reales**:
- `access.moderno.com.ar` → operational + true → purchasable + public → `'comprar'`
- `play.moderno.com.ar` → operational + true → purchasable + public → `'entrar'`
- `pay.moderno.com.ar` → operational + true → purchasable + public → `'contratar'` / `'contratar producto'`
- `nova.moderno.com.ar` → operational + true → purchasable + public → `'conocer'`
- `diffusion.moderno.com.ar` → operational + true → purchasable + public → `'probar'`
- `faceswap.moderno.com.ar` → operational + true → purchasable + public → `'probar'`
- `air-gesture.moderno.com.ar` → operational + true → purchasable + public → `'probar'`
- `hosting.moderno.com.ar` → operational + true → purchasable + public → `'contratar'` / `'suscribir'`

---

#### NIVEL 2: Productos con CTA de solicitud/acceso

| technicalStatus | domainValidated | commercialStatus | publicationStatus | cta permitido | Texto CTA |
|---|---|---|---|---|---|
| private-beta | true | private-beta | public | ✅ Sí | `'solicitar-acceso'` |
| private-beta | false | private-beta | hidden | ❌ No | Ninguno (solo interno) |
| operational | false | informational | hidden | ❌ No | Ninguno |
| operational | false | informational | public | ⚠️ Sí (excepción) | `'consultar'` |

**Ejemplos reales**:
- `Moderno Style & Tech` (si tuviera dominio activo) → private-beta + true → `'solicitar-acceso'`
- `Academia Online` (estado actual: dominio 404) → operational/fals o unverified + false → informational + hidden → **NINGÚN CTA**

---

#### NIVEL 3: Productos en desarrollo / coming soon

| technicalStatus | domainValidated | commercialStatus | publicationStatus | cta permitido | Texto CTA | Observación |
|---|---|---|---|---|---|---|
| development | true/false | development | hidden | ❌ No | Ninguno | Mostrar banner "en desarrollo" en detail page |
| development | true/false | development | public | ⚠️ Sí (limitado) | `'informational'` | "Producto en desarrollo", sin CTA de compra |
| coming-soon | true/false | coming-soon | hidden | ❌ No | Ninguno | Solo en página de anuncio |
| coming-soon | true/false | coming-soon | public | ⚠️ Sí (limitado) | `'informational'` | "Próximamente", sin CTA de compra |

**Ejemplos reales**:
- `Nova Home` → coming-soon + (dominio 404) → informational + hidden → **NINGÚN CTA**
- `Cinema Studio AI` → development + (dominio 404) → development status → **NINGÚN CTA**
- `Voice AI` → development + (dominio 404aa) → development status → **NINGÚN CTA** (aunque flag enableVoiceAI=true)

---

#### NIVEL 4: Productos no disponibles

| technicalStatus | domainValidated | commercialStatus | publicationStatus | cta permitido | Texto CTA |
|---|---|---|---|---|---|
| unavailable | true/false | not-for-sale | hidden | ❌ No | Ninguno |
| unavailable | true/false | not-for-sale | public | ⚠️ Sí pero raro | `'informational'` (con explicación) |
| unverified | true/false | not-for-sale | hidden | ❌ No | Ninguno |
| unverified | true/false | informational | hidden | ❌ No | Ninguno |

**Ejemplos reales**:
- `Moderno AI` (`ai.moderno.com.ar`) → unavailable + (dominio 404) → not-for-sale + hidden → **Oculto**
- `WaTicket CRM` → unavailable + (dominio 404) → not-for-sale + hidden → **Oculto**
- `Moderno AI Cleaner Pro` → unavailable + (dominio 404) → not-for-sale + hidden → **Oculto**
- `Moderno Weather` → unavailable + (dominio 404) → not-for-sale + hidden → **Oculto**

---

#### NIVEL 5: Casos borde y excepciones

| technicalStatus | domainValidated | commercialStatus | publicationStatus | cta permitido | Texto CTA | Cuándo aplicar |
|---|---|---|---|---|---|---|
| operational | true | purchasable | public | ✅ Sí | CTA principal | Caso base deseado |
| operational | true | purchasable | public | ✅ Sí | `'conocer'` | Para productos donde la acción es "conocer más" antes de comprar |
| operational | false | informational | public | ⚠️ Con precaución | `'consultar'` | Solo si hay suficiente documentación aunque dominio no responda |
| unverified | true | informational | public | ⚠️ Con precaución | `'consultar'` | Cuando hay documentación pero no hay confirmación de disponibilidad |
| partial | true | purchasable | public | ✅ Sí | CTA principal | Producto con funcionalidades limitadas pero disponible |

**Excepciones notables**:
1. `tracker.moderno.com.ar`: Detectado HTTP 200 pero no en ninguna source. Tratar como `operational` + `informational` con CTA `'conocer'` si el producto tiene relevancia comercial, o `informational` sin CTA si es nuevo/sin definir.
2. `factory.moderno.com.ar` y `builder.moderno.com.ar`: HTTP 200 pero sin repositorio. Tratar como `unverified` + `informational`, sin CTA hasta definir qué producto son.

---

## 5. MAPA DE CTAs POR PRODUCTO REAL (DESPUÉS DE NORMALIZACIÓN)

| Producto | Dominio | technicalStatus | domainValidated | commercialStatus | publicationStatus | cta | Texto CTA |
|---|---|---|---|---|---|---|---|
| Moderno Access | `access.moderno.com.ar` | operational | ✅ true | purchasable | public | ✅ Sí | `'comprar'` |
| Moderno Play | `play.moderno.com.ar` | operational | ✅ true | purchasable | public | ✅ Sí | `'entrar'` |
| Moderno Cloud | `cloud.moderno.com.ar` | operational | ✅ true | purchasable | public | ✅ Sí | `'contratar'` / `'contratar'` |
| Moderno Mercatto | `mercatto.moderno.com.ar` | operational | ✅ true | purchasable | public | ✅ Sí | `'comprar'` / `'conocer'` |
| Moderno Pay | `pay.moderno.com.ar` | operational | ✅ true | purchasable | public | ✅ Sí | `'contratar'` |
| Moderno Track | `tracker.moderno.com.ar` | operational| ✅ true | purchasable | public | ✅ Sí | `'conocer'` |
| Nova AI | `nova.moderno.com.ar` | operational | ✅ true | purchasable | public | ✅ Sí | `'conocer'` |
| Moderno Diffusion | `diffusion.moderno.com.ar` | operational | ✅ true | purchasable | public | ✅ Sí | `'probar'` |
| Moderno FaceSwap AI | `faceswap.moderno.com.ar` | operational | ✅ true | purchasable | public | ✅ Sí | `'probar'` |
| Air Gesture | `air-gesture.moderno.com.ar` | operational | ✅ true | purchasable | public | ✅ Sí | `'probar'` |
| Hosting Premium | `hosting.moderno.com.ar` | operational | ✅ true | purchasable | public | ✅ Sí | `'contratar'` / `'suscribir'` |
| Moderno One | `one.moderno.com.ar` | unverified | ❌ false | informational | hidden | ❌ Ninguno | Solo si se despliega, sino hidden |
| Academia Online | `academy.moderno.com.ar` | unverified | ❌ false | informational | hidden | ❌ Ninguno | Pendiente definición |
| Cinema Studio AI | `cinema.moderno.com.ar` | development | ❌ false | development | hidden | ❌ Ninguno | "En desarrollo" |
| Voice AI | `voice.moderno.com.ar` | development | ❌ false | development | hidden | ❌ Ninguno | "En desarrollo" |
| Nova Home | `home.moderno.com.ar` | coming-soon | ❌ false | coming-soon | hidden | ❌ Ninguno | "Próximamente" |
| Moderno Style & Tech | `style.moderno.com.ar` | unverified | ❌ false | private-beta | hidden | ❌ Ninguno | O `not-for-sale` si beta cancelada |
| Moderno AI | `ai.moderno.com.ar` | unavailable | ❌ false | not-for-sale | hidden | ❌ Ninguno | "No disponible" |
| WaTicket CRM | `ticket.moderno.com.ar` | unavailable | ❌ false | not-for-sale | hidden | ❌ Ninguno | "No disponible" |
| Moderno AI Cleaner Pro | `cleaner.moderno.com.ar` | unavailable | ❌ false | not-for-sale | hidden | ❌ Ninguno | "No disponible" |
| Moderno Weather | `weather.moderno.com.ar` | unavailable | ❌ false | not-for-sale | hidden | ❌ Ninguno | "No disponible" |
| Soporte ML | `support.moderno.com.ar` | unavailable | ❌ false | not-for-sale | hidden | ❌ Ninguno | "No disponible" |

---

## 6. REGLA DE DECISIÓN AUTOMÁTICA PARA COMPONENTES

### Pseudocódigo para determinar renderizado de ProductCard:

```typescript
function determinarRenderizado(producto: CanonicalProduct) {
  // 1. Si no está validado el dominio, máximo informational
  if (!producto.domainValidated) {
    if (producto.commercialStatus === 'not-for-sale' || 
        producto.technicalStatus === 'unavailable' ||
        producto.technicalStatus === 'unverified') {
      return { 
        render: false, // Ocultar del catálogo público
        reason: 'domain-not-validated-or-unavailable'
      };
    }
    
    if (producto.commercialStatus === 'informational') {
      return { 
        render: true, 
        showInfoOnly: true,
        cta: null,
        reason: 'informational-only-domain-not-validated'
      };
    }
    
    if (producto.commercialStatus === 'private-beta') {
      return { 
        render: true,
        showBetaInfo: true,
        cta: 'solicitar-acceso',
        reason: 'private-beta-informational'
      };
    }
  }
  
  // 2. Si domainValidated=true, verificar commercialStatus
  if (producto.commercialStatus === 'purchasable') {
    return { 
      render: true,
      showCTA: true,
      ctaText: obtenerTextoCTA(producto.cta!),
      ctaUrl: producto.ctaUrl,
      reason: 'purchasable-available'
    };
  }
  
  // 3. Fallback
  return { 
    render: true,
    showInfoOnly: true,
    cta: null,
    reason: 'fallback-informational'
  };
}
```

---

## 7. RESUMEN VISUAL DE CTAs EN LA INTERFAZ

### Posiciones en la tarjeta ProductCard:

| Situación | Elemento visible | Acción |
|---|---|---|
| Producto purchasable + domainValidated | Botón grande "Comprar" / "Contratar" / "Probar" | Navega a dominio |
| Producto private-beta + domainValidated | Botón "Solicitar acceso" | Abre formulario de solicitud |
| Producto informational + domain-validated | Ícono/info circle, sin botón principal | Hover muestra descripción |
| Producto development/coming-soon | Etiqueta "En desarrollo" / "Próximamente" + información | Sin botón de acción |
| Producto unavailable/not-for-sale | Oculto del catálogo o tarjeta en modo "gris" | Texto "No disponible" |
| Producto sin dominio verificado | Tarjeta transparente o con patrón "pending" | Sin CTA, info de "próximamente disponible" |

---

## 8. IMPLEMENTACIÓN EN EL COMPONENTE EcosystemProduct

### PropTypes y defaults propuestos:

```typescript
interface EcosystemProductProps {
  productId: string; // ID canónico
  showCTA?: boolean; // Override if needed, default auto-detection
  className?: string;
}

// Estado interno calculado:
interface UseEcosystemProductResult {
  product: CanonicalProduct | null;
  isPurchasable: boolean;
  hasCTA: boolean;
  ctaText: string | null;
  ctaUrl: string | null;
  statusDisplay: string; // Lo que se muestra: "Disponible", "En desarrollo", etc.
  badge: string; // Badge visual: "Flagship", "Beta", "Próximamente", etc.
}
```

### Lógica de renderizado en el componente:

```typescript
function useEcosystemProduct(productId: string) {
  const product = canonicalCatalog.products.find(p => p.id === productId) || null;
  
  if (!product) {
    return {
      product: null,
      isPurchasable: false,
      hasCTA: false,
      ctaText: null,
      ctaUrl: null,
      statusDisplay: 'No disponible',
      badge: 'Sin datos'
    };
  }
  
  // Aplicar reglas de decisión
  const isPurchasable = product.domainValidated && 
                        product.commercialStatus === 'purchasable';
  
  const hasCTA = isPurchasable || 
                (product.commercialStatus === 'private-beta') ||
                (product.commercialStatus === 'informational' && product.domainValidated);
  
  let ctaText: string | null = null;
  let ctaUrl: string | null = null;
  let statusDisplay: string = '';
  let badge: string = '';
  
  if (isPurchasable) {
    // Determinar texto CTA según producto
    const ctaMap: Record<string, string> = {
      access: 'Comprar Access',
      play: 'Entrar Play',
      cloud: 'Contratar Cloud',
      marcatto: 'Conocer Mercatto',
      pay: 'Contratar Pay',
      track: 'Conocer Track',
      nova: 'Probar Nova',
      diffusion: 'Probar Diffusion',
      faceswap: 'Probar FaceSwap',
      'air-gesture': 'Probar Gesture',
      hosting: 'Contratar Hosting'
    };
    ctaText = ctaMap[product.id] || 'Comprar';
    ctaUrl = product.ctaUrl;
    statusDisplay = 'Disponible';
    badge = 'Disponible';
  } else if (product.commercialStatus === 'private-beta') {
    statusDisplay = 'Beta privada';
    badge = 'Beta';
    ctaText = 'Solicitar acceso';
    ctaUrl = '/solicitar-acceso'; // Ruta de formulario
  } else if (product.commercialStatus === 'informational') {
    statusDisplay = product.technicalStatus === 'development' 
      ? 'En desarrollo' 
      : product.technicalStatus === 'coming-soon' 
        ? 'Próximamente' 
        : 'Información';
    badge = product.technicalStatus === 'development' ? 'En desarrollo' 
             : product.technicalStatus === 'coming-soon' ? 'Próximamente' 
                : 'Información';
    ctaText = null;
    ctaUrl = null;
  } else if (product.commercialStatus === 'not-for-sale' || 
             product.technicalStatus === 'unavailable' ||
             product.technicalStatus === 'unverified') {
    statusDisplay = 'No disponible';
    badge = 'No disponible';
    ctaText = null;
    ctaUrl = null;
    // Opcional: no renderizar la tarjeta en el grid principal
  }
  
  return {
    product,
    isPurchasable,
    hasCTA: isPurchasable || ctaText !== null,
    ctaText,
    ctaUrl,
    statusDisplay,
    badge
  };
}
```

---

## 9. CONSISTENCIA CON LAS 3 SOURCES ACTUALES

### Cómo se mapea cada source al nuevo modelo:

| Source | Productos | Ajustes necesarios |
|---|---|---|
| `config/products.ts` | 13 productos | - Quitar `isActiveByDefault` como único determinante<br>- Agregar `domainValidated` por validación HTTP<br>- Migrar `commercialStatus` desde HTTP + flags |
| `products.ts admin` | 20 productos | - Mapear `status` AVAILABLE/UNAVAILABLE/COMING SOON/PRIVATE BETA a `technicalStatus`<br>- Validar dominios HTTP<br>- Definir `commercialStatus` desde technicalStatus + domainValidated |
| `ecosistema.ts` | 17 productos | - Mapear `status` disponible/desarrollo/proximamente a `technicalStatus`<br>- Definir `commercialStatus` desde technicalStatus<br>- Resolver contradicciones con products.ts |

### Punto de unión: El script de migración

El script `generarCatálogoCanonico()` (visto en MODELO_CANONICO_PRODUCTOS.md) es el que:
1. Lee las 3 sources
2. Valida dominios HTTP
3. Asigna `domainValidated: true/false`
4. Asigna `technicalStatus` desde cada source
5. Define `commercialStatus` por regla combinada
6. Genera el archivo canonical catalog JSON

**Después de la migración**, las 3 sources originales pueden seguir existiendo para consumo de sus respectivas apps, pero **todas las decisiones de visibilidad pública** deben basarse en el catálogo canónico, no en las sources individuales.

---

## 10. TABLA RESUMEN PARA DESARROLLADORES

| Condición del producto | Qu mostrar en catálogo | CTA |
|---|---|---|
| `domainValidated=true` + `commercialStatus=purchasable` | Tarjeta completa con botón | `'comprar'` / `'contratar'` / `'probar'` / etc. |
| `domainValidated=true` + `commercialStatus=private-beta` | Tarjeta con info + botón "Solicitar acceso" | `'solicitar-acceso'` |
| `domainValidated=false` + `commercialStatus=informational` | Tarjeta informativa, sin botón principal | Ninguno (info solo) |
| `domainValidated=false` + `commercialStatus` in `not-for-sale, unavailable, unverified` | Ocultar del catálogo público | Ninguno |
| `technicalStatus=development` + cualquier dominio | Banner "En desarrollo" + info, sin CTA | Ninguno |
| `technicalStatus=coming-soon` + cualquier dominio | Banner "Próximamente" + info, sin CTA | Ninguno |

---
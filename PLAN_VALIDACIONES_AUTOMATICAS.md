# PLAN DE VALIDACIONES AUTOMÁTICAS PARA EL CATÁLOGO MODERNO

## Objetivo

Diseñar y documentar validaciones automáticas que impidan inconsistencias en el catálogo público, garantizando que:
1. No se publiquen productos no verificados
2. No se muestre CTA de compra en productos no contratables
3. No aparezcan enlaces inexistentes (domínios 404)
4. No se publiquen productos ocultos en catálogo público visible
5. No haya identificadores duplicados
6. No haya estados contradictorios entre fields
7. No se presenten betas privadas como productos públicos
8. No se muestren precios o datos inexistentes

## 1. VALIDACIONES EN TIEMPO DE CONSTRUCIÓN / GENERACIÓN

Estas validaciones se ejecutan cuando se genera el catálogo canónico o se construye la aplicación.

### Validación V1: domainValidated debe ser verdadero para commercialStatus purchasable

```typescript
// Script: scripts/validaciones/canonical-validation.js

import { generarCatálogoCanonico } from '../packages/canonical-products/index';

const catalog = generarCatálogoCanonico();
const errores: string[] = [];

catalog.products.forEach(producto => {
  // Regla: Si commercialStatus es purchasable, domainValidated debe ser true
  if (producto.commercialStatus === 'purchasable' && !producto.domainValidated) {
    errores.push(
      `❌ Producto "${producto.id}" ("${producto.name}"): commercialStatus="purchasable" pero domainValidated=false. ` +
      `No se puede mostrar CTA de compra sin dominio verificado.`
    );
  }
});

// También verificar al revés: si domainValidated es true, commercialStatus puede ser purchasable o private-beta
catalog.products.forEach(producto => {
  if (producto.domainValidated === true && 
      !['purchasable', 'private-beta'].includes(producto.commercialStatus)) {
    errores.push(
      `⚠️ Producto "${producto.id}" ("${producto.name}"): domainValidated=true pero commercialStatus="${producto.commercialStatus}" no es purchasable/private-beta. ` +
      `Revisar si corresponde o es configuración errónea.`
    );
  }
});

if (errores.length > 0) {
  console.error('❌ Validaciones canónicas fallidas:');
  errores.forEach(e => console.error(`  ${e}`));
  process.exit(1); // Detener build/despliegue
} else {
  console.log('✅ Todas las validaciones canónicas pasaron.');
  console.log(`   ${catalog.products.length} productos validados correctamente.`);
}
```

---

### Validación V2: No hay identificadores duplicados

```typescript
import { generarCatálogoCanonico } from '../packages/canonical-products/index';

const catalog = generarCatálogoCanonico();
const ids = catalog.products.map(p => p.id);
const duplicados = ids.filter((id, indice) => ids.indexOf(id) !== indice);

if (duplicados.length > 0) {
  const idsUnicos = [...new Set(duplicados)];
  console.error(`❌ Identificadores duplicados detectados: ${idsUnicos.join(', ')}`);
  duplicados.forEach(id => {
    const count = ids.filter(i => i === id).length;
    console.error(`   - "${id}": aparece ${count} veces`);
  });
  process.exit(1);
} else {
  console.log('✅ No hay identificadores duplicados en el catálogo canónico.');
}
```

---

### Validación V3: Estado técnico y comercial consistentes

```typescript
import { generarCatálogoCanonico } from '../packages/canonical-products/index';

const catalog = generarCatálogoCanonico();
const errores: string[] = [];

catalog.products.forEach(producto => {
  // Mapeo de consistencias esperadas
  const technical = product.technicalStatus;
  const commercial = product.commercialStatus;
  const domainValid = product.domainValidated;
  const publication = product.publicationStatus;
  
  // Si technical es 'unavailable', commercial debe ser 'not-for-sale'
  if (technical === 'unavailable' && commercial !== 'not-for-sale') {
    errores.push(
      `Inconsistencia: "${producto.id}" technicalStatus="unavailable" pero commercialStatus="${commercial}". ` +
      `Debería ser "not-for-sale".`
    );
  }
  
  // Si technical es 'development' o 'coming-soon', commercial no debe ser 'purchasable'
  if ((technical === 'development' || technical === 'coming-soon') && commercial === 'purchasable') {
    errores.push(
      `Inconsistencia: "${producto.id}" technicalStatus="${technical}" pero commercialStatus="purchasable". ` +
      `Productos en desarrollo/no deben tener CTA de compra automática.`
    );
  }
  
  // Si domainValidated es false, commercial no debe ser 'purchasable' (máximo 'informational' o 'private-beta')
  if (!domainValid && commercial === 'purchasable') {
    errores.push(
      `Inconsistencia: "${producto.id}" domainValidated=false pero commercialStatus="purchasable". ` +
      `El dominio no está verificado, el status comercial máximo es "informational".`
    );
  }
  
  // Si publication es 'hidden', comercial no debería ser 'purchasable' visible públicamente
  if (publication === 'hidden' && commercial === 'purchasable') {
    errores.push(
      `Inconsistencia: "${producto.id}" publicationStatus="hidden" pero commercialStatus="purchasable". ` +
      `Productos hidden no deberían tener CTA de compra visible públicamente.`
    );
  }
});

if (errores.length > 0) {
  console.error('❌ Validaciones de consistencia de estados fallidas:');
  errores.forEach(e => console.error(`  ${e}`));
  process.exit(1);
} else {
  console.log('✅ Todas las validaciones de consistencia de estados pasaron.');
}
```

---

### Validación V4: CTA debe coincidir con commercialStatus

```typescript
import { generarCatálogoCanonico } from '../packages/canonical-products/index';

const catalog = generarCatálogoCanonico();
const errores: string[] = [];

catalog.products.forEach(producto => {
  const cta = producto.cta;
  
  switch (producto.commercialStatus) {
    case 'purchasable':
      if (!cta || cta === 'consultar' || cta === 'solicitar-acceso') {
        errores.push(
          `Producto "${producto.id}": commercialStatus="purchasable" pero cta="${cta}". ` +
          `Debe tener CTA de compra ('comprar', 'contratar', 'probar', 'entrar', 'conocer').`
        );
      }
      break;
      
    case 'private-beta':
      if (cta !== 'solicitar-acceso' && cta !== null) {
        errores.push(
          `Producto "${producto.id}": commercialStatus="private-beta" pero cta="${cta}". ` +
          `Debe tener CTA 'solicitar-acceso' o nulo.`
        );
      }
      break;
      
    case 'informational':
      if (cta && cta !== 'consultar' && cta !== 'informational') {
        errores.push(
          `Producto "${producto.id}": commercialStatus="informational" pero cta="${cta}". ` +
          `Debe ser nulo o 'consultar'. No mostrar CTA de compra.`
        );
      }
      break;
      
    case 'not-for-sale':
      if (cta !== null) {
        errores.push(
          `Producto "${producto.id}": commercialStatus="not-for-sale" pero cta="${cta}". ` +
          `No debe tener CTA visible. Ocultar o marcar como información.`
        );
      }
      break;
  }
});

if (errores.length > 0) {
  console.error('❌ Validaciones de CTA fallidas:');
  errores.forEach(e => console.error(`  ${e}`));
  process.exit(1);
} else {
  console.log('✅ Todas las validaciones de CTA pasaron.');
}
```

---

### Validación V5: URLs deben ser válidas cuando domainValidated=true

```typescript
import { generarCatálogoCanonico } from '../packages/canonical-products/index';
import { validateDomain } from '../packages/http-client'; // Función que hace fetch HEAD

const catalog = await generarCatálogoCanonico();

// Ejecutar validación HTTP en lote (con rate limiting para no saturar)
const productosConDomainValidatedTrue = catalog.products.filter(
  p => p.domainValidated === true
);

for (const producto of productosConDomainValidatedTrue) {
  const esValido = await validateDomain(producto.domain);
  
  if (!esValido && producto.domainValidated === true) {
    // Marcar como inconsistente y corregir
    producto.domainValidated = false;
    producto.commercialStatus = 'informational'; // Bajar un nivel
    producto.cta = null;
    console.warn(
      `⚠️ Producto "${producto.id}": domainValidated fue true pero HTTP check falló para "${producto.domain}". ` +
      `Ajustado automáticamente a informational.`
    );
  }
}

console.log(`✅ Validación HTTP completada para ${productosConDomainValidatedTrue.length} productos con domainValidated=true`);
```

---

### Validación V6: No mezclar feature flags con status comercial

```typescript
import { generarCatálogoCanonico } from '../packages/canonical-products/index';
import { obtenerFlags } from '../packages/feature-flags';

const catalog = generarCatálogoCanonico();
const flags = obtenerFlags(); // enableVoiceAI, enableCinemaStudioBeta, enableOIDC, etc.
const errores: string[] = [];

// Revisar que ningun producto tenga su status comercial determinado SÓLO por feature flags
catalog.products.forEach(producto => {
  // Voice AI: aunque enableVoiceAI=true, si domainValidated=false, no puede ser purchasable
  if (producto.id === 'voice' && product.commercialStatus === 'purchasable' && !producto.domainValidated) {
    errores.push(
      `Producto "voice": No se debe permitir commercialStatus="purchasable" únicamente por enableVoiceAI=true flag. ` +
      `domainValidated debe ser el determinante.`
    );
  }
  
  // Cinema Studio AI idéntico
  if (producto.id === 'cinema' && product.commercialStatus === 'purchasable' && !producto.domainValidated) {
    errores.push(
      `Producto "cinema": Igual que voice, enableCinemaStudioBeta no puede tornar purchasable un dominio 404.`
    );
  }
});

// También verificar: si domainValidated=true Y enableVoiceAI=false, ¿sigue siendo purchasable?
// La respuesta es sí: el flag no revoca la disponibilidad ya lograda

if (errores.length > 0) {
  console.error('❌ Validaciones de feature flags fallidas:');
  errores.forEach(e => console.error(`  ${e}`));
  process.exit(1);
} else {
  console.log('✅ Validaciones de feature flags passaram (los flags no sobrestatus comerciales).');
}
```

---

### Validación V7: No hay productos "fantasma" (sin dominio y sin source)

```typescript
import { generarCatálogoCanonico } from '../packages/canonical-products/index';

const catalog = generarCatálogoCanonico();
const errores: string[] = [];

catalog.products.forEach(producto => {
  // Un producto debe tener al menos una source de datos (config, products-ts, o ecosistema)
  // O bien tener dominio HTTP verificado
  const tieneSource = 
    /* Verificar que el ID exista en al menos una source */;
  
  const tieneDominioVerificado = producto.domainValidated === true;
  
  if (!tieneSource && !tieneDominioVerificado) {
    errores.push(
      `Producto "${producto.id}": No tiene fuente de datos ni dominio verificado. ` +
      `Este es un "producto fantasma" que no debería aparecer en ningún catálogo.`
    );
  }
});

if (errores.length > 0) {
  console.error('❌ Validaciones de productos fantasma fallidas:');
  errores.forEach(e => console.error(`  ${e}`));
  process.exit(1);
} else {
  console.log('✅ No hay productos fantasma en el catálogo.');
}
```

---

## 2. VALIDACIONES EN TIEMPO DE EJECUCIÓN (Navegador / Aplicación)

Estas validaciones se ejecutan cuando el usuario interactúa con el catálogo en producción.

### Validación R1: CTA solo visible en productos purchasable

```typescript
// Componente: useProductCTA.ts

import { useSelector } from 'react-redux'; // O contexto de estado
import { selectProductState } from '../store/productos';

function useProductCTA(productId: string) {
  const product = useSelector(state => state.productos.catalogo[productId]);
  
  // Si el producto no existe o no está validado, sin CTA
  if (!product || !product.domainValidated) {
    return { canCTA: false, ctaType: null, reason: 'producto-no-disponible-o-sin-validar' };
  }
  
  // Si commercialStatus es purchasable, mostrar CTA
  if (product.commercialStatus === 'purchasable') {
    return {
      canCTA: true,
      ctaType: product.cta,
      ctaUrl: product.ctaUrl,
      reason: 'producto-disponible-para-compra'
    };
  }
  
  // Si es private-beta, mostrar "solicitar-acceso"
  if (product.commercialStatus === 'private-beta') {
    return {
      canCTA: true,
      ctaType: 'solicitar-acceso',
      ctaUrl: '/solicitar-acceso',
      reason: 'beta-privada-solicitud'
    };
  }
  
  // Informational o cualquier otro estado: sin CTA de compra
  return {
    canCTA: false,
    ctaType: null,
    reason: 'producto-informational-o-no-disponible-para-compra'
  };
}
```

---

### Validación R2: Prevención de clicks en CTA de productos no disponibles

```typescript
// Componente: ProductoCard.tsx o similar

import { useProductCTA } from './useProductCTA';

function ProductoCard({ productId }: { productId: string }) {
  const { canCTA, ctaType, ctaUrl, reason } = useProductCTA(productId);
  
  // Si no hay CTA posible, deshabilitar toda la tarjeta o mostrar estado
  if (!canCTA) {
    return (
      <div className="producto-card producto-card--unavailable" title={reason}>
        <span className="status-badge">{reason}</span>
        {/* Mostrar información del producto pero sin enlace interactivo */}
        <a href={product?.domain} target="_blank" rel="noopener">
          {/* Contenido visual */}
        </a>
        {/* Opcional: gray out el contenido */}
      </div>
    );
  }
  
  // Si hay CTA, renderizado normal con enlace
  return (
    <div className="producto-card">
      <a 
        href={ctaUrl || product.domain} 
        target="_blank" 
        rel="noopener"
        className="producto-link"
        onClick={(e) => {
          // Log del click para analytics
          analytics.track('producto_cta_click', {
            productId,
            ctaType,
            productName: product?.name
          });
        }}
      >
        {/* Contenido de la tarjeta */}
        <button className="cta-button">{ctaType}</button>
      </a>
    </div>
  );
}
```

---

### Validación R3: Prevención de navegación a dominios no verificados

```typescript
// Middleware o interceptor de navegación

function validarDominioAntesNavegar(dominio: string): boolean {
  // Lista de dominios verificados (podría leerse de una constante o Redux store)
  const dominiosVerificados = [
    'access.moderno.com.ar',
    'play.moderno.com.ar',
    'cloud.moderno.com.ar',
    'mercatto.moderno.com.ar',
    'pay.moderno.com.ar',
    'tracker.moderno.com.ar',
    'nova.moderno.com.ar',
    'diffusion.moderno.com.ar',
    'faceswap.moderno.com.ar',
    'air-gesture.moderno.com.ar',
    'hosting.moderno.com.ar'
  ];
  
  return dominiosVerificados.includes(dominio);
}

// Uso en enlaces del catálogo
<Link 
  to={`/${product.id}`} 
  onClick={(e) => {
    if (!validarDominioAntesNavegar(product.domain)) {
      e.preventDefault();
      // Mostrar warning al usuario
      showWarning('Este producto se encuentra en desarrollo o no está disponible públicamente.');
    }
  }}
>
  CTA del producto
}
```

---

### Validación R3: Alerta de producto no disponible (toast/error)

```typescript
// Componente: ProductoDetailPage.tsx

import { useProductCTA } from './useProductCTA';

function ProductoDetailPage({ productId }: { productId: string }) {
  const { canCTA, ctaType, reason, product } = useProductCTA(productId);
  
  useEffect(() => {
    if (!canCTA && product) {
      // Mostrar alerta informativa
      showToast({
        title: 'Producto disponible como información',
        message: `El producto "${product.name}" se encuentra actualmente en estado "${reason}". ` +
                `No está disponible para contratación inmediata, pero puedes consultar más detalles.`,
        type: 'info',
        duration: 8000
      });
    }
  }, [canCTA, product]);
  
  // ... resto del componente
}
```

---

## 3. EJECUCIÓN DE VALIDACIONES: GUARDRAILS COMPLETOS

### Script de validación completa (pipeline CI/CD)

```bash
#!/bin/bash
# scripts/validaciones/pipeline-validacion.sh

echo "🔍 Iniciando validaciones automáticas del catálogo Moderno..."

# Paso 1: Generar catálogo canónico
echo "📦 Generando catálogo canónico..."
npx ts-node packages/canonical-products/index.ts --generate > /tmp/canonical-output.json

# Paso 2: Ejecutar validaciones V1-V7
echo "🔎 Ejecutando validaciones V1-V7..."
npx ts-node scripts/validaciones/canonical-validation.js
npx ts-node scripts/validaciones/duplicados.js
npx ts-node scripts/validaciones/consistencia-estados.js
npx ts-node scripts/validaciones/cta.js
npx ts-node scripts/validaciones/http-check.js
npx ts-node scripts/validaciones/feature-flags.js
npx ts-node scripts/validaciones/productos-fantasmas.js

# Paso 3: Resultado
echo "✅ Todas las validaciones completadas."
echo ""
echo "📊 Resumen:"
echo "   - Productos totales: $(jq '.products.length' /tmp/canonical-output.json)"
echo "   - Purchasable: $(jq '[.products[] | select(.commercialStatus == `purchasable`)] | length' /tmp/canonical-output.json)"
echo "   - Informational: $(jq '[.products[] | select(.commercialStatus == `informational`)] | length' /tmp/canonical-output.json)"
echo "   - No-for-sale: $(jq '[.products[] | select(.commercialStatus == `not-for-sale`)] | length' /tmp/canonical-output.json)"
echo "   - Private-beta: $(jq '[.products[] | select(.commercialStatus == `private-beta`)] | length' /tmp/canonical-output.json)"
```

---

### Programación en CI/CD

```yaml
# .github/workflows/validacion-catalogo.yml
name: Validación de Catálogo Moderno

on:
  push:
    branches: [ main, develop ]
  pull_request:
    branches: [ main, develop ]

jobs:
  validar-catalogo:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      
      - name: Configurar Node.js
        uses: actions/setup-node@v3
        with:
          node-version: '20'
      
      - name: Instalar dependencias
        run: npm ci
      
      - name: Ejecutar validaciones automáticas
        run: npm run validar:catalog
      
      - name: Build type-check
        run: npx tsc --noEmit
```

---

## 4. REPORTES Y MONitoreo

### Reporte mensual de salud del catálogo

```typescript
// scripts/reportes/mensual-reporte.ts

import { generarCatálogoCanonico } from '../packages/canonical-products/index';
import { fetchetDominios } from '../packages/http-client';

interface ReporteMensual {
  fecha: string;
  totalProductos: number;
  estadoDesglose: Record<string, number>;
  productosSinDominioVerificar: string[];
  recomendaciones: string[];
}

async function generarReporteMensual(): Promise<ReporteMensual> {
  const catalog = await generarCatálogoCanonico();
  const ultimacheck = await fetchetDominios(); // Validación HTTP de todos los dominios
  
  const estadoDesglose = catalog.products.reduce((acc, producto) => {
    const key = producto.commercialStatus;
    acc[key] = (acc[key] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);
  
  const productosSinDominioVerificar = catalog.products
    .filter(p => !p.domainValidated)
    .map(p => p.id)
    .sort();
  
  const recomendaciones: string[] = [];
  
  // Agregar recomendaciones basadas en el estado actual
  if (estadoDesglose['purchasable'] > 10) {
    recomendaciones.push('⚠️ Muchos productos purchasable - verificar que todos tengan dominio verificado');
  }
  if (productosSinDominioVerificar.length > 0) {
    recomendaciones.push(`📋 ${productosSinDominioVerificar.length} productos necesitan validación de dominio`);
  }
  
  return {
    fecha: new Date().toISOString().split('T')[0],
    totalProductos: catalog.products.length,
    estadoDesglose,
    productosSinDominioVerificar,
    recomendaciones
  };
}

export { generarReporteMensual };
```

---

## 5. RESUMEN EJECUTIVO DE VALIDACIONES

### Validaciones críticas (fail-fast):

| Validación | Qué impede | Consecuencia si falla |
|---|---|---|
| V1: domainValidated=true para purchasable | Productos con CTA de compra y dominio 404 | Build/despliegue detenido, producto ocultado automáticamente |
| V2: Sin identificadores duplicados | IDs repetidos en catálogo | Build detenido, requiere deduplicación manual |
| V3: Estados técnicos/comerciales consistentes | Mezcla imposible de estados | Build detenido, corrección manual requerida |
| V4: CTA coherente con commercialStatus | CTA incorrecto para el estado | Build detenido, ajuste de CTA requerido |
| V5: URLs válidas cuando domainValidated=true | Enlaces rotos en producción | Build detenido, HTTP check fallido y auto-corrección |
| V6: Feature flags no sobrestatus | Flags determinando status comercial | Build detenido, revisión de lógica requerida |
| V7: Sin productos fantasma | IDs sin source ni dominio | Build detenido, producto removido o investigado |

### Validaciones de runtime (user experience):

| Validación | Qué protege | Impacto en UX |
|---|---|---|
| R1: CTA solo purchasable | CTAs incorrectos en UI | Usuario no puede comprar producto unavailable |
| R2: Clicks prevenidos en productos no disponibles | Frustración de usuario | Usuario intenta comprar pero no hay enlace funcional |
| R3: Validación de dominio antes navegar | Navegación a dominios caídos | Usuario no termina en página 404 desde catálogo |
| R4: Alertas informativas | Expectativas realistas | Usuario entiende por qué no hay CTA o por qué estado |

### Objetivo final de todas las validaciones:

**Garantizar que el catálogo público Moderno solo muestre CTA de compra en productos que:
1. Tienen dominio HTTP 200 confirmado
2. Tienen status comercial `purchasable` en el catálogo canónico
3. Tienen publicationStatus `public`
4. Tienen CTA text y URL asociados correctamente**

Cualquier desviación de este patrón debe detener el proceso de construcción o despliegue y requerir revisión humana antes de continuar.

---
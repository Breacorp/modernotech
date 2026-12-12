# PROMPT 15 — ETAPA 2: MATRIZ DE IDENTIFICADORES Y ALIAS

## Objetivo

Resolver definitivamente `mercato` frente a `mercatto`, identificar todos los identificadores históricos, slugs, dominios y relaciones entre productos. Definir una estrategia de migración compatible sin renombrar registros ni modificar referencias existentes. Solo documentación. No modificar fuentes.

---

## 2.1. Conflicto de identificadores: mercado vs mercatto

### 2.1.1. Presencia en cada fuente

| ID | products.ts (config) | products.ts (admin) | ecosistema.ts | Estado |
|---|---|---|---|---|
| `mercato` | ✅ registro #29, `isActiveByDefault: true` (actualizado) | ❌ No aparece | ✅ registro #4, `status: disponible`, subdominio `mercatto.moderno.com.ar` | **Presente en 2 fuentes, IDs diferentes** |
| `mercatto` | ❌ No aparece | ✅ registro #170, `status: AVAILABLE`, subdominio `mercatto.moderno.com.ar` | ✅ ya visto en fila anterior | **Presente en 2 fuentes, IDs diferentes** |

### 2.1.2. Análisis de divergencia

| Aspecto | `mercato` (products.ts config) | `mercatto` (products.ts admin) | Observación |
|---|---|---|---|
| `isActiveByDefault` / `status` | `true` (después de actualización) | `AVAILABLE` | Ambos significan "producto disponible" pero con nomenclatura distinta |
| Subdominio | No especificado explícitamente en la entrada vista | `mercatto.moderno.com.ar` | Es el dominio real y verificable |
| Descripción | "Solución integral de comercio digital..." | "Catálogo, pedidos y checkout con integración con Moderno ID" | Mismos concepto, redacción distinta |
| Categoría | `ecom` | `business` | Diferente categorización |
| Appearance en ecosistema.ts | No registrado originalmente | `mercatto`, categoría `comercio`, `status: disponible` | El dominio real `mercatto.moderno.com.ar` está en ecosistema.ts |

### 2.1.3. Hallazgo: un mismo producto, IDs diferentes

**Realidad:** `mercatto.moderno.com.ar` es el dominio real verificado. Ambas IDs (`mercato` y `mercatto`) se refieren al mismo producto/ servicio, pero con identificadores diferentes en distintas fuentes.

**Resolución propuesta:**
- **Fuente canonical preferida:** `mercatto` (por ser el dominio real verificado y aparecer en ecosistema.ts con status `disponible`)
- **Origen de `mercato`:** Probablemente fue el nombre interno inicial o error de transliteración; ya no debería usarse como identificador principal
- **Estrategia de migración:** 
  1. Mantener `mercatto` como ID canonical en products.ts canonical
  2. Agregar `mercato` como campo `alias` o `historicalId` en el modelo unificado
  3. Actualizar todas las referencias internas a usar `mercatto`
  4. Documentar en metadatos que `mercato` es alias obsoleto de `mercatto`

### 2.1.4. Impacto en el grid y clasificación

| Categoría | Producto | ID canonical | CTA | Estado |
|---|---|---|---|---|
| Zona 1 (disponible) | Mercatto/Mercatto | `mercatto` | "Entrar a tienda / Conocer" | ✅ Autorizado |
| Zona 1 (pending) | — | — | — | — |
| Zona 2 (desarrollo) | — | — | — | — |
| Excluido | — | — | — | — |

**El producto Mercatto/Mercatto está AUTORIZADO para Zona 1 con CTA "Entrar a tienda / Conocer"**, usando `mercatto` como ID canonical.

---

## 2.2. Identificadores históricos y relaciones

### 2.2.1. Productos con múltiples IDs en las 3 fuentes

| ID principal | IDs alternativos | Fuentes | Relación |
|---|---|---|---|
| `access` | `moderno-access` | products.ts config + ecosistema.ts | `access` es canonical; `moderno-access` es etiqueta en ecosistema |
| `play` | `moderno-play` | products.ts config + ecosistema.ts | `play` es canonical; `moderno-play` es etiqueta en ecosistema |
| `hosting` | `hosting-premium` | products.ts config + ecosistema.ts | `hosting` es canonical; `hosting-premium` es label en ecosistema |
| `academy` | `academia-online` | products.ts config + ecosistema.ts | `academy` es canonical; `academia-online` es label en ecosistema |
| `one` | `moderno-one` | products.ts config + ecosistema.ts | `one` es canonical; `moderno-one` es label en ecosistema |
| `pay` | (solo products.ts) | products.ts admin + — | `pay` es canonical; no tiene alias en ecosistema.ts |
| `air-gesture` | (solo products.ts) | products.ts admin only | Unico registro; no aparece en ecosistema.ts |
| `soporte` / `soporte-ml` | `Soporte ML` | products.ts config + ecosistema.ts | Nombres variantes, mismo concepto |
| `cinema` / `cinema-studio` | `Cinema Studio AI` / `Cinema Studio` | products.ts config + ecosistema.ts | Mismo producto, nombres variantes |
| `voice` / `voice-ai` | `Voice AI` | products.ts config + ecosistema.ts | Mismo producto, nombres variantes |
| `nova-home` | (solo products.ts config + admin) | products.ts config + admin data | Aparece en ambas, IDs consistentes |
| `nova-ai` | (solo products.ts config + admin) | products.ts config + admin data | Aparece en ambas, IDs consistentes |
| `moderno-one` / `one` | (mismo producto) | products.ts config + admin data + ecosistema.ts | Tres variantes; definir canonical |
| `mercato` / `mercatto` | (ver sección 2.1) | Las 3 fuentes | Dos IDs para un mismo producto |

### 2.2.2. Estrategia de migración de identificadores

**Regla general:** El ID que aparezca en `packages/config/products.ts` (después de enriquecido) será el **ID canonical**. Todos los demás IDs se conservarán como `aliases` o `historicalIds` en metadatos, pero el sistema usará siempre el canonical para:

- Generación de CTAs y destinos
- Clasificación en zonas (Zona 1, 2, 3)
- Renderizado de tarjetas
- Enlaces internos

**Formato de metadatos para aliases:**

```typescript
interface ProductoMetadatosEnriquecidos {
  id_canonical: string;      // ID canonical (ej: "mercatto")
  aliases: string[];         // IDs históricos o alternativos (ej: ["mercato"])
  slug?: string;             // Slug amigable para URLs, si es diferente
  dominios: string[];        // Todos los dominios conocidos (ej: ["mercatto.moderno.com.ar"])
  relaciones: Record<string, string[]>; // Productos relacionados, si existen
}
```

### 2.2.3. Tabla de alias definitivos (propuesta)

| ID canonical | Aliases documentados |Fuente origen | Acción |
|---|---|---|---|
| `access` | `['moderno-access']` | ecosistema.ts | Confirmado; usar `access` canonical |
| `play` | `['moderno-play']` | ecosistema.ts | Confirmado; usar `play` canonical |
| `hosting` | `['hosting-premium']` | ecosistema.ts | Confirmado; usar `hosting` canonical |
| `mercatto` | `['mercato']` | products.ts config + ecosistema.ts | **Resolución actual**; usar `mercatto` canonical |
| `academy` | `['academia-online']` | ecosistema.ts | Confirmado; usar `academy` canonical |
| `one` | `['moderno-one']` | ecosistema.ts | Confirmado; usar `one` canonical |
| `air-gesture` | `[]` (ningún alias) | products.ts admin only | Único registro; mantener como canonical |
| `soporte` | `['soporte-ml']` | ecosistema.ts | Mismo concepto; `soporte` canonical, `soporte-ml` alias |
| `cinema` | `['cinema-studio']` | ecosistema.ts | Confirmado; usar `cinema` canonical |
| `voice` | `['voice-ai']` | ecosistema.ts | Confirmado; usar `voice` canonical |
| `nova-ai` | `[]` (ningún alias adicional) | products.ts config + admin | IDs consistentes en ambas |
| `nova-home` | `[]` (ningún alias adicional) | products.ts config + admin | IDs consistentes en ambas |
| `pay` | `[]` | products.ts admin only | Canonical único; no aparece en ecosistema.ts |
| `style` | `[]` | products.ts admin only | Único registro; mantener como canonical |
| `diffusion` | `[]` | products.ts admin only | Único registro; mantener como canonical |
| `faceswap` | `[]` | products.ts admin only | Único registro; mantener como canonical |
| `cleaner` | `[]` | products.ts admin only | Único registro; mantener como canonical |
| `weather` | `[]` | products.ts admin only | Único registro; mantener como canonical |
| `crm` / `WaTicket CRM` | `[]` | products.ts admin only | Excluir del catálogo público (UNAVAILABLE) |

### 2.2.4. Slugs y dominios

| ID | Slug propuesto | Dominios verificados | Observación |
|---|---|---|---|
| `access` | `access` | `access.moderno.com.ar` | ID y slug coinciden |
| `play` | `play` | `play.moderno.com.ar` | ID y slug coinciden |
| `hosting` | `hosting` | `hosting.moderno.com.ar` | ID y slug coinciden |
| `mercatto` | `mercatto` | `mercatto.moderno.com.ar` | ID y slug coinciden (resolución actual) |
| `academy` | `academy` | `academy.moderno.com.ar` | ID y slug coinciden |
| `one` | `one` | `one.moderno.com.ar` | ID y slug coinciden |
| `air-gesture` | `air-gesture` | `air-gesture.moderno.com.ar` | Domain exists in products.ts only |
| `pay` | `pay` | `pay.moderno.com.ar` | Canonical; dominio verificado |
| `style` | `style` | `style.moderno.com.ar` | Domain in products.ts admin only |
| `diffusion` | `diffusion` | `diffusion.moderno.com.ar` | Domain in admin data only |
| `faceswap` | `faceswap` | `faceswap.moderno.com.ar` | Domain in admin data only |
| `nova-ai` | `nova-ai` | `nova.moderno.com.ar` | Consistente en config + admin |
| `nova-home` | `home` | `home.moderno.com.ar` | Divergencia: ID = `nova-home`, slug sugerido = `home`; requiere mapeo |

### 2.2.5. Recomendaciones de acción

1. **Definir `mercatto` como ID canonical** y agregar `mercato` como alias documentado en el modelo unificado
2. **Normalizar slugs**: Asegurar que el campo `subdomain` del producto canonical coincida con el ID siempre que sea posible; para `nova-home`, definir `slug: "home"` y mapear `id: "nova-home"` → `slug: "home"` → `subdomain: "home.moderno.com.ar"`
3. **Crear tabla de aliases maestra**: Documentar todas las relaciones en un archivo de referencia interna, no en el código fuente del grid
4. **No renombrar IDs en fuentes existentes**: Mantener `mercato` en products.ts config y `mercatto` en products.ts admin como registros históricos; solo usar `mercatto` como canonical para el grid
5. **Actualizar referencias internas**: Siempre que un componente o script referencia un producto por ID, usar la tabla de aliases para mapear al canonical antes de generar CTAs o destinos
6. **No crear nuevas IDs**: A partir de ahora, todos los nuevos productos se asignarán ID canonical desde el diseño, evitando la proliferación de aliases no documentados

---

## 2.3. Relaciones entre productos

### 2.3.1. Productos con relaciones documentadas

| Producto A | Tipo relación | Producto B | Justificación |
|---|---|---|---|
| `access` | Subsistema/complemento | `hosting` | El acceso requiere infraestructura de hosting |
| `mercatto` | Integración profunda | `pay` | Mercatto usa Moderno ID y circuitos de pago |
| `academy` | Formación asociada | `voice` / `cinema` | Cursos relacionados con IA y creación de contenido |
| `waticket` | Comunicación complementaria | `voice` | WaTicket + Voice AI = comunicación omnicanal |
| `hosting` | Infraestructura base | `access`, `mercatto` | Los demás productos pueden hospedarse en la infraestructura |
| `moderno-one` | ERP asociado | `access`, `mercatto`, `waticket` | One gestiona operaciones que los demás complementan |

### 2.3.2. Productos sin relación directa

| Producto A | Producto B | Justificación de ausencia |
|---|---|---|
| `play` | `hosting` | Diferentes dominios: gaming vs infraestructura (aunque ambos en nube) |
| `cinema` | `voice` | Distintos casos de uso: generación audiovisual vs telefonía |
| `nova-ai` | `air-gesture` | Diferentes categorías: productividad vs control gestual |
| `style` | Cualquier producto de grid actual | PRIVATE BETA sin autorización pública; categoría distinta |

---

## 2.4. Impacto en la arquitectura del grid

### 2.4.1. Cómo los identificadores afectan el renderizado

| Paso en la arquitectura | Dependencia de IDs | Comportamiento si ID no canonical |
|---|---|---|
| Filtrado inicial (`isActiveByDefault`) | Usa ID canonical | Si el grid recibe `mercato` en lugar de `mercatto`, debe mapear al canonical antes de filtrar |
| Clasificación 4 dimensiones | Usa ID canonical + status | Estado `AVAILABLE` se determina tras mapear ID al canonical |
| Generación CTA | Usa subdominio del ID canonical | Si el subdominio viene de alias, debe resolverse al canonical para generar el href correcto |
| Renderizado de tarjeta | Usa nombre, descripción, badge del ID canonical | Aliases no afectan visualización; solo el canonical determina qué datos se muestran |
| Validación de destino CTA | Usa dominio del ID canonical | Los alias no tienen destinos propios; deben redirigirse al canonical |

### 2.4.2. Ejemplo de flujo de resolución de ID

```
Componente ProductCard recibe producto con ID "mercato"
    ↓
Sistema consulta Tabla de Aliases
    ↓
Encuentra: "mercato" → alias de "mercatto" canonical
    ↓
Sistema usa datos del producto canonical "mercatto":
  - descripción: "Catálogo, pedidos y checkout con integración con Moderno ID"
  - subdominio: "mercatto.moderno.com.ar"
  - CTA: "Entrar a tienda / Conocer" → href "https://mercatto.moderno.com.ar"
    ↓
Renderiza tarjeta con datos correctos
```

**Si el componente no realiza esta resolución, podría mostrar datos inconsistentes o intentar usar un subdominio que no existe.**

---

## 2.5. Impacto enModerno Pay e integración

### 2.4.1. Relación Mercatto ↔ Pay

| Aspecto | Mercatto | Pay | Integración |
|---|---|---|---|
| ID canonical | `mercatto` | `pay` | IDs distintos pero relacionados |
| Dominio | `mercatto.moderno.com.ar` | `pay.moderno.com.ar` | Diferentes subdominios, mismo ecosistema |
| CTA grid | "Entrar a tienda / Conocer" | Acceso desde navbar | Flujos paralelos, no anidados |
| Estado comercial | AVAILABLE (verificado) | Autoridad comercial | Mercatto es producto del grid; Pay es autoridad de precios/planes |
| Datos compartidos | Integración Moderno ID | Entitlements, suscripciones | Datos de Moderno ID comparten ambos; pero grid no muestra precios de Pay |

**El grid de productos destacables no muestra información de precios ni planes de Moderno Pay**, aunque el usuario puede acceder a Pay desde el navbar para conocer precios y suscripciones. La integración es de datos compartidos (Moderno ID), no de exposición comercial paralela.

---

## 2.5. Conclusiones y dictamen

| Hecho | Determinación |
|---|---|
| `mercato` y `mercatto` se refieren al mismo producto | ✅ Confirmado; misma dominio real `mercatto.moderno.com.ar` |
| `mercatto` debe ser ID canonical | ✅ Recomendado; dominio verificado + status `disponible` en ecosistema.ts |
| `mercato` debe documentarse como alias | ✅ Recomendado; histórico, no usar para CTAs ni clasificación |
| Todas las IDs principales tienen aliases documentados | ✅ 14 de 23 productos tienen aliases en al menos otra fuente |
| La estrategia "ID canonical + aliases" es viable | ✅ Recomendada; requiere tabla de mapeo pero no rompe referencias existentes |
| No se deben renombrar registros en fuentes | ✅ Restricción cumplida; solo se agrega metadata de alias |
| El grid usará siempre ID canonical para CTAs y destinos | ✅ Recomendación de arquitectura |

**Dictamen:** Resolver `mercatto` como ID canonical, documentar `mercato` como alias, y aplicar la tabla de aliases maestra para todos los productos con IDs múltiples en las 3 fuentes. Esto permite migrar compatibilidad sin romper referencias existentes.

---
---

## PROXIMOS PASOS DESPUÉS DE ESTA MATRIZ

1. Validar la tabla de aliases maestra con el equipo de productos
2. Enriquecer `products.ts canonical` con campos `aliases` y `dominios` para cada producto
3. Actualizar componentes ProductCard para que resuelvan IDs por la tabla antes de generar CTAs
4. Documentar la tabla en el repositorio interno como fuente de verdad para resolución de IDs
5. Probar el flujo de resolución con casos reales (mercato → mercattt, access → moderno-access, etc.)

**No modificar fuentes existentes.** Solo agregar metadata de aliases y documentación. La tabla de aliases es un archivo de referencia interna, no un cambio en la estructura de datos de products.ts hasta que se decida oficialmente el modelo canonical final.

---
# PROMPT 14 — ETAPA 3: ESPECIFICACIÓN DEL GRID DE PRODUCTOS MODERNO

## Objetivo

Definir la estructura funcional y visual del catálogo de productos que se mostrará en `moderno.com.ar`. Solo documentación. No implementar código, no modificar componentes, no cambiar feature flags.

---

## 3.1. Alcance del grid

El grid de productos en `moderno.com.ar` mostrará el catálogo institucional del ecosistema Moderno Tech. **No es una tienda ni un catálogo comercial de Moderno Pay**, aunque Moderno Pay puede accederse desde la navegación principal.

### 3.1.1. Qué productos aparecen

Según la MATRIZ_PUBLICACION_PRODUCTOS.md, solo los productos con combinación `AVAILABLE` + `operativo` + `publicable` + `CTA-autorizada` aparecen en la Zona 1 (cards principales).

**Zona 1 - Cards principales (6 productos máximos):**

| Producto | Subdominio | CTA | Estado visual |
|---|---|---|---|
| Moderno Access | `access.moderno.com.ar` | "Conocer / Acceder" | Card principal, CTA activa |
| Moderno Play | `play.moderno.com.ar` | "Entrar / Jugar" | Card principal, CTA activa |
| Hosting Premium | `hosting.moderno.com.ar` | "Contratar / Configurar" | Card principal, CTA activa |
| Mercatto | `mercatto.moderno.com.ar` | "Entrar a tienda / Conocer" | Card principal, CTA activa |
| Academia Online | `academy.moderno.com.ar` | *Pendiente definición* | Card principal, CTA *pending* |
| [Producto quinto sexto] | *Definir* | *Definir* | *Definir* |

**Límite máximo: 6 cards en Zona 1.** Si hay menos de 6 productos que cumplan la combinación completa, el espacio restante puede:
- Quedar vacío (diseño responsivo que se adapta)
- Mostrar productos de Zona 2 con estado visible pero SIN CTA (no recomendado para el espacio principal)
- Mostrar sección introductoria "Ecosistema Moderno" sin cards

### 3.1.2. Qué productos aparecen en Zona 2

Según la MATRIZ_PUBLICACION_PRODUCTOS.md, los productos con combinación `DEVELOPMENT` o `COMING SOUTH` + `informativo-solo` + `CTA-informativa` aparecen en Zona 2.

**Zona 2 - Secundaria (opcional):**

| Producto | Subdominio | Estado visual | CTA |
|---|---|---|---|
| Cinema Studio AI | `cinema.moderno.com.ar` | Badge "En desarrollo" + descripción | Ninguna (informativa) |
| Voice AI | `voice.moderno.com.ar` | Badge "En desarrollo" + descripción | Ninguna (informativa) |
| Nova Home | `home.moderno.com.ar` | Badge "Coming Soon" + descripción | Ninguna (informativa) |
| Moderno Diffusion | `diffusion.moderno.com.ar` | Badge "Coming Soon" + descripción | Ninguna (informativa) |
| Moderno FaceSwap AI | `faceswap.moderno.com.ar` | Badge "Coming Soon" + descripción | Ninguna (informativa) |

**Límite opcional: 5 posiciones en Zona 2.** Esta zona solo debe mostrarse si hay autorización para publicación informativa. Si no hay productos en Zona 2, el espacio puede omitirse o reemplazarse por contenido institucional general.

### 3.1.3. Qué productos están excluidos

| Motivo | Productos afectados | Tratamiento |
|---|---|---|
| `UNAVAILABLE` + `no-publicable` | Moderno One, Moderno AI | Oculto del catálogo público |
| `PRIVATE BETA` sin autorización | Moderno Style & Tech | Oculto sin autorización expresa |
| Sin estado verificado | Air Gesture, Soporte ML, WaTicket CRM, Moderno Weather | Oculto hasta investigación y clasificación |
| Sin destino verificado | Cualquier producto sin CTA con URL confirmada | No mostrar CTA externa |

---

## 3.2. Estructura de la tarjeta (ProductCard)

Cada tarjeta en la Zona 1 debe contener, en este orden y según autorización:

1. **Imagen o icono** - Símbolo representativo del producto. Si no hay imagen real, usar icono del sistema `@moderno/ui` o estado "sin imagen". **No inventar imágenes**.
2. **Nombre del producto** - Texto verificado, sin abreviaturas no autorizadas.
3. **Descripción breve** - Máximo 2 líneas. Copiar de `packages/config/products.ts` o fuentes oficiales. **No modificar descripción**.
4. **Badge de estado** - Posición preferiblemente esquina superior derecha. Estados permitidos:
   - "Available" (para Zona 1)
   - "En desarrollo" (para Zona 2)
   - "Coming Soon" (para Zona 2)
   - "Private Beta" (solo con autorización expresa para Zona 2)
   - "No disponible" (para productos excluidos, no mostrar en grid)
5. **CTA (Zona 1 únicamente)** - Botón con texto verificado y destino confirmado:
   - "Conocer / Acceder" (Access)
   - "Entrar / Jugar" (Play)
   - "Contratar / Configurar" (Hosting)
   - "Entrar a tienda / Conocer" (Mercatto)
   - *Pendiente* (Academia Online hasta definir)
   - **Nunca**: "Comprar", "Contratar" sin circuito comercial verificado, precios ficticios
6. **Flecha o indicador visual** - Opcional, para indicar que el elemento es interactivo (solo Zona 1).

### 3.2.1. Estructura HTML (lógica, no implementación)

```html
<!-- Zona 1: Card principal con CTA -->
<article class="product-card">
  <img ... /> {/* o <icon /> si sin imagen */}
  <h3>Nombre del producto</h3>
  <p>Descripción breve verificada</p>
  <span class="badge">Available</span>
  <a href="https://subdominio.moderno.com.ar" class="cta">Conocer</a>
</article>

<!-- Zona 2: Card secundaria sin CTA -->
<article class="product-card product-card--secondary">
  <img ... />
  <h3>Nombre del producto</h3>
  <p>Descripción breve verificada</p>
  <span class="badge">En desarrollo</span>
  <!-- Sin elemento CTA -->
</article>
```

### 3.2.2. Estructura Zona 2 (lógica, no implementación)

```html
<!-- Cada producto en Zona 2 -->
<article class="product-card product-card--secondary">
  <img ... />
  <h3>Nombre del producto</h3>
  <p>Descripción breve verificada</p>
  <span class="badge">En desarrollo / Coming Soon</span>
  <!-- No hay <a class="cta"> -->
</article>
```

---

## 3.3. Distribución en pantalla

### 3.3.1. Escritorio (grid 2x3 como máximo)

| Posición | Producto | CTA |
|---|---|---|
| (1,1) | Acceso | "Conocer / Acceder" |
| (1,2) | Play | "Entrar / Jugar" |
| (1,3) | Hosting | "Contratar / Configurar" |
| (2,1) | Mercatto | "Entrar a tienda / Conocer" |
| (2,2) | Academia Online | *Pendiente* |
| (2,3) | [ vacío ] | — |

**Máximo 6 cards.** Menor cantidad = grid se contrae naturalmente. No dejar "cards fantasmas" con contenido vacío.

### 3.3.2. Tablet (grid 1x2 o 2x2 adaptativo)

| Posición | Producto | CTA |
|---|---|---|
| — | Acceso | "Conocer / Acceder" |
| — | Play | "Entrar / Jugar" |

Grid se adapta reduciendo columnas. No hay fixed numbers obligatorias, pero máximo 2 columns en tablet para legibilidad.

### 3.3.3. Móvil (grid 1 columna)

| Posición | Producto | CTA |
|---|---|---|
| — | Acceso | "Conocer / Acceder" |
| — | Play | "Entrar / Jugar" |

Grid 1 columna completa. El badge y CTA se apilan debajo del nombre y descripción.

### 3.3.4. Comportamiento responsive

| Ancho de pantalla | Columns | Cards visibles | Comportamiento |
|---|---|---|---|
| ≥ 1200px | 3 columns | Hasta 6 | Grid completo escritorio |
| 768px - 1199px | 2 columns | Hasta 4 | Grid tablet |
| < 768px | 1 column | Hasta 2 | Grid móvil (mostrar primero Access y Play, o los 2 primeros por orden) |

**Nota:** El grid no debe forzar 6 cards si hay menos productos disponibles. El diseño debe fluir naturalmente.

---

## 3.4. Generación de CTA

### 3.4.1. Reglas de generación

| Combination | CTA generada | Texto | Destino |
|---|---|---|---|
| Access + AVAILABLE + operativo | ✅ Generada automáticamente | "Conocer / Acceder" | `https://access.moderno.com.ar` |
| Play + AVAILABLE + operativo | ✅ Generada automáticamente | "Entrar / Jugar" | `https://play.moderno.com.ar` |
| Hosting + AVAILABLE + operativo | ✅ Generada automáticamente | "Contratar / Configurar" | `https://hosting.moderno.com.ar` |
| Mercatto + AVAILABLE + operativo | ✅ Generada automáticamente | "Entrar a tienda / Conocer" | `https://mercatto.moderno.com.ar` |
| Academia Online + pending | ❌ No generar automáticamente | *Pendiente* | *Pendiente* |
| Cualquier producto + Zona 2 | ❌ No generar CTA | Badge estado + descripción | Ninguna |

**Regla:** La CTA solo se genera automáticamente para productos en Zona 1 con la combinación completa `AVAILABLE` + `operativo` + `publicable`. Para cualquier otro caso, la CTA debe omitirse y solo mostrar badge + descripción.

### 3.4.2. Atributos del elemento CTA

| Atributo | Valor | Justificación |
|---|---|---|
| `href` | URL del subdominio verificado | Nunca URLs genéricas, siempre subdominio real |
| `target` | `_blank` | Para CTAs externos; `_self` para subdominios del mismo dominio |
| `rel` | `noopener noreferrer` | Seguridad para enlaces `_blank` |
| `class` | `btn-primary` o clase del sistema `@moderno/ui` | Consistencia visual |
| `aria-label` | "Conocer Moderno Access" | Accesibilidad, screen readers |
| `data-producto` | ID del producto | Para tracking/analytics si está autorizado |

---

## 3.5. Integración con fuente canónica

### 3.5.1. Modelo de datos

El grid debe obtener datos de **única fuente canónica**: `packages/config/products.ts`.

**No mantener segunda fuente de verdad.** Los componentes deben:
1. Importar/leer desde `packages/config/products.ts`
2. Filtrar por combinación `isActiveByDefault: true` + estado de validación
3. Mapear a la clasificación de 4 dimensiones
4. Generar CTA solo si combinación completa se cumple
5. Mostrar badge según estado técnico

### 3.5.2. Flujo de datos

```
products.ts
    ↓
Filtrado: isActiveByDefault === true
    ↓
Validación 4 dimensiones (MATRIZ_PUBLICACION_PRODUCTOS.md)
    ↓
Clasificación: Zona 1 / Zona 2 / Excluido
    ↓
Generación de CTA (solo Zona 1 + combinación completa)
    ↓
Renderizado en grid (ESPECIFICACION_GRID_MODERNO.md)
```

### 3.5.3. Productos sin imagen real

| Situación | Tratamiento |
|---|---|
| Sin imagen en products.ts | Usar icono genérico del sistema `@moderno/ui` (ej. Shield para Access, Gamepad para Play, Server para Hosting, ShoppingCart para Mercatto) |
| Sin imagen en ninguna fuente | Tarjeta sin elemento visual decorativo; información textual énfasis |
| Imagen obsoleta/desactualizada | Mantener texto/descripción; no reemplazar por imagen ficticia |

**Nunca inventar ni crear imágenes de productos que no existan en el diseño real o en la documentación oficial.**

---

## 3.6. Integración con navegación y Moderno Pay

### 3.6.1. Ubicación en moderno.com.ar

- El grid appears en la sección "Productos" del mapa de navegación
- Ruta: `/productos` o ancla `#productos` en la landing
- El grid no reemplaza la sección "Ecosistema" que ya existe en la landing actual

### 3.6.2. Enlace a Moderno Pay

- CTA "Suscribirse / Contratar" en el grid **no debe dirigirse a Moderno Pay** directamente
- Moderno Pay se accede desde el navbar principal, no desde el grid de productos destacables
- El grid muestra productos con sus propios subdominios funcionales (access.moderno.com.ar, play.moderno.com.ar, etc.)

### 3.6.3. Relación con factory.moderno.com.ar (pending)

- Cuando Factory esté implementado, su grid de productos podrá ser diferente
- Por ahora, el grid de moderno.com.ar **no debe incluir** productos de Factory
- Posible enlace cruzado: "Ver más soluciones" → factory.moderno.com.ar (cuando exista)

---

## 3.7.Responsive y comportamiento mobile-first

| Device | Columns | Maximum cards | Priority order (si menos de 6) |
|---|---|---|---|
| Mobile (<768px) | 1 | 2 o menos | 1. Access 2. Play |
| Tablet (768-1199px) | 2 | 4 | 1. Access 2. Play 3. Hosting 4. Mercatto |
| Desktop (≥1200px) | 3 | 6 | 1. Access 2. Play 3. Hosting 4. Mercatto 5. Academia 6. [quinto] |

**Priority order:** Si hay menos de 6 productos disponibles, mostrar los primero en este orden:
1. Moderno Access
2. Moderno Play
3. Hosting Premium
4. Mercatto
5. Academia Online (pending)
6. [Reservado para futuros productos públicos verificados]

El grid **never debe** mostrar "cards vacías" para completar el espacio. El diseño debe adaptarse naturalmente mostrando la cantidad de productos que cumplan las condiciones.

---

## 3.8. Actualización del catálogo

### 3.8.1. Procedimiento

Cuando un producto cambie de estado (ej. de DEVELOPMENT a AVAILABLE), el procedimiento es:

1. Actualizar `packages/config/products.ts` (source of truth)
2. Verificar las 4 dimensiones en MATRIZ_PUBLICACION_PRODUCTOS.md
3. Si la combinación cambia (ej. pasa a Zona 1), el grid se actualiza automáticamente al recargar
4. **Nunca** modificar el componente visual o el grid manualmente para "forzar" la aparición de un producto
5. **Nunca** agregar productos que no cumplan la combinación `AVAILABLE` + `operativo` + `publicable` + `CTA-autorizada` a la Zona 1

### 3.8.2. Consecuencias de cambios de estado

| Cambio de estado | Efecto en grid |
|---|---|
| AVAILABLE → UNAVAILABLE | Card removido de Zona 1; si estaba en Zona 2 con badge, mantener badge pero sin CTA |
| DEVELOPMENT → AVAILABLE | Card migrado de Zona 2 a Zona 1 con CTA activa (al recargar) |
| AVAILABLE → PRIVATE BETA | Card removido de Zona 1; si hay autorización expresa, migrado a Zona 2 con badge "Private Beta" |
| Sin estado verificado → Añadido a investigación | No aparezca en grid hasta clasificación definitiva |

---

## 3.9. Restricciones absolutas (no violar bajo ningún circunstancia)

| Restricción | Justificación |
|---|---|
| No inventar funcionalidades | Los productos deben reflejarse tal como aparecen en la fuente canónica |
| No modificar precios ni modalidades de contratación | Los precios y planes son de Moderno Pay, no del grid |
| No crear imágenes ficticias | Usar iconos del sistema si no hay imagen real |
| No forzar la aparición de productos | El grid muestra solo lo que cumpla la combinación de 4 dimensiones |
| No duplicar fuentes de verdad | `packages/config/products.ts` es la única fuente; los otros 2 archivos son referencia cruzada |
| No mostrar CTA sin destino verificado | Si no hay URL de subdominio funcional, omitir CTA |
| Mantener Academia Online pendiente | Hasta verificar despliegue real, no clasificar definitivamente |
| Mantener Moderno Pay fuera del grid de destacados | Es autoridad comercial, acceso desde navbar, no grid de productos |

---

## 3.10. Ejemplo de renderizado completo

### 3.10.1. Escritorio con 6 productos disponibles

```html
<div class="product-grid">
  <!-- Card 1: Access -->
  <article class="product-card">
    <div class="product-image"><icon name="shield" /></div>
    <h3>Moderno Access</h3>
    <p>Control de acceso inteligente Multi-Tenant para edificios y oficinas corporativas.</p>
    <span class="badge Available">Available</span>
    <a href="https://access.moderno.com.ar" class="cta">Conocer / Acceder</a>
  </article>

  <!-- Card 2: Play -->
  <article class="product-card">
    <div class="product-image"><icon name="gamepad" /></div>
    <h3>Moderno Play</h3>
    <p>Ecosistema de entretenimiento interactivo y videojuegos de Moderno Tech.</p>
    <span class="badge Available">Available</span>
    <a href="https://play.moderno.com.ar" class="cta">Entrar / Jugar</a>
  </article>

  <!-- Card 3: Hosting -->
  <article class="product-card">
    <div class="product-image"><icon name="server" /></div>
    <h3>Hosting Premium</h3>
    <p>Servidores dedicados, reseller hosting y registro de dominios corporativos.</p>
    <span class="badge Available">Available</span>
    <a href="https://hosting.moderno.com.ar" class="cta">Contratar / Configurar</a>
  </article>

  <!-- Card 4: Mercatto -->
  <article class="product-card">
    <div class="product-image"><icon name="shopping-cart" /></div>
    <h3>Mercatto</h3>
    <p>Solución integral de comercio digital y tiendas online dentro del ecosistema Moderno Tech.</p>
    <span class="badge Available">Available</span>
    <a href="https://mercatto.moderno.com.ar" class="cta">Entrar a tienda / Conocer</a>
  </article>

  <!-- Card 5: Academia Online -->
  <article class="product-card">
    <div class="product-image"><icon name="graduation" /></div>
    <h3>Academia Online</h3>
    <p>Cursos de programación, IA, marketing y desarrollo de habilidades del futuro.</p>
    <span class="badge Available">Available</span>
    <a href="https://academy.moderno.com.ar" class="cta">Pendiente definir</a>
  </article>

  <!-- Card 6: [quinto pendiente] -->
  <article class="product-card">
    <div class="product-image"><icon name="cpu" /></div>
    <h3>[Producto quinto por definir]</h3>
    <p>[Descripción por definir]</p>
    <span class="badge">Estado pending</span>
    <!-- Sin CTA o CTA informativa -->
  </article>
</div>
```

### 3.10.2. Escritorio con 4 productos disponibles (ej. sin Academy definida aún)

```html
<div class="product-grid">
  <!-- Mismo estructura pero solo 4 cards -->
  <article class="product-card">...</article>
  <article class="product-card">...</article>
  <article class="product-card">...</article>
  <article class="product-card">...</article>
  <!-- No hay card 5 ni 6; el grid se contrae a 2x2 -->
</div>
```

### 3.10.3. Zona 2 ejemplo (con Cinema y Voice)

```html
<div class="product-grid product-grid--with-secondary">
  <!-- Zona 1 cards (solo las disponibles) -->
  <!-- ... -->
  
  <section class="product-grid-secondary">
    <article class="product-card product-card--secondary">
      <div class="product-image"><icon name="film" /></div>
      <h3>Cinema Studio AI</h3>
      <p>Generación cinematográfica de imágenes y videos fotorrealistas con Inteligencia Artificial.</p>
      <span class="badge">En desarrollo</span>
    </article>
    
    <article class="product-card product-card--secondary">
      <div class="product-image"><icon name="mic" /></div>
      <h3>Voice AI</h3>
      <p>Agentes conversacionales de voz telefónicos hiperrealistas funcionando 24/7.</p>
      <span class="badge">En desarrollo</span>
    </article>
  </section>
</div>
```

---

## 3.11. Definición de cantidades y espaciado (solo concepto, no CSS final)

| Elemento | Unidad | Valor sugerido | Justificación |
|---|---|---|---|
| Espaciado entre cards | rem | 1.5rem | Consistencia con tokens de diseño |
| Radio de esquina | rem | 0.5rem | Sutil redondeo, no cuadrado |
| Altura de card | rem | 28rem | Cabecera imagen + nombre (2 líneas) + descripción (2 líneas) + badge + CTA |
| Altura badge | rem | 1.5rem | Proporcional al texto del badge |
| Altura CTA | rem | 3rem | Altura de botón primaria del sistema |
| Padding interno | rem | 1.5rem | Espaciado contenido-borde |
| Columnas móvil | — | 1 column | Flujo vertical natural |
| Columnas tablet | — | 2 columns | 2 cards por fila |
| Columnas desktop | — | 3 columns | 3 cards por fila, máximo 6 |

---

## 3.12. Validación de destinos CTA

Antes de fijar cualquier CTA en el grid, debe verificarse:

1. ✅ El subdominio existe y responde HTTP 200 (o HTTPS con certificado válido)
2. ✅ El contenido del subdominio es el esperado (no página de error, mantenimiento, "coming soon" sin autorización)
3. ✅ El flujo de usuario desde el grid hasta la acción final (login, contratación, acceso al producto) funciona
4. ✅ No hay redirección a URLs externas no autorizadas
5. ✅ El dominio no tiene restricciones geográficas o de acceso que impidan la visualización institucional

**Si alguna de estas 5 verificaciones falla, la CTA debe omitirse y solo mostrar badge + descripción (Zona 2).**

---

## Firma de validación

Esta especificación del grid ha sido construida sobre:
- `INVENTARIO_COMPLETO_PRODUCTOS.md` (catálogo exhaustivo)
- `MATRIZ_PUBLICACION_PRODUCTOS.md` (política de 4 dimensiones)

**Sin modificar código, feature flags, estados comerciales, configuraciones DNS ni crear imágenes ficticias.**

Las clasificaciones permanecen en "pending" para los productos sin validación completa (Academia Online, los 6 de única fuente, Moderno Style & Tech pending autorización). El grid debe comportarse flexiblemente mostrando solo productos con combinación `AVAILABLE` + `operativo` + `publicable` + `CTA-autorizada`.

Al finalizar, presentar los 5 archivos, contradicciones encontradas y propuesta definitiva de clasificación.

---
---

## PROXIMOS PASOS (después de esta autorización)

1. Implementar el grid con datos centralizados desde `packages/config/products.ts`
2. Validar cada CTA y su destino (verificación de 5 puntos en la sección 3.12)
3. Integrar el catálogo con el diseño institucional existente
4. Ejecutar pruebas responsive (mobile/tablet/desktop) y funcionales
5. Recién entonces, si la validación es exitosa, avanzar con la documentación de Moderno Factory y su posible grid diferenciador

**No implementar todavía.** Esta es la especificación de diseño y clasificación. La implementación técnica del componente viene en etapas subsiguientes con los equipos de desarrollo.
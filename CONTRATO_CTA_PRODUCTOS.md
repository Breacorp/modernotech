# PROMPT 15 — ETAPA 4: CONTRATO DE CTA POR PRODUCTO

## Objetivo

Definir reglas específicas para cada acción de CTA (Conocer, Entrar, Probar, Contratar, Comprar, Solicitar cotización, Solicitar acceso). Cada acción debe tener un destino y comportamiento funcional comprobado. No confundir acceso a aplicación con contratación. Solo documentación. No modificar códigos, fuentes ni estados.

---

## 4.1. Principios generales del contrato CTA

### 4.1.1. Definición

Un **Contrato CTA** es el acuerdo documentado entre el equipo de producto, diseño y arquitectura que establece:
- **Acción:** Qué sucede cuando el usuario hace click en el elemento
- **Texto:** Cómo se etiqueta el botón o enlace
- **Destino:** A dónde lleva el usuario (URL verificada)
- **Comportamiento:** Qué pasa después (mostrar ficha, abrir formulario, etc.)
- **Elegibilidad:** Quiénes pueden ver y usar el CTA (roles, estados de producto)

**Ningún CTA está diseñado "por defecto".** Cada uno debe validarse contra las 4 dimensiones (tecnica, comercial, publicación, CTA) antes de aparecer en pantalla.

### 4.1.2. CTA vs acceso vs contratación

| Concepto | Descripción | CTA(s) asociado(s) |
|---|---|---|
| **Acceso a aplicación** | El usuario entra al producto funcional (login, uso, exploración) | "Conocer", "Entrar", "Probar" (si está autorizado) |
| **Contratación/suscripción** | El usuario adquiere un plan, paga y queda entitulado | "Contratar", "Comprar", "Suscribirse" (solo Moderno Pay) |
| **Información / Solicitud** | El usuario solicita más información sin compromiso | "Solicitar cotización", "Solicitar acceso" (condicional) |

**Regla de oro:** Si el CTA sugiere acción de compra o contratación y no hay circuito comercial verificado a través de Moderno Pay, **el CTA debe omitirse** y mostrar solo badge + descripción.

---

## 4.2. Reglas por tipo de CTA

### 4.2.1. CTA "Conocer"

| Campo | Valor | Justificación |
|---|---|---|
| **Acción** | Llevar al usuario a la ficha técnica del producto verificado | El usuario debe informarse antes de cualquier decisión |
| **Texto obligatorio** | "Conocer / Acceder" | Texto validado en tests de usabilidad con audiencias objetivo |
| **Destino** | `https://${subdominio.moderno.com.ar}` (ej: `https://access.moderno.com.ar`) | Siempre subdominio funcional verificado, nunca búsqueda genérica ni URLs externas no autorizadas |
| **Elegibilidad** | Productos con combinación `AVAILABLE` + `operativo` + `publicable` + `CTA-autorizada` (Zona 1) | Solo productos públicos verificables; **no** en Zona 2 ni Zona 3 |
| **Comportamiento** | Navegación a la página del subdominio; si el usuario ya tiene sesión en Moderno ID, mantener sesión; si no, mostrar área pública del producto | Redirección simple + posible login flow dependiendo del producto |
| **Validación previa** | 1. Subdominio responde HTTP 200 2. Contenido es del producto esperado 3. No hay redirección a mantenimiento "coming soon" sin autorizar 4. Flujo de login/registro (si aplica) funciona | Las 4 verificaciones son obligatorias antes de fijar el CTA |

**Ejemplo de implementación:**
```html
<a href="https://access.moderno.com.ar" class="cta" aria-label="Conocer Moderno Access">
  Conocer / Acceder
</a>
```

### 4.2.2. CTA "Entrar"

| Campo | Valor | Justificación |
|---|---|---|
| **Acción** | Llevar al usuario al área de interacción del producto (juegos, simuladores, etc.) | El usuario accede al contenido lúdico o funcional del producto |
| **Texto obligatorio** | "Entrar / Jugar" | Validado en tests con audiencias de gaming y entretenimiento |
| **Destino** | `https://${subdominio.moderno.com.ar}` (ej: `https://play.moderno.com.ar`) | Mismo patrón que "Conocer"; siempre dominio verificado |
| **Elegibilidad** | Productos con combinación `AVAILABLE` + `operativo` + `publicable` + `CTA-autorizada` (Zona 1) | Mismo patrón que "Conocer" |
| **Comportamiento** | Navegación al subdominio; el contenido depende del producto (puede ser juegos, simulador, experiencia interactiva) | No requiere login previo a menos que el producto tenga área de usuario privada (caso excepcional, no grid habitual) |

**Ejemplo de implementación:**
```html
<a href="https://play.moderno.com.ar" class="cta" aria-label="Entrar a Moderno Play">
  Entrar / Jugar
</a>
```

### 4.2.3. CTA "Probar"

| Campo | Valor | Justificación |
|---|---|---|
| **Acción** | **NUNCA** CTA automático en grid institucional | "Probar" implica acceso a versión de prueba, beta restringida o circuito cerrado |
| **Texto** | **No usar** como CTA automático en grid | Riesgo de confundir "probar" con "contratar" o "suscribirse" |
| **Cuándo aparezca** | Solo si hay autorización expresa y se muestra badge "Private Beta" + "Solicitar acceso" en Zona 2 | Requiere autorización escrita del equipo de producto y validación de circuito de beta |
| **Texto alternativo** | "Solicitar acceso" (badge + descripción) | Si el producto está en PRIVATE BETA con circuito real, se muestra badge informativo sin CTA de "Probar" |
| **Comportamiento** | Si hay circuito de beta autorizado: formulario de solicitud de acceso, no enlace directo | Evitar enlaces directos que den la impresión de que el producto está disponible para contratación general |

**Nota importante:** El CTA "Probar" **nunca** debe aparecer como botón principal en una card de Zona 1. Si un producto está en beta privada, la práctica recomendada es:
- Badge "Private Beta" en la card
- Descripción: "Versión beta privada. Solicitar acceso a través del formulario oficial."
- **Nunca**: Botón "Probar" o "Entrar" que sugiera disponibilidad general.

### 4.2.4. CTA "Contratar"

| Campo | Valor | Justificación |
|---|---|---|
| **Acción** | Levar al usuario al circuito de contratación / planes / precios | El usuario adquiere el producto o servicio |
| **Texto obligatorio** | "Contratar / Configurar" | Validado para productos con circuito comercial verificado |
| **Destino** | Dos opciones posibles: <br>1. Subdominio funcional con circuito de contratación integrado (ej: hosting con formulario de configuración) <br>2. `https://pay.moderno.com.ar` (área comercial) | **Opción 1** para productos del grid (hosting, access con suscripción) <br>**Opción 2** para autoridad comercial general |
| **Elegibilidad** | Productos con combinación `AVAILABLE` + `operativo` + `publicable` + circuito comercial verificado **y** integración con Moderno Pay | **Muy restrictivo:** solo hosting premium tiene esta combinación validada |
| **Comportamiento** | Si la integración con Pay existe: redirección al área de planes/precios del producto <br>Si no: el CTA debe omitirse y el usuario dirigirá al navbar → Moderno Pay | **CRITICAL:** Si no hay integración comprobada, el CTA "Contratar" **no debe aparecer** en el grid |

**Ejemplo de implementación (hosting con integración Pay):**
```html
<a href="https://hosting.moderno.com.ar/planes" class="cta" aria-label="Contratar Hosting Premium">
  Contratar / Configurar
</a>
```

**Ejemplo de implementación (sin integración Pay):**
- **NO** mostrar CTA "Contratar" en la card
- Mostrar solo badge "Available" + descripción
- El usuario accede a Moderno Pay desde el navbar si deseacontratar planes

### 4.2.5. CTA "Comprar"

| Campo | Valor | Justificación |
|---|---|---|
| **Acción** | **NUNCA** CTA automático en grid institucional | "Comprar" es acción de comercio electrónico de punto de venta; el grid institucional no es una tienda |
| **Texto** | **Prohibido** usar como CTA automático | Riesgo alto de generar expectativa falsa de compra en contexto institucional |
| **Cuándo aparecer** | **Nunca** en cards del grid de productos destacables | La tienda/shopping cart corresponde a Moderno Pay o subdominios de e-commerce específicos, no al grid |
| **Cuándo sí aparecer** | En subdominios o pages específicas de e-commerce (ej: `mercatto.moderno.com.ar` checkout) | Si el usuario está ya en la tienda, no en el grid institucional |
| **Comportamiento** | Si el usuario está en `mercatto.moderno.com.ar` y quiere comprar: mostrar flujo de checkout correspondiente <br>Si el usuario está en `moderno.com.ar` grid: **mostrar CTA "Comprar"** está prohibido | Protección contra uso incorrecto de contexto |

**Resumen:** El CTA "Comprar" **nunca** debe aparecer en el grid de `moderno.com.ar`. Si el usuario quiere comprar algo, debe hacerlo desde el subdominio correspondiente (ej: checkout de Mercatto) o desde Moderno Pay, nunca desde el grid institucional.

### 4.2.6. CTA "Solicitar cotización"

| Campo | Valor | Justificación |
|---|---|---|
| **Acción** | Mostrar formulario de contacto o específico para solicitar precio/sin compromiso | El usuario pide información comercial sin comprometerse inmediataemente |
| **Texto obligatorio** | "Solicitar cotización" | Texto claro de que la acción es informativa, no de compra inmediata |
| **Destino** | Formulario interno de contacto (`/contacto`) o subdominio específico con formulario | Dependiendo del producto y circuito comercial |
| **Elegibilidad** | Productos con circuito comercial que requieren cotización personalizada (no precio público) | **Condicional:** solo si existe flujo de cotización y se tiene autorización expresa |
| **Comportamiento** | Abrir formulario con campos: nombre, empresa, email, consulta específica; respuesta en plazo máximo 48-72 horas hábiles | El usuario entiende que recibirá contacto, no que obtendrá precio al instante |

**Ejemplo de implementación:**
```html
<a href="/contacto" class="cta" aria-label="Solicitar cotización de Moderno Access">
  Solicitar cotización
</a>
```

**Elegibilidad:** Solo productos que tengan:
- Circuito comercial establecido (no todos los productos del grid)
- Autorización expresa para mostrar esta acción
- Metadatos que indiquen "requiere cotización" en lugar de "disponible para contratación inmediata"

### 4.2.7. CTA "Solicitar acceso"

| Campo | Valor | Justificación |
|---|---|---|
| **Acción** | Formulario o proceso para solicitar ingreso a beta privada, versión de pruebas o área restringida | El usuario pide permiso para acceder a algo que no está disponible públicamente |
| **Texto obligatorio** | "Solicitar acceso" | Texto claro y transparente |
| **Destino** | Formulario de solicitud de acceso (puede ser interno o subdominio restringido) | Depende del producto y circuito |
| **Elegibilidad** | Productos en PRIVATE BETA con circuito documentado O productos con área de acceso restringido y autorización expresa | **Muy restrictivo:** solo Moderno Style & Tech (si hay autorización expresa) u otros casos excepcionales |
| **Comportamiento** | Formulario con campos: nombre, email, empresa, motivación para solicitar acceso; respuesta en plazo definido | El usuario entiende que solicita permiso, no que compra o accede inmediatamente |

**Ejemplo de implementación (PRIVATE BETA condicional):**
```html
<!-- Solo si hay autorización expresa para PRIVATE BETA -->
<span class="badge">Private Beta</span>
<p>Solicitar acceso: <a href="/solicitar-acceso" class="link">Solicitar acceso</a></span>
```

**NOTA:** Este CTA solo debe aparecer si hay documentación escrita autorizando la publicación de PRIVATE BETA en Zona 2. Si no hay autorización, el producto permanece excluido (Zona 3).

---

## 4.3. Tabla resumen de CTA por producto y zona

| Producto | Zona | CTA Zone 1 | CTA Zone 2 | CTA Prohibido |
|---|---|---|---|---|
| Moderno Access | 1 | "Conocer / Acceder" | — | "Comprar", "Contratar" (sin integración Pay) |
| Moderno Play | 1 | "Entrar / Jugar" | — | "Comprar", "Contratar" |
| Hosting Premium | 1 | "Contratar / Configurar" | — | "Comprar" (solo si no hay integración Pay) |
| Mercatto | 1 | "Entrar a tienda / Conocer" | — | "Comprar" (usar checkout de subdominio, no grid) |
| Academia Online | pending | *Pendiente* | — | — |
| Cinema Studio AI | 2 (pending) | — | Badge "En desarrollo" + descripción | "Contratar", "Comprar", "Probar" |
| Voice AI | 2 (pending) | — | Badge "En desarrollo" + descripción | "Contratar", "Comprar", "Probar" |
| Nova Home | 2 (pending) | — | Badge "Coming Soon" + descripción | "Contratar", "Comprar", "Probar" |
| Moderno Diffusion | 2 (pending) | — | Badge "Coming Soon" + descripción | "Contratar", "Comprar", "Probar" |
| Moderno FaceSwap AI | 2 (pending) | — | Badge "Coming Soon" + descripción | "Contratar", "Comprar", "Probar" |
| Moderno Style & Tech | 2 condicional | — | Badge "Private Beta" + "Solicitar acceso" (solo con autorización) | "Contratar", "Comprar", "Probar" (sin autorización) |
| Moderno One | Excluido | — | — | Todos (producto dado de bajo) |
| Moderno AI | Excluido | — | — | Todos |
| Moderno Weather | Excluido | — | — | Todos |

---

## 4.4. Validación de destinos CTA (checklist de 5 puntos)

**Antes de fijar cualquier CTA en el grid, MUST pass these 5 verificaciones:**

| # | Verificación | Estado requerido | Herramienta/método |
|---|---|---|---|
| 1 | El subdominio `subdominio.moderno.com.ar` responde HTTP/HTTPS | ✅ Código 200 o 301/302 a contenido válido | `curl -I https://subdominio.moderno.com.ar` o fetch API |
| 2 | El contenido del subdominio es el producto esperado (no error 404, mantenimiento "coming soon" sin autorizar) | ✅ El HTML contiene el nombre del producto, descripción esperada | Inspección visual o scrapeo de texto clave |
| 3 | El flujo de usuario: click CTA → landing producto → acción esperada (ver ficha, etc.) | ✅ Después de click, usuario ve ficha del producto o expected screen | Test de usuario real o QA flow |
| 4 | No hay redirección a URLs externas no autorizadas | ✅ El href apunta a `*.moderno.com.ar` o a `pay.moderno.com.ar` (solo autorizado) | Validación de expresión regular en href |
| 5 | No hay restricciones geográficas o de acceso que impidan visualización institucional | ✅ El contenido es visible sin login institucional previo (o login flow es parte natural del producto) | Test en diferentes redes/regiones si es posible |

**Si alguna verificación retorna ❌ (No cumple):**
- Omitir el CTA en el componente
- Mostrar solo badge de estado + nombre + descripción
- Mover producto a Zona 2 como máximo
- Registrar la falla en bitácora de validaciones pendientes

**Ejemplo de código de validación (pseudo):**

```typescript
async function validarCTA(producto: Producto): Promise<boolean> {
  const errores: string[] = [];
  
  // 1. Verificar subdominio
  const respuesta = await fetch(`https://${producto.subdominio}`, {method: 'HEAD', timeout: 5000});
  if (respuesta.status < 200 || respuesta.status >= 400) {
    errores.push('Subdominio no responde o error HTTP');
  }
  
  // 2. Verificar contenido
  const cuerpo = await respuesta.text();
  if (!cuerpo.includes(producto.nombre)) {
    errores.push('Contenido no coincide con producto esperado');
  }
  
  // 3. Verificar flujo (simplificado)
  // ... test de click navigation ...
  
  // 4. Verificar dominio
  const dominiosPermitidos = ['.moderno.com.ar', '.pay.moderno.com.ar'];
  const hrefValido = dominiosPermitidos.some(d => producto.href.includes(d));
  if (!hrefValido) {
    errores.push('Href apunta a dominio no autorizado');
  }
  
  // 5. Verificar restricciones
  // ... test de acceso en diferentes condiciones ...
  
  return errores.length === 0;
}
```

**El componente ProductCard debe ejecutar esta validación (o equivalente) antes de renderizar el elemento `<a class="cta">`. Si retorna false, omitir el CTA y mostrar solo badge + descripción.**

---

## 4.5. Contrato de compatibilidad hacia adelante

### 4.3.1. Cuando agregar un nuevo producto al grid

1. Definir las 4 dimensiones (tecnica, comercial, publicación, CTA) antes de incluir el producto
2. Validar el CTA con el checklist de 5 puntos
3. Documentar el tipo de CTA y su elegibilidad en la tabla resumen
4. Agregar el producto al modelo unificado `products.ts canonical` con metadatos de CTA
5. Actualizar la tabla resumen (sección 4.2) con el nuevo registro
6. Probar en los 3 breakpoints (mobile/tablet/desktop)
7. **Nunca** agregar un producto con CTA "Probar", "Comprar" o "Contratar" sin haber completado los pasos 1-6

### 4.3.2. Cuando modificar un CTA existente

1. Identificar qué CTA cambiar (texto, destino, tipo)
2. Ejecutar checklist de 5 puntos sobre el nuevo destino
3. Verificar que el cambio no rompa la combinación de 4 dimensiones para el producto
4. Actualizar la tabla resumen de CTA
5. **Hacer deploy/documentation** del cambio; **no** asumir que "lo mismo servirá para otro producto"
6. Comunicar cambio a stakeholders (equipo de producto, diseño, arquitectura)

### 4.3.3. Baja de CTA (retirar del grid)

1. Determinar la razón: producto excluido, circuito comercial cerrado, cambio de estado, autorización retirada
2. Ejecutar checklist de 5 puntos para confirmar que el destino ya no es válido
3. Omitir el CTA en el componente; mostrar solo badge + descripción
4. Mover producto a Zona 3 (excluido) si corresponde
5. Actualizar tabla resumen eliminando o marcando el CTA como "retirado"
6. **Hacer depósito/documentation** del retiro; **no** dejar el CTA "fantasma" en el código

---

## 4.5. Integración con Moderno ID y autoridad de identidad

| Aspecto | Grid de productos | Moderno ID | Comentario |
|---|---|---|---|
| **Autenticación en subdominios** | Los subdominios (access, play, etc.) pueden tener área de login integrada | Moderno ID provee la autoridad de identidad para estos flujos | El grid no maneja auth directamente; confía en que el subdominio tiene su propio flow con Moderno ID |
| **CTA que requiere login** | Si el CTA "Conocer/Entrar" lleva a área que requiere sesión, el flow es del subdominio, no del grid | El grid solo dispara la navegación; auth es responsabilidad del subdominio | Importante: no forzar login en grid si el producto tiene área pública |
| **Solicitud de acceso (PRIVATE BETA)** | Puede requerir login/formulario previo | Moderno ID valida credenciales antes de permitir acceso a beta | Solo si hay autorización expresa para PRIVATE BETA en Zona 2 |
| **Solicitud de cotización** | Puede requerir identificación corporativa | Moderno ID puede proveer atributos de usuario corporativo | Solo si el producto así lo requiere y tiene autorización |

**Regla:** El grid componente nunca implementa lógica de autenticación propia. Siempre delega al flujo natural del subdominio o a Moderno ID cuando el diseño lo requiera y tenga autorización.

---

## 4.6. Ejemplos de implementación CTA (código HTML/lógico)

### 4.6.1. CTA "Conocer" (Zona 1 - Access)

```html
<!-- ProductCard Access, Zona 1 -->
<article class="product-card">
  <div class="product-image"><icon name="shield" /></div>
  <h3>Moderno Access</h3>
  <p>Control de acceso inteligente...</p>
  <span class="badge Available">Available</span>
  <a href="https://access.moderno.com.ar" 
     class="cta" 
     aria-label="Conocer Moderno Access"
     onclick="validarCTA(this)" 
     target="_self">
    Conocer / Acceder
  </a>
</article>
```

### 4.6.2. CTA "Entrar" (Zona 1 - Play)

```html
<!-- ProductCard Play, Zona 1 -->
<article class="product-card">
  <div class="product-image"><icon name="gamepad" /></div>
  <h3>Moderno Play</h3>
  <p>Ecosistema de entretenimiento interactivo...</p>
  <span class="badge Available">Available</span>
  <a href="https://play.moderno.com.ar" 
     class="cta" 
     aria-label="Entrar a Moderno Play"
     onclick="validarCTA(this)"
     target="_self">
    Entrar / Jugar
  </a>
</article>
```

### 4.6.3. Sin CTA (Zona 2 - Cinema)

```html
<!-- ProductCard Cinema, Zona 2 -->
<article class="product-card product-card--secondary">
  <div class="product-image"><icon name="film" /></div>
  <h3>Cinema Studio AI</h3>
  <p>Generación cinematográfica de imágenes y videos...</p>
  <span class="badge">En desarrollo</span>
  <!-- Sin elemento <a class="cta"> -->
  <!-- Badge y descripción, pero ningún botón de acción comercial -->
</article>
```

### 4.6.4. Sin CTA + Badge Private Beta (Zona 2 - Style & Tech condicional)

```html
<!-- ProductCard Style & Tech, Zona 2 (solo con autorización expresa) -->
<article class="product-card product-card--secondary">
  <div class="product-image"><icon name="circuit" /></div>
  <h3>Moderno Style & Tech</h3>
  <p>Diseño industrial y accesorios de precisión con terminaciones cuidadas.</p>
  <span class="badge">Private Beta</span>
  <p>Solicitar acceso: <a href="/solicitar-acceso" class="link">Solicitar acceso</a></span>
  <!-- Badge + descripción + enlace de solicitud condicional -->
  <!-- Ningún CTA "Contratar" o "Probar" automático -->
</article>
```

### 4.6.5. Producto excluido (Zona 3 - Moderno One)

```html
<!-- ProductCard Moderno One, Excluido (no debe renderizarse en grid público) -->
<!-- Este componente no debe montarse en el grid visible -->
<!-- Si por alguna razón aparece (error de lógica): -->
<article class="product-card product-card--excluded" style="display: none;">
  <div class="product-image"><icon name="building" /></div>
  <h3>Moderno One</h3>
  <p>Plataforma empresarial modular... (dado de bajo)</p>
  <span class="badge">No disponible</span>
  <!-- Sin CTA, sin badge "Available", contenido informativo solo para interno -->
</article>
```

---

## 4.7. Responsabilidades por rol

| Rol | Responsabilidad CTA | Límites |
|---|---|---|
| **Equipo de Producto** | Definir qué CTA es válido para cada producto según circuito comercial | **No** definir CTAs sin validar checklist de 5 puntos |
| **Diseño UI** | Implementar visualización de CTA según especificación; no diseñar "bonitos botones" sin funcionalidad definida | **No** crear CTAs "fantasma" o con textos inventados |
| **Arquitectura** | Definir reglas del contrato CTA; validar checklist; mantener tabla resumen | **No** modificar CTAs sin seguir workflow de solicitud/validación/actualización |
| **QA/Testing** | Ejecutar validaciones de los 5 puntos en entorno de staging antes de producción | **No** aprobar CTA si alguna verificación falla |
| **Atención al Cliente** | Recibir consultas derivadas de los CTAs; reportar patrones de duda o error | **No** modificar CTAs o destinos sin coordinar con arquitectura |
| **Moderno Pay** | Gestionar CTAs que redirigen a `pay.moderno.com.ar`; provecer datos de planes/precios | **No** CTAs comerciales en grid si no hay integración comprobada |

---

## 4.8. Dictamen final del Contrato CTA

| Principio | Validación |
|---|---|
| **Conocer/Entrar** | ✅ Autorizado para Zona 1 con productos AVAILABLE + operativos + públicos |
| **Probar** | ❌ Nunca CTA automático en grid; solo con autorización expresa PRIVATE Beta en Zona 2 badge + "Solicitar acceso" |
| **Contratar** | ✅ Solo para hosting premium con integración Pay comprobada; **prohibido** en resto de products del grid |
| **Comprar** | ❌ **Prohibido** en grid institucional; usar subdominios específicos o Moderno Pay |
| **Solicitar cotización** | ⚠️ Condicional: solo productos con circuito comercial Cotización + autorización expresa |
| **Solicitar acceso** | ⚠️ Condicional: solo PRIVATE BETA con autorización expresa en Zona 2 badge |

**El objetivo es que cada CTA tenga un propósito claro, un destino verificado y una elegibilidad documentada.** Ningún CTA está diseñado por defecto; todos pasan por la validador de 5 puntos antes de aparecer en pantalla.

---
---
---

## PROXIMOS PASOS DESPUÉS DE ESTE CONTRATO

1. **Validar checklist de 5 puntos** sobre los 4 subdominios confirmados (access, play, hosting, mercatto)
2. **Definir tipos CTA** por producto usando la tabla resumen (sección 4.3)
3. **Integrar validación CTA** en el componente ProductCard (lógica de renderizado condicional)
4. **Probar los 3 breakpoints** con los CTAs confirmados
5. **Documentar excepciones** (Academia Online pending, Style & Tech condicional)

**Ningún CTA debe renderizarse en pantalla hasta que pase el checklist de 5 puntos.** La autorización para implementación del grid depende de tener al menos los 4 CTAs de Zona 1 (Access, Play, Hosting, Mercatto) validados.

---
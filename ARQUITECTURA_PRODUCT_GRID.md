# PROMPT 14 — ETAPA 4: ARQUITECTURA DEL PRODUCT GRID

## Objetivo

Definir la arquitectura técnica del componente ProductGrid y ProductCard que se utilizará en `moderno.com.ar`. Solo documentación. No modificar código, componentes, feature flags, fuentes de datos ni estados comerciales.

---

## 4.1. Alcance arquitectónico

Esta definición cubre la estructura de datos, clasificación de publicación, generación de CTA y validación de destinos para el grid de productos en `moderno.com.ar`. No define estilos visuales (eso corresponde al diseño UI/UX), sino la lógica y arquitectura que sustentará el componente.

---

## 4.2. Fuente canónica de datos

### 4.2.1. `packages/config/products.ts`

Es la **única fuente canónica** para el grid de productos. Las demás fuentes (`apps/admin/src/data/products.ts`, `apps/admin/src/data/ecosistema.ts`) son de consulta cruzada y referencia, pero **no** deben ser la fuente principal que alimente el componente.

### 4.2.2. Estructura esperada por producto

```typescript
interface ProductMetadata {
  id: string;          // Ej: "access", "play", "hosting", "mercato", "academy"
  name: string;        // Ej: "Moderno Access"
  description: string; // Descripción verificada (no modificar)
  subdomain: string;   // Ej: "access.moderno.com.ar"
  category: string;    // Ej: "saas", "gaming", "saas", "ecom", "edu"
  isActiveByDefault: boolean; // Determina si se incluye en filtrado inicial
}
```

### 4.2.3. Filtrado inicial (step 1)

```typescript
const productosHabilitados = ECOSISTEMA_PRODUCTOS.filter(
  (product) => product.isActiveByDefault === true
);
```

**Este filtrado produce una lista preliminar.** No significa que todos estos productos aparezcan en el grid principal: la clasificación de 4 dimensiones (MATRIZ_PUBLICACION_PRODUCTOS.md) determinará cuántos y cuáles de estos terminan en Zona 1, Zona 2 o son excluidos.

---

## 4.3. Arquitectura de clasificación (4 dimensiones)

El componente debe aplicar las 4 dimensiones en secuencia, pasando de la técnica a la comercial, luego a publicación y finalmente a la acción CTA.

### 4.3.1. Paso 1: Estado técnico

```typescript
function obtenerEstadoTecnico(product: ProductMetadata): 'AVAILABLE' | 'UNAVAILABLE' | 'COMING_SOON' | 'DEVELOPMENT' | 'PRIVATE_BETA' {
  if (product.isActiveByDefault === true) return 'AVAILABLE';
  // Verificar status en otras fuentes si es necesario
  return 'UNAVAILABLE'; // default si no hay evidencia de activo
}
```

### 4.3.2. Paso 2: Estado comercial

```typescript
function obtenerEstadoComercial(id: string): 'operativo' | 'suspendido' | 'retirado' | 'privado' {
  // Consultar Moderno Pay, circuito comercial, autorizaciones vigentes
  // Por defecto, si es público verificado: 'operativo'
  return 'operativo'; // default para productos en inventario verificado
}
```

### 4.3.3. Paso 3: Estado de publicación

```typescript
function obtenerEstadoPublicacion(
  estadoTecnico: string, 
  estadoComercial: string
): 'publicable' | 'informativo-solo' | 'no-publicable' {
  
  // Regla: AVAILABLE + operativo + autorizado = publicable
  if (estadoTecnico === 'AVAILABLE' && estadoComercial === 'operativo') {
    return 'publicable'; // Puede ir a Zona 1 si también pasa dimensión 4
  }
  
  // DEVELOPMENT o COMING_SOOTH con autorización de comunicación = informativo-solo
  if (['DEVELOPMENT', 'COMING_SOOTH'].includes(estadoTecnico)) {
    return 'informativo-solo'; // Zona 2 como máximo
  }
  
  // Default: sin evidencia de publicación
  return 'no-publicable'; // Oculto del catálogo público
}
```

### 4.3.4. Paso 4: Acción CTA

```typescript
function determinarCTA(
  estadoPublicacion: 'publicable' | 'informativo-solo' | 'no-publicable',
  idProducto: string
): {
  texto: string | null;
  destino: string | null;
  habilitada: boolean;
} {
  
  if (estadoPublicacion === 'publicable') {
    // CTA autorizada con destino verificado
    const destinos: Record<string, string> = {
      access: 'https://access.moderno.com.ar',
      play: 'https://play.moderno.com.ar',
      hosting: 'https://hosting.moderno.com.ar',
      mercado: 'https://mercatto.moderno.com.ar',
      academy: null, // Pendiente definición
    };
    
    const texto: Record<string, string> = {
      access: 'Conocer / Acceder',
      play: 'Entrar / Jugar',
      hosting: 'Contratar / Configurar',
      mercado: 'Entrar a tienda / Conocer',
      academy: 'Pendiente definir',
    };
    
    return {
      texto: texto[idProducto] || 'Conocer',
      destino: destinos[idProducto] || null,
      habilitada: true,
    };
  }
  
  if (estadoPublicacion === 'informativo-solo') {
    return {
      texto: null, // Sin CTA
      destino: null,
      habilitada: false,
    };
  }
  
  if (estadoPublicacion === 'no-publicable') {
    return {
      texto: null,
      destino: null,
      habilitada: false,
    };
  }
  
  return {
    texto: null,
    destino: null,
    habilitada: false,
  };
}
```

---

## 4.4. Modelo de datos del componente

### 4.4.1. Interfaz TypeScript mínima

```typescript
interface ProductCardProps {
  product: ProductMetadata;          // Datos de products.ts
  estadoTecnico: 'AVAILABLE' | 'UNAVAILABLE' | 'COMING_SOOTH' | 'DEVELOPMENT' | 'PRIVATE_BETA';
  estadoComercial: 'operativo' | 'suspendido' | 'retirado' | 'privado';
  estadoPublicacion: 'publicable' | 'informativo-solo' | 'no-publicable';
  datosCTA: {
    texto: string | null;
    destino: string | null;
    habilitada: boolean;
  };
  badgeTexto: string; // "Available", "En desarrollo", "Coming Soon", etc.
  tieneImagenReal: boolean; // Determinar si usar icono o imagen
}
```

### 4.4.2. Flujo de datos en el componente

```
ProductCard receive props
    ↓
Aplicar obtenerEstadoTecnico(product.isActiveByDefault)
    ↓
Aplicar obtenerEstadoComercial(product.id)
    ↓
Aplicar obtenerEstadoPublicacion(estadoTecnico, estadoComercial)
    ↓
Aplicar determinarCTA(estadoPublicacion, product.id)
    ↓
Renderizar según resultado:
  - Si zona 1: Card con imagen/icono, nombre, descripción, badge, CTA activa
  - Si zona 2: Card secundaria con badge, descripción, SIN CTA
  - Si excluido: No renderizar (o renderizar en sección interna no pública)
```

---

## 4.5. Generación de CTA (lógica embebida)

### 4.5.1. Mapa de destinos CTA (solo Zona 1)

| ID producto | Texto CTA | Destino href |
|---|---|---|
| `access` | "Conocer / Acceder" | `https://access.moderno.com.ar` |
| `play` | "Entrar / Jugar" | `https://play.moderno.com.ar` |
| `hosting` | "Contratar / Configurar" | `https://hosting.moderno.com.ar` |
| `mercado` / `mercatto` | "Entrar a tienda / Conocer" | `https://mercatto.moderno.com.ar` |
| `academy` | *Pendiente* | *Pendiente* |
| *Cualquier otro* | "Conocer" (genérico) | *Validar destino* |

### 4.5.2. Lógica de selección de destino

```typescript
function obtenerDestinoCTA(idProducto: string): string | null {
  const mapaDestinos: Record<string, string> = {
    access: 'https://access.moderno.com.ar',
    play: 'https://play.moderno.com.ar',
    hosting: 'https://hosting.moderno.com.ar',
    mercado: 'https://mercatto.moderno.com.ar',
    // academy: pending - no asignar destino hasta verificar
  };
  
  // Verificar si el destino existe y es accesible
  // Si no existe o no está autorizado, return null (omitir CTA)
  return mapaDestinos[idProducto] || null;
}
```

**Regla crítica:** Si `obtenerDestinoCTA` retorna `null`, el componente debe:
- Omitir el elemento `<a>` (botón CTA)
- Mostrar solo badge + nombre + descripción
- Clasificar el producto en Zona 2 como máximo

### 4.5.3. Atributos de accesibilidad del CTA

| Atributo | Valor | Justificación |
|---|---|---|
| `href` | URL verificada del subdominio | Nunca URLs genéricas o de búsqueda |
| `target` | `_self` (para subdominios mismos) | Mantener en misma pestaña |
| `rel` | `noopener noreferrer` | Seguridad estándar para enlaces |
| `aria-label` | `Conocer ${nombreProducto}` | Screen readers |
| `data-producto` | `idProducto` | Para analytics si está autorizado |
| `className` | `btn-primary` o clase del sistema `@moderno/ui` | Consistencia visual |

---

## 4.6. Tratamiento de productos sin imagen real

### 4.6.1. Jerarquía de recursos visuales

1. **Imagen real en `products.ts`**: Usar la imagen que acompañe el registro (si existe)
2. **Icono del sistema `@moderno/ui`**: Asignar ícono consistente con la categoría del producto
   - `saas` → Shield/check
   - `gaming` → Gamepad/control
   - `ai` → Sparkles/brain
   - `ecom` → Shopping cart
   - `erp` → Building/architecture
   - `edu` → Graduation cap
3. **Sin imagen ni icono definido**: Tarjeta con fondo de color por categoría, información textual prominente, sin elemento visual decorativo forzado.

### 4.6.2. Asignación de íconos por categoría

| Categoría | Ícono sugerido | Justificación |
|---|---|---|
| `saas` | Shield / Check | Acceso, control, seguridad |
| `gaming` | Gamepad / Controller | Entretenimiento, juegos |
| `ai` | Sparkles / Brain | Inteligencia artificial |
| `ecom` | Shopping cart / Tag | Comercio, tiendas |
| `erp` | Building / Architecture | Gestión empresarial |
| `edu` | Graduation cap / Academy | Cursos, capacitación |
| `servicios` | Server / CPU | Infraestructura, servicios |

**Si la categoría no está en la tabla anterior, usar ícono por defecto genérico del sistema.**

### 4.6.3. Fallback de accesibilidad

```html
<!-- Si no hay imagen ni ícono -->
<article class="product-card" aria-label="Moderno Access - Control de acceso inteligente">
  <h3>Moderno Access</h3>
  <p>Control de acceso inteligente...</p>
  <span class="badge Available">Available</span>
  <a href="https://access.moderno.com.ar" class="cta">Conocer</a>
</article>
```

**Nunca dejar un espacio vacío o "fantasma" visual por falta de imagen.** El diseño debe adaptarse mostrando la información textual disponible.

---

## 4.7. Integración con navegación de moderno.com.ar

### 4.7.1. Ruta y anclas

- El componente ProductGrid debe montarse en la ruta `/productos` o dentro del ancla `#productos` en la landing page
- No crear rutas nuevas fuera de la estructura institucional definida
- El grid no debe reemplazar otras secciones existentes (Hero, Ecosistema general, Servicios, Filosofía, etc.)

### 4.7.2. Enlaces cruzados

| Desde | Hacia | Justificación |
|---|---|---|
| Navbar → Moderno Pay | `https://pay.moderno.com.ar` | Autoridad comercial, fuera del grid |
| Grid card → subdominio | `https://subdominio.moderno.com.ar` | Acceso funcional al producto |
| Grid secondary → factory (pending) | `https://factory.moderno.com.ar` (cuando exista) | Soluciones de fábrica, no products grid actual |
| Landing → grid de productos | Sección "Productos" en navegación | Punto de entrada institucional |

### 4.7.3. Comportamiento en diferentes páginas

- **Home (`/` / `#inicio`)**: Grid puede aparecer secciones abajo o en área dedicada
- **Landing completa**: Grid en sección "Productos" institucional
- **Otros subpaths**: No debería aparecer grid a menos que sea rediseño específico

---

## 4.8. Actualización del catálogo (workflow)

### 4.8.1. Cuándo actualizar

1. Cuando `packages/config/products.ts` es modificado por el equipo de productos (nuevo producto, estado cambiado, descripción actualizada)
2. Cuando se completa la verificación de un producto "pending" (Academia Online, Air Gesture, etc.)
3. Cuando hay autorización expresa para PRIVATE BETA o desarrollo avanzado
4. **No** actualizar por: suposiciones, presión comercial sin documentación, cambios aislados en una sola fuente sin consenso

### 4.8.2. Procedimiento de actualización

```typescript
// Pseudocódigo del workflow

1. Team de productos modifica products.ts
   ↓
2. Compilar cambios (build)
   ↓
3. Ejecutar script devalidación:
   - Verificar que isActiveByDefault sea coherente
   - Verificar que todas las IDs tengan subdominio definido
   - Verificar que no haya descripciones vacías oplaceholder
   ↓
4. Revisión por equipo de arquitectura (esto documento)
   - Aplicar MATRIZ_PUBLICACION_PRODUCTOS.md
   - Confirmar clasificación Zona 1 / Zona 2 / Excluido
   ↓
5. Si clasificación cambió: los componentes se actualizarán 
   automáticamente al recargar (fuente única)
   ↓
6. Notificar a stakeholders si hay cambios en productos públicos
   o nuevas autorizaciones de publicación
```

### 4.8.2. Consecuencias esperadas

| Cambio en products.ts | Efecto en componentes |
|---|---|
| `isActiveByDefault: false` añadido a un producto | Card removido del grid automáticamente al recargar |
| Estado cambiado de UNAVAILABLE a AVAILABLE | Card migrado de excluido → Zona 2 → Zona 1 (si pasa las 4 dimensiones) |
| Nueva autorización para PRIVATE BETA | Card migrado a Zona 2 con badge "Private Beta" (si hay autorización expresa) |
| Descripción actualizada | Card actualizado con nuevo texto (sin cambiar clasificación) |
| Nuevo producto añadido | Incluido en filtrado inicial; clasificación depende de 4 dimensiones |

**Nunca modificar manualmente el componente o el grid para "forzar" un producto a aparecer.** La arquitectura debe comportarse automáticamente sobre la fuente canónica.

---

## 4.9. Validación de destinos (workflow técnico)

### 4.9.1. Checklist antes de fijar cualquier CTA

| # | Verificación | Estado requerido |
|---|---|---|
| 1 | El subdominio `subdominio.moderno.com.ar` responde HTTP/HTTPS | ✅ Sí / ❌ No |
| 2 | El contenido del subdominio es el esperado (no error 404, mantenimiento "coming soon" sin autorizar) | ✅ Sí / ❌ No |
| 3 | El flujo de usuario: click CTA → landing producto → acción esperada (ver, contratar, etc.) | ✅ Sí / ❌ No |
| 4 | No hay redirección a URLs externas no autorizadas | ✅ Sí / ❌ No |
| 5 | No hay restricciones geográficas o de acceso que impidan visualización institucional | ✅ Sí / ❌ No |

**Si alguna verificación falla (retorna ❌):**
- Omitir CTA en el componente
- Mostrar solo badge + descripción
- Mover producto a Zona 2 como máximo
- Registrar la falla para investigación subsiguiente

### 4.9.2. Automatización sugerida

```typescript
// Pseudo-code para validación automatizada

async function validarDestinoCTA(idProducto: string): Promise<boolean> {
  const subdominio = obtenerSubdominio(idProducto);
  const url = `https://${subdominio}`;
  
  try {
    const respuesta = await fetch(url, { method: 'HEAD', timeout: 5000 });
    const esValido = respuesta.status >= 200 && respuesta.status < 400;
    
    // Verificar adicionalmente que el contenido no sea "coming soon" sin autorizar
    const cuerpo = await respuesta.text();
    const esComingSoonNoAutorizado = cuerpo.includes('Coming Soon') || cuerpo.includes('coming soon');
    
    return esValido && !esComingSoonNoAutorizado;
  } catch (error) {
    return false;
  }
}
```

**El componente debe llamar a esta validación (o equivalente) antes de renderizar el CTA activo.**

---

## 4.10. Responsividad y puntos de quiebre

### 4.9.1. Puntos de quiebre (breakpoints)

| Identificador | Width mínimo | Descripción |
|---|---|---|
| `breakpoint-mobile` | 0px | Móvil, teléfono en posición vertical |
| `breakpoint-tablet` | 768px | Tablet en posición horizontal, móvil grande |
| `breakpoint-desktop` | 1200px | Desktop, pantalla completa |

### 4.9.2. Comportamiento por breakpoint

| Breakpoint | Columns máximo | Cards máximo | Priority order (si < 6) |
|---|---|---|---|
| Mobile (<768px) | 1 column | Cards visibles = prioridad 1-2 | 1. Access 2. Play |
| Tablet (768-1199px) | 2 columns | Cards visibles = prioridad 1-4 | 1. Access 2. Play 3. Hosting 4. Mercatto |
| Desktop (≥1200px) | 3 columns | Cards visibles = prioridad 1-6 | 1. Access 2. Play 3. Hosting 4. Mercatto 5. Academia 6. [quinto/sexto] |

### 4.9.3. Comportamiento responsivo en el componente

El componente ProductGrid debe:

1. **Calcular columns dinámicamente** basándose en el ancho disponible del contenedor padre
2. **No forzar 6 cards** si hay menos productos disponibles - el grid se contrae
3. **Aplicar priority order** cuando la cantidad de cards visibles sea menor a 6
4. **No mostrar "cards vacías"** para completar el espacio - el diseño debe fluir naturalmente
5. **Aplicar overflow-hidden o wrapping** apropiado según breakpoint si la cantidad es irregular

### 4.9.4. Ejemplo de cálculo de columns

```typescript
function calcularColumns(width: number): number {
  if (width >= 1200) return 3; // desktop
  if (width >= 768) return 2;   // tablet
  return 1;                     // mobile
}
```

**Este cálculo debe ser invocado por el contenedor padre, no hardcodeado dentro de cada Card.**

---

## 4.10. Integración con Moderno Pay e ID

### 4.10.1. Posición de Moderno Pay en la arquitectura

| Rol | Ubicación en arquitectura |
|---|---|
| Autoridad comercial | Fuente de precios, planes, suscripciones — **no forma parte del grid de productos destacables** |
| Acceso de usuario | CTAs del grid nunca deben dirigir directamente a pay.moderno.com.ar (excepto si el producto ES Moderno Pay como entidad) |
| Integración con ID | La autenticación Moderno ID está integrada en los subdominios de producto (access, play, etc.), no como overlay en el grid |

### 4.10.2. CTA dual (grid + navegación)

| Ubicación | CTA | Destino |
|---|---|---|
| Grid de productos destacables | "Conocer / Acceder", "Entrar / Jugar", etc. | Subdominios funcionales (access, play, hosting, mercatto, academy) |
| Navbar principal | "Moderno Pay", "Área comercial", "Suscribirse" | `https://pay.moderno.com.ar` |
| Grid secondary (Zona 2) | Badges "En desarrollo"/"Coming Soon" | Sin CTA comercial |
| Sección "Ecosistema" (landing existente) | Grid/resumen general | Mezcla de productos, sin CTA comercial obligatoria |

**Regla:** El grid de productos destacables y Moderno Pay son caminos paralelos, no anidados. Un usuario puede acceder a ambos, pero uno no deriva del otro en la estructura de components.

---

## 4.11. Tratamiento de excepciones y edge cases

### 4.11.1. Producto con datos incompletos

Si un producto en `products.ts` le falta:
- `subdomain`: No incluir en el filtrado inicial (`isActiveByDefault` + subdominio undefined = ocultar)
- `description`: Usar descripción genérica por categoría, no dejar vacío
- `category`: Asignar categoría por defecto "otros" o investigar antes de incluir

### 4.11.2. Producto con descripción placeholder

Si `description` es "Pending description" o similar:
- No ocultar el producto automáticamente
- Mostrar con descripción genérica por categoría hasta que el equipo de productos la complete
- Registrar como tarea pendiente en el backlog de actualización de productos

### 4.11.3. Producto con isActiveByDefault ausente

Si el registro en products.ts no tiene `isActiveByDefault`:
- Tratar como `isActiveByDefault: false` por defecto (no incluir en filtrado inicial)
- Solicitar al equipo de productos que complete el campo en futura actualización

### 4.11.4. Duplicados entre fuentes

Si un mismo producto aparece con IDs diferentes en las 3 fuentes:
- Definir cuál es la "fuente canónica" (`products.ts`) y usar esa ID
- Los demás registros convertirse en referencias cruzadas, no fuentes primarias
- Documentar el mapeo de duplicados para futuras actualizaciones

---

## 4.12. Registros de auditoría y decisiones pendientes

Esta arquitectura documenta las decisiones tomadas en la Fase 1-3 del PROMPT 14. Las siguientes decisiones permanecen abiertas y requieren validación adicional:

| Pendiente | Productos afectados | Próximo paso |
|---|---|---|
| Verificación Academia Online | Academia Online | Validar despliegue real; definir estado publicación (C) |
| Rol Moderno Pay en grid | Moderno Pay | Confirmar: fuera del grid o producto destacado adicional |
| Autorización PRIVATE BETA | Moderno Style & Tech | Si hay circuito privado real → Zona 2 badge; si no → excluir |
| Investigación 1 sola fuente | Air Gesture, Soporte ML, WaTicket CRM, Moderno Weather | Investigar dominio real, estado, autorización antes de clasificar |
| Catálogo definitivo | Todos los 23 productos identificados | Clasificación final después de validar las 4 dimensiones |

**Estos pendientes no deben impedir que el grid muestre inmediatamente los productos con clasificación definitiva (Access, Play, Hosting, Mercatto - todos con combinación AVAILABLE + operativo + publicable + CTA-autorizada).**

---

## 4.13. Restricciones técnicas absolutas

| Restricción | Justificación |
|---|---|
| No modificar `packages/config/products.ts` desde el componente | La arquitectura lee la fuente; no debe escribirla ni forzarla |
| No mantener segunda fuente de verdad dentro del componente | Usar exclusivamente `products.ts` como source of truth para datos |
| No inventar íconos ni imágenes que no estén en la fuente o sistema UI | Usar íconos genéricos por categoría si no hay imagen real |
| No forzar clasificación de productos "pending" | Los pending permanecen fuera del grid hasta validación completa |
| No cambiar destinos CTA sin validación de 5 puntos (sección 4.9.1) | Seguridad y consistencia de destinos |
| Mantener Academia Online fuera del grid definitivo | Hasta verificar despliegue y funcionamiento real |
| Mantener Moderno Pay fuera del grid de cartas destacables | Es autoridad comercial, acceso desde navbar institucional |

**Todas las violaciones a estas restricciones invalidan la arquitectura y requieren re-documentación.**

---

## Firma de validación

Esta arquitectura de Product Grid ha sido construida sobre:
- `INVENTARIO_COMPLETO_PRODUCTOS.md` (catálogo exhaustivo de 23 productos/códigos)
- `MATRIZ_PUBLICACION_PRODUCTOS.md` (política de 4 dimensiones de publicación)

**Sin modificar código, feature flags, estados comerciales, configuraciones DNS, ni crear imágenes/funcionalidades ficticias.**

Las clasificaciones definitivas aplican inmediatamente a:
- ✅ Moderno Access (Zona 1, CTA activa)
- ✅ Moderno Play (Zona 1, CTA activa)
- ✅ Hosting Premium (Zona 1, CTA activa)
- ✅ Mercatto (Zona 1, CTA activa)

Los siguientes permanecen en "pending" y NO deben aparecer en grid hasta validación:
- ⚠️ Academia Online (pendiente verificación despliegue)
- ⚠️ Moderno Style & Tech (pending autorización PRIVATE BETA)
- ⚠️ Air Gesture, Soporte ML, WaTicket CRM, Moderno Weather (investigación requerida)
- ⚠️ Nova Home, Diffusion, FaceSwap AI, Cinema, Voice (Zona 2 como máximo con badge informativo, SIN CTA)

Al finalizar, presentar los cinco archivos, contradicciones encontradas y propuesta definitiva de clasificación.

---
---

## PROXIMOS PASOS (después de esta arquitectura)

1. **Implementar componente ProductGrid** leyendo `packages/config/products.ts` como source of truth
2. **Validar cada CTA y su destino** usando el checklist de 5 puntos (sección 4.9.1)
3. **Integrar el grid con la landing institucional** de moderno.com.ar en la sección "Productos"
4. **Ejecutar pruebas responsive** (mobile 1col, tablet 2cols, desktop 3cols) y funcionales (CTA destinations)
5. **Revalidar productos pending** (Academia Online, Style & Tech, y los de 1 sola fuente) antes de incluirlos
6. **Recién entonces**, si la implementación exitosa, documentar y avanzar con Moderno Factory y su posible grid diferenciador

**No implementar todavía.** Esta es la arquitectura técnica y de datos. La implementación de componentes viene en etapas subsiguientes con los equipos de desarrollo, respetando siempre la fuente canónica y la política de 4 dimensiones.

---
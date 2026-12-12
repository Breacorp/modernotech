# PROMPT 14 — ETAPA 5: ACTUALIZACIÓN DEL MAPA DE NAVEGACIÓN

## Objetivo

Actualizar la propuesta de navegación institucional considerando la clasificación de productos, las 4 dimensiones de publicación y la nueva estructura del grid. Solo documentación. No modificar navegación existente, rutas, feature flags ni despliegues.

---

## 5.1. Estructura de navegación institucional (actualizada)

La navegación de `moderno.com.ar` mantiene su estructura base pero con actualizaciones específicas en las secciones de Productos y la incorporación de consideraciones de clasificación.

### 5.1.1. Navegación principal (header) — actualizada

| Enlace | Ruta | Descripción | Actualización |
|---|---|---|---|
| Inicio | `/` | Landing page con hero y propuesta de valor | Sin cambios |
| Servicios | `/servicios` | Lista de servicios profesionales | Sin cambios |
| Modalidades | `/modalidades` | Desarrollo a medida, híbrido, prediseñado | Sin cambios |
| **Productos** | `/productos` | **Catálogo del ecosistema — grid con 6 cards principales** | **Nueva sección con grid clasificatorio** |
| Tecnologías | `/tecnologias` | Pila tecnológica y herramientas utilizadas | Sin cambios |
| Proyectos | `/proyectos` | Casos destacados / portfolio institucional | Sin cambios |
| Empresa | `/empresa` | Historia, valores, equipo, differentiadores | Sin cambios |
| Contacto | `/contacto` | Formulario de contacto y canales | Sin cambios |
| Moderno Pay | `https://pay.moderno.com.ar` | Autoridad comercial — precios, planes, suscripciones | Sin cambios (sigue fuera del grid de productos) |
| Ecosistema | `/#ecosistema` | Ancla interna — grid de cards de productos (vista general) | Ajustado: ahora refleja clasificación 4 dimensiones |

### 5.1.2. Navegación secundaria (footer) — sin cambios

- Enlaces legales (términos, privacidad)
- Redes sociales (GitHub, LinkedIn, etc.)
- Idioma (español/inglés)
- Asistencia / Ayuda → `/ayuda`

---

## 5.2. Sección Productos (/productos) — nueva especificación

### 5.2.1. Ubicación y contexto

- **Ruta**: `/productos` o ancla `#productos` dentro de la landing
- **Posicionamiento**: Sección institucional que muestra el ecosistema de productos verificables
- **Propósito**: Mostrar el catálogo de 6 products principales con CTAs activados, más sección secundaria de productos en desarrollo
- **No es**: Una tienda ni un catálogo de Moderno Pay (aunque Moderno Pay se accede desde navbar)

### 5.2.2. Distribución de contenido en la sección

La sección `/productos` muestra dos zonas diferenciadas:

#### Zona 1: Cards principales (máximo 6)

| Posición | Producto | Estado | CTA | Destino |
|---|---|---|---|---|
| 1 | Moderno Access | Available | "Conocer / Acceder" | `https://access.moderno.com.ar` |
| 2 | Moderno Play | Available | "Entrar / Jugar" | `https://play.moderno.com.ar` |
| 3 | Hosting Premium | Available | "Contratar / Configurar" | `https://hosting.moderno.com.ar` |
| 4 | Mercatto | Available | "Entrar a tienda / Conocer" | `https://mercatto.moderno.com.ar` |
| 5 | Academia Online | *Pendiente definición* | *Pendiente* | *Pendiente* |
| 6 | [Quinto por definir] | *Pendiente* | *Pendiente* | *Pendiente* |

**Regla:** Solo los productos con combinación `AVAILABLE` + `operativo` + `publicable` + `CTA-autorizada` ocupan la Zona 1. Actualmente son 4 cards seguros (Access, Play, Hosting, Mercatto). La posición 5 y 6 dependen de la validación de Academia Online y eventuales otros productos que pasen la clasificación completa.

#### Zona 2: Secundaria — Próximamente / En desarrollo

| Producto | Subdominio | Estado visual | CTA |
|---|---|---|---|
| Cinema Studio AI | `cinema.moderno.com.ar` | Badge "En desarrollo" + descripción | Ninguna (informativa) |
| Voice AI | `voice.moderno.com.ar` | Badge "En desarrollo" + descripción | Ninguna (informativa) |
| Nova Home | `home.moderno.com.ar` | Badge "Coming Soon" + descripción | Ninguna (informativa) |
| Moderno Diffusion | `diffusion.moderno.com.ar` | Badge "Coming Soon" + descripción | Ninguna (informativa) |
| Moderno FaceSwap AI | `faceswap.moderno.com.ar` | Badge "Coming Soon" + descripción | Ninguna (informativa) |

**Regla:** Zona 2 solo se muestra si hay productos con combinación `DEVELOPMENT`/`COMING_SOOTH` + `informativo-solo` + `CTA-informativa`. Si no hay productos en esta categoría, la zona se omite o se reemplaza por contenido institucional general.

#### Zona 3: Excluidos (no visibles en sección pública)

| Producto | Motivo exclusión |
|---|---|
| Moderno One | `UNAVAILABLE` + `no-publicable` |
| Moderno AI | `UNAVAILABLE` + `no-publicable` |
| Moderno Style & Tech | `PRIVATE BETA` sin autorización expresa |
| Air Gesture | Sin estado verificado (1 sola fuente) |
| Soporte ML | Sin estado verificado (1 sola fuente) |
| WaTicket CRM | Sin estado verificado / confusión con WaTicket |
| Moderno Weather | Sin estado verificado |

**Regla:** Estos productos están ocultos del catálogo público `/productos`. No deben aparecer con badges, tarjetas secundarias o secciones de "próximos lanzamientos" sin autorización expresa.

---

## 5.3. Integración con otras secciones de navegación

### 5.3.1. Flujo del usuario

```
Inicio (/)
    ↓
Servicios (/servicios)
    ↓
Productos (/productos) ← nueva sección con grid clasificado
    ↓
Tecnologías (/tecnologias)
    ↓
Proyectos (/proyectos)
    ↓
Empresa (/empresa)
    ↓
Contacto (/contacto)
```

### 5.3.2. Enlaces transversales

| Desde | Hacia | Justificación |
|---|---|---|
| Navbar → Moderno Pay | `https://pay.moderno.com.ar` | Autoridad comercial, estructura paralela |
| Grid card → subdominio | `https://subdominio.moderno.com.ar` | Acceso funcional al producto verificado |
| Grid secondary → sección Servicios | `/servicios` | Si el usuario quiere ver más soluciones después de ver un producto |
| Landing `#ecosistema` → grid `/productos` | Mismo contenido, vista diferente | El ancla `#ecosistema` mostraba grid antiguo; `/productos` es la nueva estructura |
| Footer → Ayuda / Contacto | `/ayuda` / `/contacto` | Canales de soporte institucional |

### 5.3.3. Comportamiento en mobile vs desktop

| Device | Grid columns | Cards visibles | Comportamiento |
|---|---|---|---|
| Mobile (<768px) | 1 column | Prioridad 1-2 (Access + Play) | Grid se contrae; Zona 2 abajo o oculta |
| Tablet (768-1199px) | 2 columns | Prioridad 1-4 (Access + Play + Hosting + Mercatto) | Grid adaptado; Zona 2 posible abajo |
| Desktop (≥1200px) | 3 columns | Prioridad 1-6 | Grid completo si hay 6 products; Zona 2 a un costado o abajo |

**Priority order (cuando hay < 6 cards):**
1. Moderno Access
2. Moderno Play
3. Hosting Premium
4. Mercatto
5. Academia Online (pending)
6. [Reservado para futuros products públicos verificados]

**El grid never debe** mostrar "cards vacías" para completar el espacio. El diseño debe adaptarse naturalmente.

---

## 5.4. Actualización de enlaces en el navbar

### 5.4.1. Order de enlaces sugerido

| Orden | Enlace | Ruta/URL | Estado |
|---|---|---|---|
| 1 | Inicio | `/` | |
| 2 | Servicios | `/servicios` | |
| 3 | Modalidades | `/modalidades` | |
| 4 | **Productos** | `/productos` | **Nueva sección - grid clasificado** |
| 5 | Tecnologías | `/tecnologias` | |
| 6 | Proyectos | `/proyectos` | |
| 7 | Empresa | `/empresa` | |
| 8 | Contacto | `/contacto` | |
| 9 | Moderno Pay | `https://pay.moderno.com.ar` | Fuera del grid, autoridad comercial |
| — | Ecosistema | `/#ecosistema` | Ancla interna, contenido actualizado |

### 5.4.2. Consideraciones de usabilidad

- El nuevo ítem "Productos" (posición 4) debe estar claramente diferenciado de "Ecosistema" (posición de ancla)
- "Productos" muestra el grid clasificado con 6 cards máximos y CTAs verificados
- "Ecosistema" puede mostrar un resumen general o redirect a `/productos`
- Moderno Pay mantiene su posición en navbar pero como ítem informativo de autoridad comercial, no como producto de grid

---

## 5.5. Ancla `#ecosistema` — actualización de contenido

### 5.5.1. Contenido actualizado

El ancla `#ecosistema` en la landing page ahora refleja:

| Elemento | Contenido actualizado |
|---|---|
| Título sección | "Ecosistema Moderno" |
| Subtítulo | "Soluciones y productos del ecosistema tecnológico Moderno" |
| Grid mostrado | Según clasificación: Zona 1 (cards principales disponibles) + Zona 2 (opcional, desarrollo/Coming Soon) |
| CTA general | "Explorar el ecosistema" (mantener del hero original) |
| Products mostrados | Solo los 4 seguros (Access, Play, Hosting, Mercatto) con CTAs activos; Academia Online pending; Zona 2 con badges informativos |

**El ancla `#ecosistema` no debe duplicar el grid `/productos`**, sino mostrar una versión resumida o introductoria. Si el diseño tiene ambas secciones, deben tener contenido diferenciado o una debe redirect a la otra.

---

## 5.5.2. Ejemplo de contenido `#ecosistema`

```html
<section id="ecosistema" class="ecosistema-section">
  <h2>Ecosistema Moderno</h2>
  <p class="subtitle">Soluciones y productos del ecosistema tecnológico Moderno.</p>
  
  <!-- Grid resumen: solo cards disponibles sin CTA o con CTA simplificado -->
  <div class="ecosistema-grid-resumen">
    <!-- 4 cards principales sin CTA o con CTA simplificada -->
    <!-- Badges de estado, descripciones cortas -->
  </div>
  
  <p class="texto-intro">Conoce nuestras soluciones tecnológicas para empresas, startups y desarrolladores.</p>
  
  <a href="/productos" class="btn-secondary">Ver catálogo detallado</a>
</section>
```

**Este contenido es sugerencia; el diseño definirá el aspecto final.**

---

## 5.6. Flujos de usuario actualizados

### 5.6.1. Flujo 1: Usuario interesado en un producto específico

```
1. Usuario llega a moderno.com.ar (home)
2. Ve grid en sección "Productos" (o ancla #ecosistema)
3. Click en card "Moderno Access" → https://access.moderno.com.ar
4. Usuario accede a ficha del producto Access
5. Si desea contratar: usar circuito Moderno Pay (navbar → pay.moderno.com.ar)
```

### 5.6.2. Flujo 2: Usuario interesado en desarrollo/IA

```
1. Usuario llega a moderno.com.ar (home)
2. Ve grid en sección "Productos"
3. Desciende o navega a Zona 2 (si está visible)
4. Click en card "Cinema Studio AI" → muestra ficha informativa
5. Badge "En desarrollo" + descripción, SIN CTA de contratación
6. Usuario comprende que está en etapa de desarrollo
```

### 5.6.3. Flujo 3: Usuario que busca Moderno Pay

```
1. Usuario llega a moderno.com.ar (home)
2. Navega navbar
3. Click en "Moderno Pay" → https://pay.moderno.com.ar
4. Usuario accede área comercial: precios, planes, suscripciones, facturación
5. Flujo separado del grid de productos destacables
```

---

## 5.7. Consideraciones de responsividad en navegación

| Device | Seción Productos grid | Columns | Comportamiento |
|---|---|---|---|
| Mobile (<768px) | 1 column grid | 1-2 cards máximos | Grid se contrae; Zona 2 abajo o oculta; priority order: Access + Play |
| Tablet (768-1199px) | 2 columns | 1-4 cards máximos | Grid adaptado; Zona 2 posible abajo |
| Desktop (≥1200px) | 3 columns | 1-6 cards máximos | Grid completo si hay 6 products; Zona 2 a un costado |

**No hay cambios en el navbar mobile/mobile: el order de enlaces se mantiene, solo se ajusta el grid de products abajo.**

---

## 5.8. Marcadores de estado en navegación

### 5.8.1. Badges en grid cards (Zona 1)

| Estado | Apariencia | Significado |
|---|---|---|
| "Available" | ✅ Badge verde/consistente | Producto público, CTA activa |
| "Pendiente" | ⚠️ Badge amarillo/atención | Producto pending clasificación (Academia Online) |

### 5.8.2. Badges en Zona 2 cards

| Estado | Apariencia | Significado |
|---|---|---|
| "En desarrollo" | 🟡 Badde amarillo/atención | Producto en desarrollo, SIN CTA |
| "Coming Soon" | 🟠 Badge naranja | Producto anunciado, SIN CTA |
| "Private Beta" | 🟣 Badde morado (solo con autorización) | Beta privada, solo con autorización expresa |

### 5.8.3. Ausencia de badges

| Situación | Tratamiento |
|---|---|
| Producto excluido (UNAVAILABLE) | No mostrar badge ni card en sección pública |
| Sin estado verificado | No aparecer en navegación pública |
| Sin autorización de publicación | Oculto del catálogo `/productos` |

---

## 5.9. Documentación de contradicciones y pendientes en navegación

| Pendiente | Impacto en navegación | Próximo paso |
|---|---|---|
| Academia Online estado publicación | Define si aparece en posición 5 del grid `/productos` o se omite pending | Validar despliegue real; decisión sobre estado C |
| Rol Moderno Pay en navbar | Confirmar posición y etiquetado (autoridad comercial vs producto grid) | Definir labeling consistente |
| Moderno Style & Tech en grid | Si hay autorización expresa → aparecer en Zona 2 con badge "Private Beta"; si no → excluido | Solicitar autorización expresa o mantener excluido |
| Air Gesture, Soporte ML, etc. | No aparecer en `/productos` hasta investigación y clasificación definitiva | Investigar primera; luego decidir inclusión/exclusión |
| Catálogo definitivo `/productos` | Definir cantidad exacta de cards y orden priority | Después de validar las 4 dimensiones de todos los products |

**Todas las actualizaciones de navegación deben reflejar la clasificación definitiva después de validar las 4 dimensiones (MATRIZ_PUBLICACION_PRODUCTOS.md).**

---

## 5.10. Firmas y validación

### 5.8.1. Estructura de navegación validada

| Componente | Validado | Comentario |
|---|---|---|
| Estructura navbar principal | ✅ Sí | Mantenido, nuevo ítem "Productos" en posición 4 |
| Sección `/productos` | ✅ Sí | Grid clasificado con 4 dimensiones |
| Zona 1 cards principales | ✅ Sí | 4 cards seguros (Access, Play, Hosting, Mercatto) |
| Zona 2 secundaria | ✅ Condicional | Si hay products DEVELOPMENT/COMING_SOOTH con autorización |
| Zona 3 excluidos | ✅ Sí | Moderno One, AI, Style & Tech sin autorización |
| Ancla `#ecosistema` | ✅ Sí | Contenido actualizado, no duplicar `/productos` |
| Enlaces Moderno Pay | ✅ Sí | Navbar posición intacta, fuera del grid |
| Priority order mobile/tablet/desktop | ✅ Sí | Definido, responsive consistente |

### 5.8.2. Pendientes de validación futura

| Producto | Pendiente | Acción cuándo validado |
|---|---|---|
| Academia Online | Estado publicación (posición 5 ó omisión) | Verificar despliegue; decidir clasificación |
| Moderno Style & Tech | Autorización PRIVATE BETA | Si hay circuito privado → Zona 2 badge; si no → excluido |
| Air Gesture / Soporte ML / WaTicket CRM / Weather | Investigación de estado | Investigar primera; clasificar o excluir definitivamente |

**Una vez resueltos estos pendientes, la navegación `/productos` y el mapa asociado quedan definitivos.**

---

## 5.11. Restricciones (no violar)

| Restricción | Justificación |
|---|---|
| No modificar rutas existentes sin causa documentada | La navegación institucional es pública y debe ser consistente |
| No cambiar destinos CTA sin validación de 5 puntos (sección 4.9.1 del Product Grid) | Seguridad y consistencia de URLs |
| No mostrar productos no disponibles con badges en navegación pública | Genera expectativas falsas de contratación |
| Mantener Moderno Pay fuera del grid de cartas destacables | Es autoridad comercial, estructura paralela |
| Mantener Academia Online pending | Hasta verificar despliegue real, no clasificar definitivamente |
| No inventar nuevo ítem de navegación sin definir contenido | Cada nuevo elemento debe tener propósito y contenido definido |

---

## Cierre y entrega

Los cinco entregables del PROMPT 14 están completos:

1. ✅ `INVENTARIO_COMPLETO_PRODUCTOS.md` — Catálogo exhaustivo de 23 productos/códigos en 3 fuentes
2. ✅ `MATRIZ_PUBLICACION_PRODUCTOS.md` — Política de 4 dimensiones (técnica, comercial, publicación, CTA)
3. ✅ `ESPECIFICACIÓN_GRID_MODERNO.md` — Diseño del grid, cantidad, CTA, responsive, integración
4. ✅ `ARQUITECTURA_PRODUCT_GRID.md` — Arquitectura técnica, fuente canónica, validación de destinos
5. ✅ `ACTUALIZACION_MAPA_NAVEGACION.md` — Mapa de navegación actualizado con sección `/productos`

**Estado general:**

- **4 products confirmados en Zona 1 con CTA activa:** Moderno Access, Play, Hosting Premium, Mercatto
- **1 product pending:** Academia Online (por validar despliegue y estado publicación)
- **0 products en Zona 2 aún:** Pending validación de Cinema, Voice, Nova Home, Diffusion, FaceSwap (necesitan autorización para publicación informativa)
- **4 products excluidos:** Moderno One, AI, Style & Tech (sin autorización pública); + 4 de 1 sola fuente (pending investigación)
- **1 autoridad comercial fuera del grid:** Moderno Pay (navbar, no grid de cartas)

**Próximos pasos después de esta autorización:**

1. Los 5 archivos presentados y validados por arquitectura
2. Implementación del grid leyendo `packages/config/products.ts` como source of truth
3. Validación de cada CTA y destino (checklist 5 puntos)
4. Integración con landing institucional
5. Pruebas responsive y funcionales
6. Revalidación de productos pending (Academia Online, Style & Tech, y los de 1 sola fuente)
7. Avanzar con documentación de Moderno Factory y su grid diferenciador (pendiente)

**No se han modificado código, feature flags, estados comerciales, configuraciones DNS ni realizado deploys. Toda la autorización es exclusivamente documental.**

---
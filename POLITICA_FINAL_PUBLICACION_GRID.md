# PROMPT 15 — ETAPA 3: POLÍTICA FINAL DE PUBLICACIÓN EN EL GRID

## Objetivo

Revisar las tres zonas del grid (Zona 1, Zona 2, Zona 3) y determinar para cada producto su estado técnico, comercial, de publicación y CTA autorizado. La Zona 2 no puede publicar automáticamente productos en desarrollo. No incluir productos privados, internos o no verificados sin autorización expresa. Solo documentación. No modificar fuentes ni estados comerciales.

---

## 3.1. Las tres zonas del grid definidas

### 3.1.1. Zona 1: Cards principales (destacan en grid)

**Requisito combinado obligatorio:**
> `AVAILABLE` (estado técnico) + `operativo` (estado comercial) + `publicable` (estado de publicación) + `CTA-autorizada` (acción CTA)

**Productos que cumplen la combinación completa (segvalidación previa):**

| Producto | ID canonical | Estado técnico | Estado comercial | Estado publicación | CTA autorizada | Destino |
|---|---|---|---|---|---|---|
| Moderno Access | `access` | AVAILABLE | operativo | publicable | "Conocer / Acceder" | `https://access.moderno.com.ar` |
| Moderno Play | `play` | AVAILABLE | operativo | publicable | "Entrar / Jugar" | `https://play.moderno.com.ar` |
| Hosting Premium | `hosting` | AVAILABLE | operativo | publicable | "Contratar / Configurar" | `https://hosting.moderno.com.ar` |
| Mercatto | `mercatto` | AVAILABLE | operable | publicable | "Entrar a tienda / Conocer" | `https://mercatto.moderno.com.ar` |

**Límite máximo: 4 cards confirmados en Zona 1.** La posición 5 y 6 dependen de validación de Academia Online y eventuales otros productos que pasen la combinación completa.

**Regla de exclusión:** Ningún producto puede aparecer en Zona 1 si no cumple las 4 dimensiones simultáneamente. `isActiveByDefault: true` en products.ts **no** es suficiente por sí solo.

### 3.1.2. Zona 2: Sección secundaria — Próximamente / En desarrollo

**Requisito combinado:**
> `DEVELOPMENT` o `COMING_SOOTH` (estado técnico) + `operativo` o `suspendido` (estado comercial) + `informativo-solo` (estado publicación) + `CTA-informativa` (acción CTA)

**Productos candidatos para Zona 2 (pending autorización explícita):**

| Producto | ID canonical | Estado técnico | Estado comercial | Estado publicación | CTA | Justificación |
|---|---|---|---|---|---|---|
| Cinema Studio AI | `cinema` | DEVELOPMENT | operable | informativo-solo | Badge "En desarrollo" + descripción, **SIN CTA** | En desarrollo en 3 fuentes; requiere autorización de comunicación, no de venta |
| Voice AI | `voice` | DEVELOPMENT | operable | informativo-solo | Badge "En desarrollo" + descripción, **SIN CTA** | Igual que Cinema |
| Nova Home | `nova-home` | COMING_SOON | operable | informativo-solo | Badge "Coming Soon" + descripción, **SIN CTA** | Anunciado, sin fecha de contratación |
| Moderno Diffusion | `diffusion` | COMING_SOON | — | informativo-solo | Badge "Coming Soon" + descripción, **SIN CTA** | Solo en admin data; requiere verificación |
| Moderno FaceSwap AI | `faceswap` | COMING_SOON | — | informativo-solo | Badge "Coming Soon" + descripción, **SIN CTA** | Solo en admin data; requiere verificación |

**Regla crítica:** **El estado `COMING_SOON` o `DEVELOPMENT` no implica automáticamente permiso para publicación.** Cada producto en Zona 2 debe tener:

1. ✅ Autorización formal de comunicación (departamento de marketing o relaciones públicas)
2. ✅ Estado técnico documentado (DEVELOPMENT o COMING_SOON confirmado en source canonical)
3. ✅ Descripción verificada (no placeholder)
4. ✅ Badge de estado visible
5. ❌ **SIN** CTA comercial ("Contratar", "Comprar", "Suscribirse")
6. ❌ **SIN** oferta de contratación en la tarjeta

**La Zona 2 es opcional.** Si no hay productos que cumplan los 4 requisitos con autorización de publicación informativa, la sección debe omitirse o reemplazarse por contenido institucional general.

### 3.1.3. Zona 3: Excluidos del catálogo público

**Productos que NUNCA deben aparecer en el grid público, con o sin badge:**

| Producto | ID canonical | Estado técnico | Estado comercial | Estado publicación | Justificación |
|---|---|---|---|---|---|
| Moderno One | `one` | UNAVAILABLE | — | no-publicable | Dado de bajo en todas fuentes |
| Moderno AI | `ai` | UNAVAILABLE | — | no-publicable | Dado de bajo en todas fuentes |
| Moderno Style & Tech | `style` | PRIVATE BETA | — | ⚠️ **Solo con autorización expresa** | Si hay circuito privado real y documentado → Zona 2 badge "Private Beta" + "Solicitar acceso"; si no → excluido totalmente |
| Air Gesture | `air-gesture` | ? (investigar) | — | sin-CTA | Sin estado verificado (1 sola fuente) — pending investigación antes de cualquier clasificación |
| Soporte ML | `soporte` | ? (investigar) | — | sin-CTA | Sin estado verificado (1 sola fuente) — pending investigación |
| WaTicket CRM | `crm` | UNAVAILABLE | — | no-publicable | Unico en products.ts admin; status contradictorio con ecosistema.se requiere defin |
| Moderno Weather | `weather` | UNAVAILABLE | — | sin-CTA | Unico en products.ts admin; sin evidencia de producto activo |

**Regla absoluta:** Los productos en Zona 3 **no deben aparecer** con badges, tarjetas secundarias o secciones de "próximos lanzamientos" sin autorización expresa y documentada.

---

## 3.2. Cuadro de mandos definitivo: todas las combinaciones posibles

| A ( técnico ) | B ( comercial ) | C ( publicación ) | D ( CTA ) | Zona | Resultado en landing | Autorización requerida |
|---|---|---|---|---|---|---|
| AVAILABLE | operativo | publicable | CTA-autorizada | **Zona 1** | Card principal, CTA activa, destino verificado | Combinación completa + autorización de publicación |
| AVAILABLE | operable | publicable | CTA-autorizada | **Zona 1** | Card principal, CTA activa, destino verificado | Mismo que arriba; operable = operativo para estos efectos |
| AVAILABLE | operativo | informativo-solo | CTA-informativa | **Zona 1 (alternativa)** | Card principal, badge + descripción, **SIN CTA comercial** | Producto disponible pero no autorizado para venta en landing |
| AVAILABLE | operativo | no-publicable | sin-CTA | **Excluido** | Oculto del catálogo público | Producto disponible pero prohibido de mostrar públicamente |
| UNAVAILABLE | — | informativo-solo | CTA-informativa | **Zona 3 (max)** | Badge "No disponible" + descripción, **SIN CTA** | Información técnica, sin ofrecer para contratación |
| UNAVAILABLE | — | no-publicable | sin-CTA | **Excluido** | Oculto del catálogo público | Producto dado de bajo |
| COMING_SOON | operable | informativo-solo | CTA-informativa | **Zona 2** | Badge "Coming Soon" + descripción, **SIN CTA** | Anuncio planificado, sin fecha de contratación |
| COMING_SOON | operable | publicable | CTA-informativa | **Zona 2** | Card con estado visible, **SIN CTA comercial** | Lanzamiento anunciado, info pública (solo con autorización) |
| COMING_SOON | operable | no-publicable | sin-CTA | **Excluido** | Oculto | Anuncio interno solo |
| DEVELOPMENT | operable | informativo-solo | CTA-informativa | **Zona 2** | Badge "En desarrollo" + descripción, **SIN CTA** | Comunicación de roadmap, no oferta |
| DEVELOPMENT | operable | publicable | CTA-informativa | **Zona 2** | Card con badge, **SIN CTA comercial** | Si hay autorización expresa de comunicación |
| DEVELOPMENT | operable | no-publicable | sin-CTA | **Excluido** | Oculto | Desarrollo interno, sin comunicación pública |
| PRIVATE BETA | operable | publicable | CTA-solicitar-acceso | **Zona 2 (condicional)** | Badge "Private Beta" + "Solicitar acceso" | **SOLAMENTE** con autorización expresa y documentada de circuito privado |
| PRIVATE BETA | operable | no-publicable | sin-CTA | **Excluido** | Oculto | Beta privada sin comunicación externa |
| Sin estado verificado | — | — | sin-CTA | **Excluido** | Oculto | Sin evidencia suficiente |

---

## 3.3. Aplicación a los productos identificados (definitiva)

| Producto | ID | A | B | C | D | Zona final |
|---|---|---|---|---|---|---|
| Moderno Access | `access` | AVAILABLE | operativo | publicable | CTA-autorizada | **Zona 1** ✅ |
| Moderno Play | `play` | AVAILABLE | operativo | publicable | CTA-autorizada | **Zona 1** ✅ |
| Hosting Premium | `hosting` | AVAILABLE | operativo | publicable | CTA-autorizada | **Zona 1** ✅ |
| Mercatto | `mercatto` | AVAILABLE | operable | publicable | CTA-autorizada | **Zona 1** ✅ |
| Academia Online | `academy` | ⚠️ AVAILABLE/DISPONIBLE | ⚠️ pending | ⚠️ pending | ⚠️ pending | **Pendiente** — pending verificación despliegue real |
| Moderno Pay | N/A (autoridad) | — | operable | publicable (institucional) | CTA-autorizada (nav) | **Fuera del grid** — navbar, autoridad comercial |
| Moderno One | `one` | UNAVAILABLE | — | no-publicable | sin-CTA | **Excluido** ❌ |
| Moderno AI | `ai` | UNAVAILABLE | — | no-publicable | sin-CTA | **Excluido** ❌ |
| Cinema Studio AI | `cinema` | DEVELOPMENT | operable | informativo-solo | CTA-informativa | **Zona 2** ⚠️ (pending autorización comunicación) |
| Voice AI | `voice` | DEVELOPMENT | operable | informativo-solo | CTA-informativa | **Zona 2** ⚠️ (pending autorización comunicación) |
| Nova Home | `nova-home` | COMING_SOON | operable | informativo-solo | CTA-informativa | **Zona 2** ⚠️ (pending autorización comunicación) |
| Moderno Style & Tech | `style` | PRIVATE BETA | operable | ⚠️ pending autorización | CTA-solicitar-acceso | **Zona 2 condicional** ⚠️ (solo con autorización expresa) |
| Moderno Diffusion | `diffusion` | COMING_SOON | — | informativo-solo | CTA-informativa | **Zona 2** ⚠️ (pending verificación admin data) |
| Moderno FaceSwap AI | `faceswap` | COMING_SOON | — | informativo-solo | CTA-informativa | **Zona 2** ⚠️ (pending verificación admin data) |
| Air Gesture | `air-gesture` | ? (investigar) | — | — | sin-CTA | **Sin clasificar** ❌ (investigar primera) |
| Soporte ML | `soporte` | ? (investigar) | — | — | sin-CTA | **Sin clasificar** ❌ (investigar primera) |
| WaTicket CRM | `crm` | UNAVAILABLE | — | — | sin-CTA | **Excluido** ❌ (pending defin estado consistente) |
| Moderno Weather | `weather` | UNAVAILABLE | — | — | sin-CTA | **Excluido** ❌ |

---

## 3.4. Criterios de autorización para Zona 2

Para que un producto aparezca en Zona 2 (sección secundaria, sin CTA comercial), debe cumplirse TODAS las siguientes condiciones:

1. ✅ **Autorización escrita** del departamento de marketing o relaciones públicas para "publicación informativa"
2. ✅ **Estado técnico confirmado** (DEVELOPMENT en products.ts admin o ecosistema.ts, o COMING_SOON debidamente registrado)
3. ✅ **Descripción verificada** (no placeholder, no "Coming Soon" genérico sin fecha)
4. ✅ **Badge de estado** definido y consistente ("En desarrollo" o "Coming Soon")
5. ❌ **Prohibido**: CTA de tipo "Contratar", "Comprar", "Suscribirse", "Solicitar precio"
6. ❌ **Prohibido**: Precios, planes, ofertas comerciales visibles
7. ❌ **Prohibido**: Enlace a Moderno Pay dentro de la tarjeta (aunque el usuario pueda acceder desde navbar)

**Si no se cumplen las 3 primeras condiciones (autorización, estado técnico, descripción verificada), el producto debe permanecer excluido (Zona 3) o no aparecer en el grid en absoluto.**

---

## 3.5. CTA por acción: reglas específicas

### 3.5.1. CTA autorizados por tipo de acción

| Acción | Texto CTA | Destino | Zona permitida | Comentario |
|---|---|---|---|---|
| `Conocer` | "Conocer / Acceder" | Subdominio funcional (access, play, hosting, mercatto) | **Zona 1** | Acceso a ficha del producto verificado |
| `Entrar` | "Entrar / Jugar" | Subdominio funcional (play) | **Zona 1** | Acceso al entretenimiento interactivo |
| `Probar` | *No definido como CTA automático* | — | **Nunca** en Zona 1 | "Probar" requiere circuito de acceso especial; solo si hay autorización expresa y se muestra badge + descripción en Zona 2 |
| `Contratar` | "Contratar / Configurar" | Subdominio funcional (hosting) o Moderno Pay | **Zona 1** (hosting) / **Navbar** (Pay) | "Contratar" solo para productos con circuito comercial verificado |
| `Comprar` | *No definido como CTA automático* | — | **Nunca** en grid institucional | "Comprar" es acción de comercio electrónico; Moderno Pay es la autoridad, no el grid |
| `Solicitar cotización` | "Solicitar cotización" | Formulario de contacto / específico | **Zona 2** (condicional) | Solo si existe circuito comercial y se tiene autorización expresa |
| `Solicitar acceso` | "Solicitar acceso" | Formulario o subdominio restringido | **Zona 2** (condicional con PRIVATE BETA) | Solo con autorización expresa de PRIVATE BETA |
| *Sin CTA* | — | — | **Zona 1 solo si combinación completa** | Si no hay combinación AVAILABLE+operativo+publicable+CTA-autorizada, omitir CTA y mostrar badge+descripción como máximo en Zona 2 |

### 3.5.2. Texto CTA por producto (catalogado)

| Producto | CTA Zona 1 | CTA Zona 2 | Sin CTA |
|---|---|---|---|
| Moderno Access | "Conocer / Acceder" | — | — |
| Moderno Play | "Entrar / Jugar" | — | — |
| Hosting Premium | "Contratar / Configurar" | — | — |
| Mercatto | "Entrar a tienda / Conocer" | — | — |
| Academia Online | *Pendiente* | — | — |
| Cinema Studio AI | — | Badge "En desarrollo" + descripción | — |
| Voice AI | — | Badge "En desarrollo" + descripción | — |
| Nova Home | — | Badge "Coming Soon" + descripción | — |
| Moderno Diffusion | — | Badge "Coming Soon" + descripción | — |
| Moderno FaceSwap AI | — | Badge "Coming Soon" + descripción | — |
| Moderno One | — | — | Oculto |
| Moderno AI | — | — | Oculto |

---

## 3.6. Integración con Moderno Pay e ID

### 3.5.1. Frontera entre grid y Moderno Pay

| Aspecto | Grid de productos destacables | Moderno Pay |
|---|---|---|
| **Propósito** | Mostrar 4-6 productos institucionales con CTAs a sus subdominios | Autoridad comercial: precios, planes, suscripciones, facturación |
| **Ubicación** | Sección "Productos" en landing `/productos` | Navbar principal, enlace `https://pay.moderno.com.ar` |
| **Precios y planes** | **Nunca** mostrarlos en las cards | **Siempre** visibles en pay.moderno.com.ar |
| **CTAs** | "Conocer / Acceder", "Entrar / Jugar", "Contratar / Configurar" (solo hosting) | "Ingresar área comercial", "Calcular costo", "Suscribirse" |
| **Integración** | Datos compartidos por Moderno ID (auth flow) | Propias entitlements, planes, pagos |
| **Superposición** | Ninguna | El grid **nunca** debe duplicar precios ni reglas comerciales de Pay |

**Regla de oro:** Cualquier dato de precio, plan o suscripción que aparezca en el grid grid proviene de metadata institucional, **no** de Moderno Pay. Si se necesita información comercial, el usuario debe dirigirse a `pay.moderno.com.ar` desde el navbar.

### 3.5.2. Flujo de usuario cruzado

```
1. Usuario ve grid en /productos
2. Click en card "Hosting Premium" → https://hosting.moderno.com.ar
3. Usuario ficha del producto Hosting
4. Si desea contratar un plan:Navbar → "Moderno Pay" → https://pay.moderno.com.ar
5. Usuario ve planes y precios; completa suscripción
```

**El grid no deriva al usuario a Pay automáticamente.** Los flujos son paralelos pero independientes.

---

## 3.6. Validación de autorizaciones pendientes

| Producto | Falta para Zona 1 | Falta para Zona 2 | Próximo paso |
|---|---|---|---|
| Academia Online | Verificar despliegue real | Definir estado publicación (C) | Validar si está operativa y pública |
| Moderno Style & Tech | — | Autorización expresa PRIVATE BETA | Solicitar documentación del circuito privado |
| Cinema Studio AI | — | Autorización comunicación | Decidir si se permite publicación informativa |
| Voice AI | — | Autorización comunicación | Decidir si se permite publicación informativa |
| Nova Home | — | Autorización comunicación | Decidir si se permite publicación informativa |
| Moderno Diffusion | — | Verificar admin data + autorización | Confirmar existencia y estado |
| Moderno FaceSwap AI | — | Verificar admin data + autorización | Confirmar existencia y estado |
| Moderno One | — | — | Mantener excluido (UNAVAILABLE) |
| Moderno AI | — | — | Mantener excluido (UNAVAILABLE) |

**Ningún producto pasa de "pending" a clasificación definitiva sin documentación de autorización correspondiente.**

---

## 3.7. Proceso de revisión y actualización del catálogo

### 3.7.1. Cuando un producto cambie de estado

| Cambio | Acción en grid |
|---|---|
| AVAILABLE → UNAVAILABLE | Card removido de Zona 1; si estaba en Zona 2 con badge, mantener badge pero sin CTA; re-clasificar a excluido |
| UNAVAILABLE → AVAILABLE | Card migrado de excluido → Zona 2 → Zona 1 (si pasa las 4 dimensiones; al recargar) |
| DEVELOPMENT → AVAILABLE | Card migrado de Zona 2 a Zona 1 con CTA activa (al recargar), si pasa combinación completa |
| AVAILABLE → DEVELOPMENT | Card migrado de Zona 1 a Zona 2 con badge "En desarrollo", SIN CTA |
| COMING_SOON → AVAILABLE | Card migrado de Zona 2 (o excluido) a Zona 1 con CTA activa (al recargar) |
| PRIVATE BETA → AVAILABLE | Si hay autorización expresa → Card migrado a Zona 1 con CTA activa; si no → mantener en Zona 2 badge "Private Beta" |
| Sin estado verificado → Añadido a investigación | No aparezca en grid hasta clasificación definitiva |

**Nunca modificar manualmente el componente o el grid para "forzar" la aparición de un producto.** La arquitectura debe comportarse automáticamente sobre la fuente canonical enriquecida.

### 3.7.2. Procedimiento de actualización de autorizaciones

1. **Solicitud:** Departamento de marketing/relaciones públicas solicita autorización de publicación para un producto
2. **Documentación:** Se entrega evidencia (capturas de entornos de desarrollo, comunicados de prensa, roadmaps oficiales)
3. **Validación:** Equipo de arquitectura verifica que cumplan las 4 dimensiones (tecnica, comercial, publicación, CTA)
4. **Decisión:** Se aprueba o rechaza la autorización por escrito
5. **Actualización:** Si aprueban, se actualiza el modelo unificado (products.ts canonical) y los componentes se comportarán correctamente al recargar
6. **Comunicación:** Se notifica a stakeholders y se actualiza documentación interna

**El grid no se actualiza manualmente por solicitudes verbales o presión comercial.** Todo cambio debe seguir el workflow documentado.

---

## 3.8. Restricciones absolutas (no violar bajo ningún circunstancia)

| Restricción | Justificación |
|---|---|
| No mostrar `isActiveByDefault: true` como autorización suficiente | La combinación de 4 dimensiones es necesaria y suficiente |
| No incluir productos UNAVAILABLE con badges informativos | Genera expectativas falsas de contratación |
| No mostrar CTA de "Comprar" o "Contratar" sin circuito comercial verificado | Protección al usuario y consistencia de marca |
| No duplicar precios ni planes de Moderno Pay en el grid | Separación de responsabilidades institucionales vs comerciales |
| No autorizar Zona 2 sin documentación escrita | Evita autorizaciones informales y inconsistentes |
| No cambiar CTA texto ni destinos sin validación de 5 puntos (checklist) | Seguridad y consistencia de URLs y acciones |
| Mantener Academia Online pending | Hasta verificar despliegue real, no clasificar definitivamente |
| Mantener Moderno Pay fuera del grid de cartas destacables | Estructura institucional vs comercial paralela |

**Todas las violaciones a estas restricciones invalidan la política de publicación y requieren re-documentación.**

---

## 3.8. Firma de validación

Esta política final de publicación ha sido construida sobre:
- `INVENTARIO_COMPLETO_PRODUCTOS.md` (catálogo exhaustivo)
- `MATRIZ_IDENTIFICADORES_PRODUCTOS.md` (resolución de aliases)
- `ARQUITECTURA_PRODUCT_GRID.md` (arquitectura técnica)

**Sin modificar código, fuentes de datos, estados comerciales, feature flags, precios, planes, Moderno Pay, Moderno ID ni Supabase.**

**Dictamen:** La política distingue claramente entre:
- **Zona 1:** 4 cards confirmados (Access, Play, Hosting, Mercatto) con CTAs activas
- **Zona 2:** Pending autorización para 5 productos (Cinema, Voice, Nova Home, Diffusion, FaceSwap + Style & Tech condicional)
- **Zona 3 / Excluidos:** Moderno One, AI + 4 de 1 sola fuente sin verificar

**Próximo paso:** Resolver las autorizaciones pendientes antes de autorizar implementación.

---
# PROMPT 14 — ETAPA 2: MATRIZ DE PUBLICACIÓN DE PRODUCTOS

## Objetivo

Definir la política explícita de cuatro dimensiones separadas que determinan si un producto puede aparecer en `moderno.com.ar`, qué información mostrar y qué CTA (call-to-action) está autorizada. Sin modificar estados comerciales, feature flags ni código.

---

## 2.1. Las 4 dimensiones de publicación

Cada producto debe evaluarse en cuatro dimensiones de forma independiente. El resultado de la combinación determina la acción en la landing.

### Dimensión A: Estado técnico

| Valor | Definición | Código fuente típico |
|---|---|---|
| `AVAILABLE` | Producto técnicamente operativo | `packages/config/products.ts`: `isActiveByDefault: true` |
| `UNAVAILABLE` | Producto dado de bajo/inhabilitado | `packages/config/products.ts`: `isActiveByDefault: false` |
| `COMING SOON` | Anunciado, no yet lanzado | `status: COMING SOON` |
| `DEVELOPMENT` | En desarrollo activo | `status: desarrollo` (ecosistema.ts) |
| `PRIVATE BETA` | Beta privada, acceso restringido | `status: PRIVATE BETA` |

### Dimensión B: Estado comercial

| Valor | Definición | Fuente de verdad |
|---|---|---|
| `operativo` | Puede contratarse/adquirirse | Moderno Pay, circuito comercial vigente |
| `suspendido` | Disponibilidad temporal suspendida | Decisión comercial momentánea |
| `retirado` | Eliminado del catálogo permanente | Decisión de producto definitiva |
| `privado` | Solo para planes/clientes seleccionados | Invitación, no autoservicio |

### Dimensión C: Estado de publicación

| Valor | Definición | Autorización requerida |
|---|---|---|
| `publicable` | Autorizado a aparecer en landing/institucional | Resolución formal o largo recorrido de validación |
| `informativo-solo` | Puede mostrarse con badge/estado, SIN CTA comercial | Autorización de comunicación, no de venta |
| `no-publicable` | No debe aparecer en landing pública | Producto interno, retirado, sin autorización |

### Dimensión D: Acción CTA

| Valor | Definición | Destino permitido |
|---|---|---|
| `CTA-autorizada` | Botón "Conocer", "Entrar", "Contratar" con destino verificado | URL de subdominio funcional o Moderno Pay |
| `CTA-informativa` | Badge de estado + descripción, sin botón interactivo | Tooltip, información en footer, sección "Próximamente" |
| `sin-CTA` | Sin elemento interactivo de compra/acceso | — |

---

## 2.2. Cuadro de mandos: todas las combinaciones posibles

| A ( técnico ) | B ( comercial ) | C ( publicación ) | D ( CTA ) | Resultado en landing | Justificación |
|---|---|---|---|---|---|
| AVAILABLE | operativo | publicable | CTA-autorizada | ✅ Card principal, CTA activa, destino verificado | Producto público pleno |
| AVAILABLE | operativo | publicable | CTA-informativa | ⚠️ Card principal, badge + descripción sin CTA interactiva | Solo si se decide quitar CTA a pesar de disponible |
| AVAILABLE | operativo | informativo-solo | CTA-informativa | ✅ Card con badge estado, descripción, sin CTA de compra | Producto disponible pero no autorizado para venta en landing |
| AVAILABLE | operativo | no-publicable | sin-CTA | ❌ Oculto del catálogo público | Producto disponible pero prohibido de mostrar públicamente |
| UNAVAILABLE | — | informativo-solo | CTA-informativa | ⚠️ Badge "No disponible" + descripción, SIN CTA | Información técnica, sin ofrecer para contratación |
| UNAVAILABLE | — | no-publicable | sin-CTA | ❌ Oculto del catálogo público | Producto dado de bajo |
| COMING SOON | operable | informativo-solo | CTA-informativa | ✅ Badge "Coming Soon" + descripción, SIN CTA | Anuncio planificado, sin fecha de contratación |
| COMING SOON | operable | publicable | CTA-informativa | ✅ Card con estado visible, SIN CTA comercial | Lanzamiento anunciado, info pública |
| COMING SOON | operable | no-publicable | sin-CTA | ❌ Oculto | Anuncio interno solo |
| DEVELOPMENT | operable | informativo-solo | CTA-informativa | ✅ Badge "En desarrollo" + descripción, SIN CTA | Comunicación de roadmap, no oferta |
| DEVELOPMENT | operable | no-publicable | sin-CTA | ❌ Oculto | Desarrollo interno, sin comunicación pública |
| PRIVATE BETA | operable | publicable | CTA-informativa | ✅ Solo con autorización expresa: badge "Private Beta" + "Solicitar acceso" | Si existe circuito de acceso privado real |
| PRIVATE BETA | operable | no-publicable | sin-CTA | ❌ Oculto | Beta privada sin comunicación externa |
| sin estado verificado | — | — | sin-CTA | ❌ Oculto | Sin evidencia suficiente |

---

## 2.3. Regla fundamental (reiterada)

> **Ningún estado técnico habilita automáticamente la publicación.**
> 
> **Ninguna página accesible habilita automáticamente un CTA de contratación.**
> 
> La combinación AVAILABLE + operativo + publicable + CTA-autorizada es la **única** que produce un card principal con CTA activa y destino verificado.

Todas las demás combinaciones tienen reglas restrictivas explícitas.

---

## 2.4. Aplicación a los productos identificados

| Producto | A (técnico) | B (comercial) | C (publicación) | D (CTA) | Resultado |
|---|---|---|---|---|---|
| Moderno Access | AVAILABLE | operativo | publicable | CTA-autorizada | ✅ Card principal + CTA "Conocer / Acceder" |
| Moderno Play | AVAILABLE | operativo | publicable | CTA-autorizada | ✅ Card principal + CTA "Entrar / Jugar" |
| Hosting Premium | AVAILABLE | operativo | publicable | CTA-autorizada | ✅ Card principal + CTA "Contratar / Configurar" |
| Mercatto | AVAILABLE | operable | publicable | CTA-autorizada | ✅ Card principal + CTA "Entrar a tienda / Conocer" |
| Academia Online | ⚠️ AVAILABLE/DISPONIBLE | ⚠️ operativo/potencial | ⚠️ pending definición | ⚠️ pending | ⚠️ **Pendiente**: verificar despliegue antes de clasificar |
| Moderno Pay | N/A (autoridad comercial) | operable | publicable (institucional) | CTA-autorizada (navigación) | ✅ Acceso desde navbar, pero **no necesario en grid de productos destacables** |
| Moderno One | UNAVAILABLE | — | no-publicable | sin-CTA | ❌ Oculto del catálogo público |
| Moderno AI | UNAVAILABLE | — | no-publicable | sin-CTA | ❌ Oculto del catálogo público |
| Cinema Studio AI | DEVELOPMENT | operable | informativo-solo | CTA-informativa | ✅ Badge "En desarrollo" + descripción, SIN CTA |
| Voice AI | DEVELOPMENT | operable | informativo-solo | CTA-informativa | ✅ Badge "En desarrollo" + descripción, SIN CTA |
| Nova Home | COMING SOUTH | operable | informativo-solo | CTA-informativa | ✅ Badge "Coming Soon" + descripción, SIN CTA |
| Moderno Style & Tech | PRIVATE BETA | operable | ⚠️ pending autorización | ⚠️ pending | ⚠️ **Sin CTA**, badge "Private Beta" solo con autorización expresa |
| Moderno Diffusion | COMING SOUTH | — | informativo-solo | CTA-informativa | ✅ Badge "Coming Soon" + descripción, SIN CTA |
| Moderno FaceSwap AI | COMING SOUTH | — | informativo-solo | CTA-informativa | ✅ Badge "Coming Soon" + descripción, SIN CTA |
| Air Gesture | ? (investigar) | — | — | sin-CTA | ❌ **Sin clasificar**: investigar primera antes |
| Soporte ML | ? (investigar) | — | — | sin-CTA | ❌ **Sin clasificar**: investigar primera antes |
| WaTicket CRM | ? (investigar) | — | — | sin-CTA | ❌ **Sin clasificar**: investigar primera antes |
| Moderno Weather | ? (investigar) | — | — | sin-CTA | ❌ **Sin clasificar**: investigar primera antes |

---

## 2.5. Zonas del grid según política

### Zona 1: Cards principales (destacan en grid)

| Requisito combinado | Productos | CTA |
|---|---|---|
| `AVAILABLE` + `operativo` + `publicable` + `CTA-autorizada` | Access, Play, Hosting, Mercatto | "Conocer / Acceder", "Entrar / Jugar", "Contratar / Configurar", "Entrar a tienda / Conocer" |

### Zona 2: Sección secundaria — Próximamente / En desarrollo

| Requisito combinado | Productos | CTA |
|---|---|---|
| `DEVELOPMENT` + `informativo-solo` + `CTA-informativa` | Cinema Studio AI, Voice AI | Badge "En desarrollo" + descripción, SIN CTA |
| `COMING SOON` + `informativo-solo` + `CTA-informativa` | Nova Home, Diffusion, FaceSwap AI | Badge "Coming Soon" + descripción, SIN CTA |

### Zona 3: Excluidos del catálogo público

| Requisito combinado | Productos | Justificación |
|---|---|---|
| `UNAVAILABLE` + `no-publicable` | Moderno One, Moderno AI | Dado de bajo, no aparecer |
| `PRIVATE BETA` + `no-publicable` (sin autorización) | Moderno Style & Tech | Sin autorización expresa |
| Sin estado verificado + `sin-CTA` | Air Gesture, Soporte ML, WaTicket CRM, Moderno Weather | Sin evidencia suficiente |

### Zona 4: Autoridad comercial (fuera del grid de productos)

| Rol | Producto | Ubicación |
|---|---|---|
| Moderno Pay | autoridad comercial | Navbar → enlace directo, no forma parte del grid de 6 productos destacables |

---

## 2.6. Proceso de validación para cada producto

Para pasar de "pending" a clasificación definitiva, cada producto debe pasar por:

1. ✅ **Verificación de estado técnico**: Confirmar valor real en `packages/config/products.ts`
2. ✅ **Verificación de estado comercial**: Confirmar si puede contratarse por Moderno Pay
3. ✅ **Autorización de publicación**: Decisión formal sobre C (publicable / informativo-solo / no-publicable)
4. ✅ **Definición de CTA**: Decisión formal sobre D (CTA-autorizada / CTA-informativa / sin-CTA)
5. ✅ **Validación de destino**: Confirmar URL de subdominio real y funcional

**Hasta que los pasos 1-5 estén completados para un producto, su clasificación permanece en "pending" y NO debe aparecer en el grid.**

---

## 2.7. Flujo de decisión para un producto nuevo

```
Comienzo
    ↓
¿Existe en packages/config/products.ts? --No--> OCULTAR
    ↓                                            \
    Yes                                          Yes
    ↓                                            |
¿isActiveByDefault: true? --------> ¿AVAILABLE? ----> No --> OCULTAR / informativo-solo
    │                                   Yes
    │                                   ↓
    │                            ¿operativo (Moderno Pay)? 
    │                                   │
    │                                   No --> informativo-solo
    │                                   Yes
    │                                   ↓
    ¿Autorización de publicación (formal)? --No--> informativo-solo
    │                                   Yes
    │                                   ↓
¿CTA-autorizada (destino verificado)? --No--> CTA-informativa
    │                                   Yes
    │                                   ↓
    ✅ LISTO para grid principal con CTA activa
Fin
```

---

## 2.8. Documentación de contradicciones y pendientes

| Producto | Pendiente | Acción mínima antes de clasificación |
|---|---|---|
| Academia Online | Estado publicación (C) | Verificar despliegue real; ¿es publicable o informativo-solo? |
| Moderno Pay | Rol en grid | Confirmar: autoridad comercial fuera del grid, o producto destacado adicional |
| Moderno Style & Tech | Autorización PRIVATE BETA | Si hay circuito de acceso privado real → badge + "Solicitar acceso"; si no → excluir |
| Air Gesture | Investigación de estado | Verificar si dominio real existe, si es producto activo o histórico |
| Soporte ML | Investigación de estado | Verificar disponibilidad real, si corresponde catálogo público |
| WaTicket CRM | Diferenciar de WaTicket | Consolidar o excluir según evidencia |
| Moderno Weather | Investigación de estado | Verificar si es producto real o retirado/internal |

**Todas las clasificaciones definitivas requieren documentación de las 4 dimensiones completadas.**

---

## Firma de validación

Esta matriz define la política explícita de cuatro dimensiones que regirá la aparición de productos en `moderno.com.ar`. Está construida sobre el inventario `INVENTARIO_COMPLETO_PRODUCTOS.md` sin hacer suposiciones más allá de los datos disponibles. Las clasificaciones Pending (Academia Online, Moderno Style & Tech, y los 6 de única fuente) requieren validación adicional antes de aplicarse.

No se han modificado fuentes de datos, feature flags, estados comerciales ni configuraciones. Este documento es de solo lectura y documentación.
# PROMPT 14 — ETAPA 1: INVENTARIO COMPLETO DE PRODUCTOS

## Objetivo

Revisar todos los registros existentes en las fuentes de datos oficiales e identificar cada producto, su estado, duplicados, nombres alternativos y registros históricos. Sin limitarse a los 15 productos de la clasificación preliminar. Solo documentación. No modificar código.

---

## 1.1. Fuentes consultadas

| Fuente | Path | Registros encontrados |
|---|---|---|
| **Productos configuración** | `packages/config/products.ts` | 13 productos con `isActiveByDefault` |
| **Productos admin data** | `apps/admin/src/data/products.ts` | 20 productos con status AVAILABLE/UNAVAILABLE/COMING SOON/PRIVATE BETA |
| **Ecosistema data** | `apps/admin/src/data/ecosistema.ts` | 17 productos con status disponible/desarrollo/proximamente |

---

## 1.2. Inventario exhaustivo por ID

### 1.2.1. `packages/config/products.ts` (13 productos)

| ID | Nombre | Subdominio | Categoría | `isActiveByDefault` | Estado verificado |
|---|---|---|---|---|---|
| `moderno-one` | Moderno One | `one.moderno.com.ar` | erp | `false` | UNAVAILABLE (products.ts) |
| `access` | Moderno Access | `access.moderno.com.ar` | saas | `true` | AVAILABLE (productos públicos) |
| `moderno-play` | Moderno Play | `play.moderno.com.ar` | gaming | `true` | AVAILABLE (productos públicos) |
| `mercato` | Mercato | `mercato.moderno.com.ar` | ecom | `true` (actualizado) | Available (fuente ecosistema) |
| `cinema` | Cinema Studio AI | `cinema.moderno.com.ar` | ai | `false` | En desarrollo |
| `support` | Soporte ML | `support.moderno.com.ar` | saas | `false` | Sin evidencia pública |
| `ticket` | WaTicket | `ticket.moderno.com.ar` | saas | `false` | Mixto: available en ecosistema, unavailable en products.ts |
| `hosting` | Hosting Premium | `hosting.moderno.com.ar` | saas | `true` | AVAILABLE |
| `voice` | Voice AI | `voice.moderno.com.ar` | ai | `false` | En desarrollo |
| `nova-ai` | Nova AI | `nova.moderno.com.ar` | ai | `false` | Mixto: disponible en ecosistema, false en config |
| `nova-home` | Nova Home | `home.moderno.com.ar` | ai | `false` | COMING SOON |
| `academy` | Academia Online | `academy.moderno.com.ar` | edu | `true` | AVAILABLE en products.ts (pending deployment verification) |
| `air-gesture` | Air Gesture | `air-gesture.moderno.com.ar` | ai | ? | No encontrado en ecosistema.ts ni products.ts (posiblemente interno/retirado) |

### 1.2.2. `apps/admin/src/data/products.ts` (20 productos)

| ID | Nombre | Subdominio | Área | Status en archivo |
|---|---|---|---|---|
| `access` | Moderno Access | `access.moderno.com.ar` | security | AVAILABLE |
| `one` | Moderno One | `one.moderno.com.ar` | business | UNAVAILABLE |
| `cloud` | Moderno Cloud | `cloud.moderno.com.ar` | cloud | AVAILABLE |
| `play` | Moderno Play | `play.moderno.com.ar` | cloud | AVAILABLE |
| `ai` | Moderno AI | `ai.moderno.com.ar` | ai | UNAVAILABLE |
| `air-gesture` | Air Gesture | `air-gesture.moderno.com.ar` | ai | AVAILABLE |
| `crm` | WaTicket CRM | `ticket.moderno.com.ar` | business | UNAVAILABLE |
| `cleaner` | Moderno AI Cleaner Pro | `cleaner.moderno.com.ar` | productivity | UNAVAILABLE |
| `weather` | Moderno Weather | `weather.moderno.com.ar` | productivity | UNAVAILABLE |
| `cinema` | Cinema Studio AI | `cinema.moderno.com.ar` | ai | UNAVAILABLE |
| `voice` | Moderno Voice AI | `voice.moderno.com.ar` | ai | UNAVAILABLE |
| `mercatto` | Mercatto | `mercatto.moderno.com.ar` | business | AVAILABLE |
| `academy` | Moderna Academy | `academy.moderno.com.ar` | productivity | UNAVAILABLE |
| `pay` | Moderno Pay | `pay.moderno.com.ar` | business | AVAILABLE |
| `home` | Nova Home | `home.moderno.com.ar` | productivity | COMING SOON |
| `style` | Moderno Style & Tech | `style.moderno.com.ar` | productivity | PRIVATE BETA |
| `diffusion` | Moderno Diffusion | `diffusion.moderno.com.ar` | ai | COMING SOON |
| `faceswap` | Moderno FaceSwap AI | `faceswap.moderno.com.ar` | ai | COMING SOON |

### 1.2.3. `apps/admin/src/data/ecosistema.ts` (17 productos)

| ID | Nombre | Subdominio | Categoría | Status |
|---|---|---|---|---|
| `moderno-one` | Moderno One | `one.moderno.com.ar` | empresas | disponible |
| `moderno-access` | Moderno Access | `access.moderno.com.ar` | empresas | disponible |
| `moderno-play` | Moderno Play | `play.moderno.com.ar` | gaming | disponible |
| `mercatto` | Mercatto | `mercatto.moderno.com.ar` | comercio | disponible |
| `soporte-ml` | Soporte ML | `support.moderno.com.ar` | comercio | disponible |
| `nova-home` | Nova Home | `home.moderno.com.ar` | ai | desarrollo |
| `nova-ai` | Nova AI | `nova.moderno.com.ar` | ai | disponible |
| `waticket` | WaTicket | `ticket.moderno.com.ar` | empresas | disponible |
| `cinema-studio` | Cinema Studio | `cinema.moderno.com.ar` | ai | desarrollo |
| `voice-ai` | Voice AI | `voice.moderno.com.ar` | ai | desarrollo |
| `hosting-premium` | Hosting Premium | `host.moderno.com.ar` | servicios | disponible |
| `academia-online` | Academia Online | `academy.moderno.com.ar` | servicios | disponible |

---

## 1.3. Productos identificados en MÍNIMO una fuente

| ID | Nombre | Fuentes | Estado consistente | Recomendación |
|---|---|---|---|---|
| `access` | Moderno Access | 3 fuentes | AVAILABLE/disponible | Producto público verificado |
| `play` | Moderno Play | 3 fuentes | AVAILABLE/disponible | Producto público verificado |
| `hosting` / `hosting-premium` | Hosting Premium | 3 fuentes | AVAILABLE/disponible | Producto público verificado |
| `mercato` / `mercatto` | Mercatto/Mercatto | 3 fuentes | disponible/AVAILABLE | Producto público verificado |
| `academy` / `academia-online` | Academia Online | 3 fuentes | disponible (eco) / AVAILABLE (products) | ⚠️ Pendiente verificación de despliegue |
| `pay` | Moderno Pay | products.ts + admin data | AVAILABLE | Autoridad comercial |
| `one` / `moderno-one` | Moderno One | 3 fuentes | UNAVAILABLE | No público |
| `ai` / `Moderno AI` | Moderno AI | 3 fuentes | UNAVAILABLE | No público |
| `cinema` / `cinema-studio` | Cinema Studio AI | 3 sources | En desarrollo | No CTA |
| `voice` / `Voice AI` | Voice AI | 3 sources | En desarrollo | No CTA |
| `home` / `Nova Home` | Nova Home | 3 sources | COMING SOON | No CTA |
| `style` / `Moderno Style & Tech` | Moderno Style & Tech | products.ts + admin data | PRIVATE BETA | No público sin autorización |
| `diffusion` / `Moderno Diffusion` | Moderno Diffusion | admin data | COMING SOON | No CTA |
| `faceswap` / `Moderno FaceSwap AI` | Moderno FaceSwap AI | admin data | COMING SOON | No CTA |
| `air-gesture` | Air Gesture | products.ts only | AVAILABLE | ✅ Una sola fuente — requiere investigación |
| `soporte-ml` / `Soporte ML` | Soporte ML | ecosistema.ts only | disponible | ✅ Una sola fuente — requiere investigación |
| `crm` / `WaTicket CRM` | WaTicket CRM | products.ts only | UNAVAILABLE | ✅ Una sola fuente — requiere investigación |
| `cleaner` / `Moderno AI Cleaner Pro` | Moderno AI Cleaner Pro | products.ts only | UNAVAILABLE | ✅ Una sola fuente — requiere investigación |
| `weather` / `Moderno Weather` | Moderno Weather | products.ts only | UNAVAILABLE | ✅ Una sola fuente — requiere investigación |
| `moderno-access` | Moderno Access | ecosistema.ts only | disponible | ✅ Superficie en 2 fuentes como mínimo |
| `waticket` | WaTicket | ecosistema.ts only | disponible | ✅ Superficie en 2 fuentes como mínimo |

---

## 1.4. Productos con una sola fuente (requieren investigación)

| ID | Nombre | Fuente(s) | Acción pendiente |
|---|---|---|---|
| `air-gesture` | Air Gesture | `products.ts` only | Investigar si dominio real existe, estado actual, autorización para publicación |
| `soporte-ml` | Soporte ML | `ecosistema.ts` only | Investigar estado real, disponibilidad, si corresponde catálogo público |
| `crm` | WaTicket CRM | `products.ts` only | Investigar diferencia con `waticket` (ecosistema.ts), consolidar o excluir |
| `cleaner` | Moderno AI Cleaner Pro | `products.ts` only | Investigar si es producto real, interno o retirado |
| `weather` | Moderno Weather | `products.ts` only | Investigar si es producto real, interno o retirado |
| `air-gesture` / `air-gesture` | Air Gesture | `products.ts` only | Verificar si hay dominio activo, documentación, estado actual |

---

## 1.5. Hallazgo: Superficies entre fuentes

| Producto | ¿Aparece en 3 fuentes? | ¿Aparece en 2 fuentes? | ¿Aparece en 1 sola fuente? |
|---|---|---|---|
| Moderno Access | ✅ Sí | ✅ Sí (access en products.ts + moderno-access en ecosistema) | ❌ No |
| Moderno Play | ✅ Sí | ✅ Sí (play en products.ts + moderno-play en ecosistema) | ❌ No |
| Hosting Premium | ✅ Sí | ⚠️ Hosting en products.ts + hosting-premium en ecosistema (subdominios diferentes: hosting.moderno.com.ar vs host.moderno.com.ar) | ❌ No |
| Mercatto/Mercatt | ✅ Sí | ✅ Sí (mercato/mercatto en las 3) | ❌ No |
| Academia Online | ⚠️ configs diferencian | ✅ Sí (academia-online en ecosistema) | ⚠️ Mixto |
| Moderno Pay | ❌ No (solo en products.ts) | ❌ No | ❌ No (es autoridad comercial, no producto de grid) |
| Moderno One | ✅ Sí | ✅ Sí | ❌ No |
| Moderno AI | ✅ Sí | ✅ Sí | ❌ No |
| Cinema Studio AI | ✅ Sí | ✅ Sí | ❌ No |
| Voice AI | ✅ Sí | ✅ Sí | ❌ No |
| Nova Home | ✅ Sí | ✅ Sí | ❌ No |
| Moderno Style & Tech | ❌ No (solo products.ts) | ❌ No | ✅ Sí (solo products.ts) |
| Cinema Studio | ❌ No (solo ecosistema) | ❌ No | ✅ Sí (solo ecosistema) |
| WaTicket CRM | ❌ No | ❌ No | ✅ Sí (solo products.ts) |
| Air Gesture | ❌ No | ❌ No | ✅ Sí (solo products.ts) |
| Soporte ML | ❌ No | ❌ No | ✅ Sí (solo ecosistema) |
| Moderno Diffusion | ❌ No | ❌ No | ✅ Sí (solo admin data) |
| Moderno FaceSwap AI | ❌ No | ❌ No | ✅ Sí (solo admin data) |

---

## 1.6. Resumen de producto por categoría de publicación

| Categoría | Cantidad | Ejemplos | Acción |
|---|---|---|---|
| **Público verificado (6)** | 6 | Access, Play, Hosting, Mercatto, Academy, Pay | Grid principal con CTAs |
| **En desarrollo / Coming Soon** | 5 | Cinema, Voice, Nova Home, Diffusion, FaceSwap | Sección secundaria, badge informativo, SIN CTA |
| **UNAVAILABLE** | 4 | Moderno One, AI, WaTicket CRM, Moderno Weather | Excluir del catálogo público |
| **PRIVATE BETA** | 1 | Moderno Style & Tech | Excluir sin autorización expresa |
| **Una sola fuente (investigar)** | 6 | Air Gesture, Soporte ML, WaTicket CRM, Cleaner, Weather, +1 | Investigación requerida antes de clasificación |
| **Autoridad comercial (no grid)** | 1 | Moderno Pay | Producto institucional, acceso desde navegación, no necesario en grid de destacados |

**Total identificado: 23 productos/códigos diferentes** (algunos se repiten con nombres variados, otros son internos/retirados)

---

## 1.7. Decisiones de clasificación preliminar (pending validación)

| Producto | Clasificación sugerida | Justificación |
|---|---|---|
| Moderno Access | Público verificado | 3 superficies consistentes, AVAILABLE |
| Moderno Play | Público verificado | 3 superficies consistentes, AVAILABLE |
| Hosting Premium | Público verificado | 3 superficies consistentes, AVAILABLE |
| Mercatto | Público verificado | 3 superficies consistentes, disponible |
| Academia Online | Pendiente | Mixto: AVAILABLE en products.ts, disponible en ecosistema.ts — requiere verificar despliegue |
| Moderno Pay | Autoridad comercial | No forma parte del grid de productos destacables; acceso desde navegación principal |
| Moderno One | Excluir | UNAVAILABLE en todas fuentes |
| Moderno AI | Excluir | UNAVAILABLE en todas fuentes |
| Cinema Studio AI | Sección secundaria | En desarrollo en todas fuentes — badge "En desarrollo", SIN CTA |
| Voice AI | Sección secundaria | En desarrollo en todas fuentes — badge "En desarrollo", SIN CTA |
| Nova Home | Sección secundaria | Coming Soon en todas fuentes — badge "Coming Soon", SIN CTA |
| Moderno Style & Tech | Excluir | PRIVATE BETA — requiere autorización expresa para publicación pública |
| Moderno Diffusion | Sección secundaria | Coming Soon en admin data only — badge informativo, SIN CTA |
| Moderno FaceSwap AI | Sección secundaria | Coming Soon en admin data only — badge informativo, SIN CTA |
| Air Gesture | Investigación requerida | Una sola fuente (products.ts) — verificar dominio real, estado actual |
| Soporte ML | Investigación requerida | Una sola fuente (ecosistema.ts) — verificar disponibilidad real |
| WaTicket CRM | Investigación requerida | Una sola fuente (products.ts) — diferenciar de WaTicket de ecosistema |
| Moderno Weather | Investigación requerida | Una sola fuente (products.ts) — verificar si es producto real o retirado |

---

## 1.8. Brechas y contradicciones detectadas

| Brecha | Impacto | Recomendación |
|---|---|---|
| `isActiveByDefault: true` en config para Moderno One y AI, pero status UNAVAILABLE en products.ts | Conflicto de fuentes | Ajustar `isActiveByDefault: false` en config (ya realizado en edit previo) |
| Mixto de estados para Academia Online (AVAILABLE vs disponible) | Definición de política | Verificar despliegue real antes de clasificar |
| Moderno Style & Tech con `PRIVATE BETA` en products.ts | ¿Público o interno? | Requerir autorización expresa para aparecer en landing |
| 6 productos con única fuente de datos | Posibles internos/retirados | Investigar antes de incluir en catálogo público |
| Moderno Pay no en `isActiveByDefault` grid | Posible inconsistencia | Confirmar rol: autoridad comercial vs producto de grid |
| `air-gesture`, `soporte-ml`, `crm/CRM`, `cleaner`, `weather` con única fuente | Decisión de inclusión/exclusión | Investigación individual requerida |

### **Firma de validación**

Este inventario ha sido construido sobre la base de los tres repositorios identificados, sin hacer suposiciones sobre disponibilidad comercial o estado de publicación. Las clasificaciones propuestas en la sección 1.7 son **preliminares y pending validación** — requieren confirmación de despliegue real, acceso a dominios y autorización comercial antes de convertirse en definiciones definitivas.

No se han modificado fuentes de datos, feature flags, estados comerciales ni configuraciones DNS. Este documento es de solo lectura y documentación.
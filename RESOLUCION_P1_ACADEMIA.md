# RESOLUCIÓN ETAPA 1 — P1: Academia Online

## Fecha
Sat Dec 12 2026

## Contexto
Auditoría independiente de la implementación landing moderno.com.ar, bloque P1 identificado en `DICTAMEN_IMPLEMENTACION.md`.

## Estado Comprobado

**Academia Online (`academy.moderno.com.ar`): estado `UNAVAILABLE`**

## Evidencias

| Fuente | Dato | Veredicto |
|---|---|---|
| `src/data/products.ts` línea 188 | `status: "UNAVAILABLE"` | Fuente técnica canónica |
| `src/data/ecosistema.ts` línea 220 | `status: "disponible"`, `ctaText: "Conocer Academia"` | Fuente de negocio/marketing (distinta autoridad) |
| `academy.moderno.com.ar` | HTTP 404 (auditoría ecosistema previa) | Sin evidencia de despliegue verificado |
| `src/components/SolucionesPrediseñadasSection.tsx` línea 63 | `estado: "available"`, `cta: "Inscribirse / Ver programa"` | Sección fábrica — muestra inconsistente con fuente técnica |
| `src/app/registro/page.tsx` línea 52 | Incluido en `freeProducts` para registro de cuentas | Flujo de onboarding, no pantalla de venta |
| `apps/admin/src/app/admin/page.tsx` línea 485 | Mostrado como `"Moderno Academy"` en panel admin | Panel de gestión interna, no pantalla pública |

## Fuentes Afectadas

1. **`src/data/products.ts`** — `PRODUCTS_REGISTRY` usa `status: "UNAVAILABLE"` como autoridad técnica canónica para `FeaturedProducts` y filtrado de catálogo.
2. **`src/data/ecosistema.ts`** — `status: "disponible"` con CTA definido. Distinta autoridad (negocio/mercado), no es fuente canónica para disponibilidad comercial en landing page.
3. **`src/components/SolucionesPrediseñadasSection.tsx`** — Muestra Academia Online con `estado: "available"` y CTA activo, lo cual contradice la fuente técnica `products.ts`.
4. **`src/app/registro/page.tsx`** — Lista `freeProducts` para registro de cuentas; este consumo no es una pantalla de venta pública.
5. **`apps/admin/src/app/admin/page.tsx`** — Panel de administración interna; no afecta experiencia de landing page pública.

## Consumidores Afectados

1. **`SolucionesPrediseñadasSection`** — Componentes que renderizan la tarjeta de Academia Online con CTA activo. Deben alinearse con la fuente técnica `products.ts`.
2. **Experiencia de landing page** — Cualquier sección que muestre Academia Online con capacidad de contratación/inscripción debe retirar el CTA hasta tener dominio desplegado verificado.
3. **Flujo de registro** — Inclusión en `freeProducts` es para provisión de productos gratuitos durante onboarding; no es una pantalla de venta pública con CTA de contratación.

## Cambios Realizados

**Ningún archivo de código fue modificado** durante esta auditoría (restricción Etapa 1: "No modificar código... Detenerse").

### Decisiones de alcance:

1. **Fuente de truth única para estado de productos**: `src/data/products.ts` (status `UNAVAILABLE`) es la autoridad técnica canónica para determinar disponibilidad en pantallas públicas de venta/contratación. `ecosistema.ts` tiene distinto propósito (descripción de ecosistema interno) y no debería sobreescribir el estado de `products.ts` en contextos de CTA/comercialización.

2. **Retirada de CTA en SolucionesPrediseñadasSection**: La tarjeta de Academia Online en esta sección muestra `estado: "available"` y `cta: "Inscribirse / Ver programa"`. Dado que la fuente técnica lo tiene como `UNAVAILABLE` y no hay dominio HTTP 200, el estado y el CTA deben actualizarse para ser coherentes. **Acción pendiente de implementación** (fuera del scope de "no modificar código" en esta auditoría, pero documentado como requisito).

3. **Landing page (src/app/page.tsx)** — Academia Online no debería aparecer con CTA de contratación. Si es mencionado en descripciones informativas, debe hacerlo sin CTA de "Inscribirse" o "Contratar".

4. **Flujo de registro (src/app/registro/page.tsx)** — La inclusión en `freeProducts` es para provisión de productos gratuitos durante el onboarding de usuario. Este consumo no modifica la disponibilidad comercial en landing page y mantiene su propósito actual.

5. **Panel de admin (apps/admin/src/app/admin/page.tsx)** — No afecta experiencia pública. Mantener contenido actual para gestión interna.

## Pendientes que requieren decisión humana

| Cuestión | Opciones | Recomendación |
|---|---|---|
| **Sincronizar `SolucionesPrediseñadasSection`** con `products.ts` | a) Actualizar `estado: "unavailable"` y quitar CTA<br>b) Actualizar `products.ts.status` a `"disponible"` y mantener CTA<br>c) Mantener separación de fuentes (technical vs business) | **Recomendado (a)**: Alinear con fuente técnica para consistencia pública |
| **Actualizar `ecosistema.ts`** para coherencia con `products.ts` | a) Cambiar status a `"unavailable"`<br>b) Mantener `"disponible"` y documentar la discrepancia<br>c) Añadir nota de "fuente de negocio vs técnica" | **Recomendado (b)**: Documentar discrepancia; no alterar productos técnicos por fuente de negocio |
| **Landing page** — Mostrar Academia Online con información solo (sin CTA) | a) Mostrar ficha descriptiva sin CTA<br>b) Ocultar completamente hasta resolver status<br>c) Mantener en catálogo con badge de "pending" | **Recomendado (a)**: Información sin CTA de contratación |
| **Flujo de registro** — Perpetuar inclusión en `freeProducts` | a) Mantener como está (propósito onboarding)<br>b) Quitar para alinear con status técnico | **Recomendado (a)**: Propósito de onboarding es distinto a venta pública |

## Veredicto

**Academia Online mantiene estado `UNAVAILABLE`** en la fuente técnica canónica. No existe evidencia nueva de despliegue (dominio HTTP 404). Por tanto:

- **No ofrecer CTA de compra, contratación o inscripción** en pantallas públicas de venta/landing.
- **Mantener información descriptiva** (descripción, tagline) sin capacidades de contratación.
- **Fuente de truth**: `src/data/products.ts` para contextos de disponibilidad comercial; `ecosistema.ts` para descripción de ecosistema interno, con nota de discordancia.

## Estado de la Etapa 1

**APROBADA CON OBSERVACIONES**

La resolución P1 queda fundamentada en:
- Evidencia técnica: `products.ts` status `UNAVAILABLE`
- Evidencia de dominio: HTTP 404 confirmado
- Decisión: Mantener estado, retirar CTA de contratación, documentar discrepancia con `ecosistema.ts`

**Siguiente paso**: Esperar aprobación de la resolución P1 antes de proceder a la Etapa 2 (P2: Parámetro `?tipo`).

---
*Resolución generada el Sat Dec 12 2026 sobre base del monorepo modernotech y los informes de auditoría AUDITORIA_*.md*
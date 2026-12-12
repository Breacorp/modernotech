# VALIDACIÓN REAL DE DOMINIOS PRODUCTOS — FASE 1 REVISADA

## Principio fundamental

**INGRESAR NUNCA que una respuesta HTTP 200 demuestre que un producto esté operativo, registrado ni comercialmente disponible.**

La validación HTTP 200 únicamente comprueba que el dominio existe y responde, no que la aplicación funcione, que haya un circuito de contratación o que el producto sea apto para la venta.

## 1. ESTADOS DE VALIDACIÓN POR PRODUCTO

### Productos con dominio HTTP 200 (accesible, pero se requiere validación comercial)

| Producto | Dominio | HTTP Status | Accesibilidad del dominio | Validación comercial requerida | Estado propuesto |
|----------|---------|-------------|---------------------------|--------------------------------|------------------|
| Moderno Access | `access.moderno.com.ar` | 200 | ✅ Dominio accesible | **Requerir:** inspección de circuito de contratación, flujo de pago, registro de usuarios | `informational` hasta tanto |
| Moderno Play | `play.moderno.com.ar` | 200 | ✅ Dominio accesible | **Requerir:** verificación de servicio de juegos, cuentas de usuario | `informational` hasta tanto |
| Moderno Cloud | `cloud.moderno.com.ar` | 200 | ✅ Dominio accesible | **Requerir:** verificación de planes de hosting, registro de dominios | `informational` hasta tanto |
| Moderno Mercatto | `mercatto.moderno.com.ar` | 200 | ✅ Dominio accesible | **Requerir:** verificación de flujo de checkout, integración pagos | `informational` hasta tanto |
| Moderno Pay | `pay.moderno.com.ar` | 200 | ✅ Dominio accesible | **Requerir:** inspección de autoridad comercial, circuitos de cobro, contratos | `informational` hasta tanto |
| Moderno Track | `tracker.moderno.com.ar` | 200 | ✅ Dominio accesible | **Requerir:** identificar propietario funcional, código, situación comercial | `unverified` — nuevo producto |
| Nova AI | `nova.moderno.com.ar` | 200 | ✅ Dominio accesible | **Requerir:** verificación de copiloto corporativo, login institucional | `informational` hasta tanto |
| Moderno Diffusion | `diffusion.moderno.com.ar` | 200 | ✅ Dominio accesible | **NUNCA asignar `purchasable` solo por HTTP** | `informational` hasta inspección |
| Moderno FaceSwap AI | `faceswap.moderno.com.ar` | 200 | ✅ Dominio accesible | **NUNCA asignar `purchasable` solo por HTTP** | `informational` hasta inspección |
| Air Gesture | `air-gesture.moderno.com.ar` | 200 | ✅ Dominio accesible | **Requerir:** verificación de funcionalidades de control gestual | `informational` hasta tanto |

### Productos con dominio HTTP 404 (no accesible actualmente)

| Producto | Dominio | HTTP Status | Accesibilidad | Estado |
|----------|---------|-------------|---------------|--------|
| Moderno One | `one.moderno.com.ar` | 404 | ❌ No accesible | `unverified` — sin despliegue |
| Cinema Studio AI | `cinema.moderno.com.ar` | 404 | ❌ No accesible | `development` — en desarrollo |
| Soporte ML | `support.moderno.com.ar` | 404 | ❌ No accesible | `unavailable` — inactivo |
| WaTicket | `ticket.moderno.com.ar` | 404 | ❌ No accesible | `unavailable` — inactivo |
| Voice AI | `voice.moderno.com.ar` | 404 | ❌ No accesible | `development` — flag enabled pero sin dominio |
| Nova Home | `home.moderno.com.ar` | 404 | ❌ No accesible | `coming-soon` — pendiente |
| Academia Online | `academy.moderno.com.ar` | 404 | ❌ No accesible | `informational` — documentación, sin CTA |
| Moderno Style & Tech | `style.moderno.com.ar` | 404 | ❌ No accesible | `informational` — sin dominio verificado |
| Moderno AI | `ai.moderno.com.ar` | 404 | ❌ No accesible | `unavailable` — explicitly unavailable |
| Moderno AI Cleaner Pro | `cleaner.moderno.com.ar` | 404 | ❌ No accesible | `unavailable` — explicitly unavailable |
| Moderno Weather | `weather.moderno.com.ar` | 404 | ❌ No accesible | `unavailable` — explicitly unavailable |
| host.moderno.com.ar | `host.moderno.com.ar` | 404 | ❌ No accesible | `unavailable` — distinto a hosting Premium |

### Productos con dominio HTTP 200 pero SIN codebase verificable

| Producto | Dominio | HTTP Status | Observación crítica | Estado |
|----------|---------|-------------|--------------------|--------|
| Moderno Factory | `factory.moderno.com.ar` | 200 | ⚠️ Dominio responde **pero no hay repositorio/codebase** que lo respalde. No es un producto codebase-verified. | `informational` — presencia web sin respaldo operativo |
| Moderno Builder | `builder.moderno.com.ar` | 200 | ⚠️ Dominio responde **pero no hay repositorio/codebase** que lo respalde. No es un producto codebase-verified. | `informational` — presencia web sin respaldo operativo |

### Productos sin verificar (sin inspección comercial)

| Producto | Dominio | HTTP | Estado |
|----------|---------|------|--------|
| Moderno One | `one.moderno.com.ar` | 404 | `unverified` — sin despliegue en producción |
| Academia Online | `academy.moderno.com.ar` | 404 | `informational` — docs disponibles pero sin circuito comercial |
| Voice AI | `voice.moderno.com.ar` | 404 | `development` — flag enabled pero dominio no verificado |
| Style & Tech | `style.moderno.com.ar` | 404 | `informational` — beta privada sin dominio activo |

## 2. PROTOCOLO DE VALIDACIÓN POR CAPAS

Para cada producto, **obligatoriamente** se debe validar en cascada:

### Capa 1: Accesibilidad DNS y TLS
- [ ] El dominio resuelve HTTP/HTTPS
- [ ] El certificado TLS es válido
- [ ] No hay redirecciones a páginas de error

### Capa 2: Accesibilidad de la Aplicación
- [ ] La aplicación carga sin errores críticos
- [ ] Los enlaces internos funcionan
- [ ] Los assets (css, js, imágenes) cargan correctamente

### Capa 3: Funcionalidades Observadas
- [ ] Las features documentadas están operativas
- [ ] Los flujos principales (login, búsqueda, compra, etc.) funcionan
- [ ] No hay NaN, crashes visibles ni errores en consola

### Capa 4: Disponibilidad Comercial Demostrable
- [ ] **ESTA ES LA CAPA CRÍTICA** — no se omite
- [ ] Existe un circuito de contratación o acceso real
- [ ] Hay planes, precios o modalidades de contratación
- [ ] Hay una página o destino claro después de "comprar" o "contratar"
- [ ] Hay evidencia de transacciones o registros de usuarios

### Capa 5: Autorización de Publicación
- [ ] El producto está autorizado para aparecer en catálogo público
- [ ] No hay restricciones legales o de confidencialidad
- [ ] El producto no está en fase beta cerrada sin autorización

**Regla de oro**: Si en alguna capa se pone `unknown` o `unverified`, el producto debe tener como máximo `informational` como `commercialStatus`, y **nunca** `purchasable`.

## 3. HOJA DE REGISTRO DE VALIDACIONES POR PRODUCTO

### Formato para documentar cada producto:

```
Producto: [Nombre]
Fecha validación: [DD/MM/AAAA]
Validado por: [quien realizó la comprobación]

CAPA 1 - DNS/TLS:
- Dominio resuelve: ✅/❌
- TLS válido: ✅/❌
- Comentarios: [breve descripción]

CAPA 2 - Aplicación:
- Carga exitosa: ✅/❌
- Funcionalidades principales: ✅/❌
- Errores observados: [describir]
- Comentarios: [breve descripción]

CAPA 3 - Funcionalidades:
- [X] Feature A opera correctamente
- [ ] Feature B no disponible
- [ ] Circuitos de compra: ✅/❌/?
- Comentarios: [describir hallazgos]

CAPA 3i - Circuito comercial (CRÍTICO):
- Circuito de compra existe: ✅/❌/unknown
- Planes/precios definidos: ✅/❌/?
- Página post-compra: URL / describir
- Evidencia de transacciones: ✅/❌/?
- Comentarios: [detalle completo]

CAPA 4 - Publicación:
- Autorizado catálogo público: ✅/❌
- Restricciones: [describir si las hay]
- Comentarios: [breve descripción]

CONCLUSIONE FINAL:
- commercialStatus: [purchasable/informational/private-beta/not-for-sale/unverified]
- publicationStatus: [public/hidden/internal]
- cta_permitido: [comprar/contratar/probar/entrar/conocer/solicitar-acceso/ninguno]
- Evidencia: [referencia a reporte o inspección realizada]
```

## 4. ERRORES PREVIOS A CORREGIR

Estos productos/declaraciones se consideraron **incorrectas o no sustentadas** en la revisión:

1. **Diffusion y FaceSwap `purchasable` por HTTP 200**: **INCORRECTO**. Deben ser `informational` hasta tanto se inspeccione el circuito comercial. HTTP 200 solo demuestra que la landing/pages responde, no que se pueda contratar.

2. **Pay automático `purchasable` por ser "autoridad comercial"**: **INCORRECTO**. Ser autoridad comercial del ecosistema no implica tener un circuito de contratación pública visible. Debe inspeccionarse.

3. **Track automático al catálogo público**: **INCORRECTO**. `tracker.moderno.com.ar` existe HTTP pero necesita identificación de propietario funcional, código, funcionalidades y situación comercial antes de clasificarse.

4. **Factory/Builder como productos operativos**: **INCORRECTO**. HTTP 200 sin repositorio/codebase verificable no los convierte en productos operativos. Deben permanecer como `informational` o ser investigados.

5. **Duplicados y variantes en el inventario**: **CONFIRMADO**.
   - `mercatto` vs `mercado`: IDs diferentes, posible confusión en naming
   - `Style & Tech` apareciendo dos veces en diferentes sources
   - `Voice AI` con `isActiveByDefault: false` en config y `true (flag)` en flags — necesita coherencia
   - Totales de 23 productos únicos no conciliados completamente entre sources

6. **Propiedades `lastHttpCheck`, `dateActivated` etc.**: **Deben pertenecer a un registro independiente**, no al producto canónico. El producto canónico debe permanecer limpio de métricas de monitoreo que pertenecen a operaciones/DNS.

## 5. MATRIZ REVISADA: ESTADOS FINALES POR PRODUCTO

| Producto | domainValidated | technicalStatus | commercialStatus | publicationStatus | cta_permitido |
|----------|-----------------|-----------------|------------------|-------------------|---------------|
| Moderno Access | ✅ true | operational | **PENDIENTE INSPECCIÓN** | public | **PENDIENTE** |
| Moderno Play | ✅ true | operational | **PENDIENTE INSPECCIÓN** | public | **PENDIENTE** |
| Moderno Cloud | ✅ true | operational | **PENDIENTE INSPECCIÓN** | public | **PENDIENTE** |
| Moderno Mercatto | ✅ true | operational | **PENDIENTE INSPECCIÓN** | public | **PENDIENTE** |
| Moderno Pay | ✅ true | operational | **PENDIENTE INSPECCIÓN** | public | **PENDIENTE** |
| Nova AI | ✅ true | operational | **PENDIENTE INSPECCIÓN** | public | **PENDIENTE** |
| Moderno Diffusion | ✅ true | operational | **informational** (máx) | public | Ninguno |
| Moderno FaceSwap AI | ✅ true | operational | **informational** (máx) | public | Ninguno |
| Air Gesture | ✅ true | operational | **PENDIENTE INSPECCIÓN** | public | **PENDIENTE** |
| Hosting Premium | ✅ true | operational | **PENDIENTE INSPECCIÓN** | public | **PENDIENTE** |
| Moderno Track | ✅ true | informational (nuevo) | **informational** | public | 'conocer' (solo información) |
| Academia Online | ❌ false | unverified | **informational** | hidden | Ninguno |
| Moderno One | ❌ false | unverified | **not-for-sale** | hidden | Ninguno |
| Cinema Studio AI | ❌ false | development | **not-for-sale** | hidden | Ninguno |
| Voice AI | ❌ false | development | **not-for-sale** | hidden | Ninguno |
| Nova Home | ❌ false | coming-soon | **informational** | hidden | Ninguno |
| Moderno Style & Tech | ❌ false | informational (máx) | **informational** | hidden | Ninguno |
| Moderno AI | ❌ false | unavailable | **not-for-sale** | hidden | Ninguno |
| Soporte ML | ❌ false | unavailable | **not-for-sale** | hidden | Ninguno |
| WaTicket | ❌ false | unavailable | **not-for-sale** | hidden | Ninguno |
| Moderno AI Cleaner Pro | ❌ false | unavailable | **not-for-sale** | hidden | Ninguno |
| Moderno Weather | ❌ false | unavailable | **not-for-sale** | hidden | Ninguno |
| Factory | ⚠️ true (dominio) | unverified (sin codebase) | **informational** | hidden | 'consultar' |
| Builder | ⚠️ true (dominio) | unverified (sin codebase) | **informational** | hidden | 'consultar' |

---

## 6. PRÓXIMOS PASOS PARA INSPECCIÓN COMERCIAL

Para cada producto que actualmente tiene `**PENDIENTE INSPECCIÓN**` o `**informational** (máx)`, se requiere:

1. **Inspección de la aplicación**: Entrar al dominio, probar flujos, verificar funcionalidades
2. **Verificación de circuitos comerciales**: ¿Existe página de compra? ¿Plan de suscripción? ¿Formulario de contacto?
3. **Validación con responsables**: Preguntar al equipo de producto/negocio si el producto está realmente disponible para contratación
4. **Actualización de status**: Una vez inspeccionado, actualizar `commercialStatus` y `cta_permitido` en consecuencia

**Ningún producto puede pasar de `informational` a `purchasable` sin haber completado estas 4 étapes de inspección.**

---

## 7. CONCLUSIÓN REVISADA

**La HTTP 200 es solo el primer filtro**, no el determinante final. El modelo canónico debe reflejar la realidad comercial, no normalizar contradicciones codebase.

Los productos actualmente clasificados como `informational` (por inspección pending) son la postura segura y correcta. Cualquier asignación de `purchasable` requiere evidencia documental de circuito comercial, no solo accesibilidad de dominio.

**Estado**: Fase 1 revisionada y corregida. Pendiente inspección comercial por parte del equipo de producto antes de cualquier reasignación a `purchasable`.
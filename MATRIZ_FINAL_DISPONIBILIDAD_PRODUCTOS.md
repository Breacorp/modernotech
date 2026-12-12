# MATRIZ FINAL DE DISPONIBILIDAD DE PRODUCTOS

## 1. OBJETIVO
Presentar la clasificación consolidada de todos los productos del catálogo moderno Tech tras la FASE 1B de verificación, distinguendo cuatro dimensiones independientes y evitando conclusiones prematuras.

## 2. ESTRUCTURA DE LA MATRIZ

Cada producto se clasificará en cuatro dimensiones independientes:

### Dimensión 1: Estado de dominio
- `resolved`: DNS OK, dominio activo
- `unresolved`: DNS falla, dominio no existe
- `error`: DNS OK pero TLS/HTTP errors

### Dimensión 2: Estado técnico
- `fully-functional`: Aplicación completa accesible sin credenciales
- `limited-access`: Aplicación con funcionalidades parcialmente accesibles
- `login-required`: Acceso requiere autenticación/registro
- `maintenance-or-coming-soon`: Página de mantenimiento o lanzamiento próximo
- `error-or-unavailable`: Página de error o producto no disponible
- `unverified`: Sin evidencia suficiente

### Dimensión 3: Estado comercial
- `purchasable`: Tiene circuito de compra/suscripción visible y funcional
- `request-quote`: Tiene formulario de solicitud de cotización, sin precio público
- `informational`: Solo información, sin circuito de contratación visible
- `private-beta`: Acceso por invitación o solicitud autorizada
- `not-for-sale`: Producto interno, no ofrecido al público
- `unknown`: Sin evidencia suficiente

### Dimensión 4: Estado de publicación autorizado
- `authorized`: Puede presentarse en moderno.com.ar con CTA acorde
- `conditional`: Puede presentarse con restricciones o información descriptiva solo
- `unauthorized`: No debe presentarse con CTA de contratación en catálogo público
- `pending`: Requiere verificación antes de decidir

## 2. MATRIZ DE PRODUCTOS (ESTADO PREVIO A VERIFICACIÓN 1B)

| Producto | Dominio | Estado Técnico | Estado Comercial | Publicación Autorizada |
|----------|---------|---------------|-----------------|----------------------|
| Moderno Access | access.moderno.com.ar | (pending 1B verification) | (pending 1B verification) | (pending 1B decision) |
| Moderno Play | play.moderno.com.ar | (pending 1B verification) | (pending 1B verification) | (pending 1B decision) |
| Hosting Premium | hosting.moderno.com.ar | (pending 1B verification) | (pending 1B verification) | (pending 1B decision) |
| Mercatto | mercatto.moderno.com.ar | (pending 1B verification) | (pending 1B verification) | (pending 1B decision) |
| Moderno Pay | pay.moderno.com.ar | (pending 1B verification) | (pending 1B verification) | (pending 1B decision) |
| Academia Online | academy.moderno.com.ar | (pending independiente) | (pending independiente) | (pending independiente) |

## 3. NOTAS TRANSVERSALES

### 3.1. Dimensión independiente
Las cuatro dimensiones son independientes. Un producto puede tener:
- `dominio: resolved` + `tecnico: limited-access` + `comercial: request-quote` + `publicación: conditional`
- Ejemplo: Un producto accesible técnicamente pero que solo permite solicitar cotización

### 3.2. Uso de `unknown` y `unverified`
- **`unknown`**: Cuando no hay evidencia suficiente en una dimensión específica
- **`unverified`**: Cuando no hay evidencia suficiente en TODAS las dimensiones
- **Nunca** deducir autorización de publicación a partir de disponibilidad técnica o comercial sola

### 3.3. El caso Academia Online
Tratarse como dimensión independiente debido a su historial previo (404) y la falta de evidencia nueva en esta sesión. Su clasificación depende de una verificación técnica y comercial separada y exhaustiva.

### 3.4. Restricción de presentación
> **La landing institucional no debe presentar como disponible algo que no tiene evidencia de funcionamiento comercial.**

Ningún producto debe presentarse con CTA de contratación (`purchasable` + `authorized`) si no cumple las tres dimensiones con evidencia suficiente.

## 4. PROCESO PARA ACTUALIZAR LA MATRIZ

### 4.1. Paso 1: Verificación técnica (ARCHIVO: VERIFICACION_TECNICA_CINCO_PRODUCTOS.md)
- Completrar dimensión 1 (estado de dominio) y dimensión 2 (estado técnico) para los 5 productos
- Clasificar cada uno según los definidores de cada dimensión

### 4.2. Paso 2: Verificación funcional (ARCHIVO: VERIFICACION_FUNCIONAL_CINCO_PRODUCTOS.md)
- Actualizar dimensión 2 (estado técnico) con observaciones de funcionalidades
- Identificar restricciones de acceso observadas

### 4.3. Paso 3: Verificación comercial (ARCHIVO: VERIFICACION_COMERCIAL_CINCO_PRODUCTOS.md)
- Actualizar dimensión 3 (estado comercial) con modalidad identificada
- Clasificar en `purchasable`, `request-quote`, `informational`, etc.

### 4.4. Paso 4: Dictámenes especiales
- Aplicar DICTAMEN_MODERNO_PAY.md para Moderno Pay
- Aplicar DICTAMEN_MERCATTO.md para Mercatto (condicionado a investigación de consumidores)
- Aplicar DICTAMEN_ACADEMIA_ONLINE.md para Academia Online (mantener NO VERIFICADO hasta evidencia)

### 4.5. Paso 5: Clasificación final (MATRIZ_FINAL_DISPONIBILIDAD_PRODUCTOS.md)
- Actualizar las 4 dimensiones para cada producto
- Definir `authorized`, `conditional` o `unauthorized` para dimensión 4
- Determinar qué productos pueden presentarse en moderno.com.ar con CTA
- Determinar qué productos deben presentarse solo con información descriptiva
- Determinar qué productos deben excluirse del grid de publicación

## 5. EJEMPLO DE CLASIFICACIÓN FINAL (SUGERENTE, PENDIENTE VERIFICACIÓN)

| Producto | Dominio | Técnico | Comercial | Publicación |
|----------|---------|-----------|-----------|-------------|
| Moderno Access | resolved | limited-access | request-quote | conditional (info descriptiva) |
| Moderno Play | resolved | fully-functional | purchasable | authorized (CTA "Entrar") |
| Hosting Premium | resolved | fully-functional | purchasable | authorized (CTA "Contratar") |
| Mercatto | unresolved/unverified | unverified | unknown | unauthorized (sin CTA hasta investigación) |
| Moderno Pay | resolved | authority-special | authority-informational | conditional (info autoridades, sin CTA directo) |
| Academia Online | unresolved (historial 404) | unverified | unknown | unauthorized (sin CTA, info descriptiva solo) |

## 6. CIERRE

> **El presente matriz refleja el estado previo a la ejecución de la FASE 1B.** Una vez completadas las verificaciones técnicas, funcionales y comerciales, y aplicados los dictámenes especiales, deberá actualizarse este documento con las clasificaciones definitivas.

> **No se autoriza la presentación en moderno.com.ar con CTA de contratación para ningún producto cuya dimensión comercial sea `unknown` o cuya dimensión técnica sea `unverified` o `error-or-unavailable`.**

> **La regla de oro se mantiene:** La landing institucional no debe presentar como disponible algo que no tiene evidencia de funcionamiento comercial.

---
*Matriz generada para FASE 1B — Verificación de Disponibilidad de Productos*
*Todas las clasificaciones son preliminares y sujeta a actualización tras la verificación ejecutada.*
*Fecha: Dec 12 2026*
*Restricción: No modificar estados de productos ni fuentes. Solo actualizar matriz tras verificación completada.*
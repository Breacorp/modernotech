# FASE 1B — VERIFICACIÓN COMERCIAL DE LOS CINCO PRODUCTOS

## 1. OBJETIVO
Determinar la modalidad de contratación y disponibilidad comercial de cada producto, diferenciando claramente entre circuito de venta visible y acceso a aplicación. No asumir que todos los productos deben tener checkout directo.

## 1.1. Principio rector
> **No todos los productos necesitan tener un checkout directo para considerarse comercialmente ofrecibles.**
> 
> Hay que contemplar diferentes modalidades:
> - Suscripción con contratación directa
> - Pago único
> - Solicitud de cotización
> - Desarrollo a medida
> - Consultoría o servicios por proyecto
> - Acceso mediante invitación o beta privada autorizada

## 2. PROTOCOLO DE VERIFICACIÓN COMERCIAL

Para cada dominio, investigar los siguientes aspectos:

### 2.1. Existencia de planes
- Buscar secciones de "Planes", "Precios", "Suscripciones"
- Identificar si hay más de un nivel de servicio
- Registrar nombres de planes si están visibles

### 2.2. Precios publicados
- Detectar si los precios aparecen públicamente
- Anotar formato (mensual, anual, una sola vez)
- Registrar rangos de precio si están visibles
- Nota: Ausencia de precios no equivale automáticamente a "no comercial"

### 2.3. Modalidad de contratación
- **Suscripción activa**: Botón "Suscribirse", "Contratar", con formulario de pago
- **Pago único**: Botón "Comprar", "Adquirir", pago por una sola transacción
- **Solicitud de cotización**: Formulario "Contactar", "Solicitar presupuesto", sin precio visible
- **Desarrollo a medida**: Texto "Proyecto a medida", "Consultarnos", sin botón de compra
- **Consultoría por proyecto**: "Consultoría", "Asesoría", contacto directo
- **Acceso por invitación**: "Solicitar acceso", "Unirse a beta", invitación requerida
- **Informativo/solo lectura**: Sin botón de contratación, solo información

### 2.4. CTA (Llamada a la acción) funcional
- Identificar el CTA principal visible
- Registrar texto del botón ("Suscribirse", "Contratar", "Contactar", "Solicitar acceso", etc.)
- Verificar si el CTA es funcional (href, acción JS) o solo decorativo
- Registrar destino del CTA (URL interna, página externa, formulario)

### 2.5. Integración con Moderno Pay
- Buscar referencias visuales a Moderno Pay
- Detectar iframes, enlaces a pay.moderno.com.ar
- Identificar si el producto tiene su propio circuito de pago independientemente
- Registrar si la contratación redirige a Moderno Pay o se gestiona internamente

### 2.6. Condiciones de contratación
- Texto pequeño, términos, requisitos previos
- Períodos de prueba o "free trial"
- Requisitos de cuenta o login
- Limitaciones geográficas o de volumen

### 2.7. Circuitos de venta visibles
- Formulario de pago visible
- Integración con pasarela de pagos
- Botón "Suscribirse" funcional
- Redirección a dominio de pagos
- Campo de número de tarjeta o formulario simplificado

## 3. CLASIFICACIÓN COMERCIAL

Para cada producto, clasificar en una sola dimensión:

### 3.1. Clasificadores disponibles
- `purchasable`: Tiene botón de compra/ suscripción directo y funcional
- `request-quote`: Tiene formulario de solicitud de cotización, sin precio público
- `informational`: Solo información, sin circuito de contratación visible
- `private-beta`: Acceso por invitación o solicitud autorizada
- `not-for-sale`: Producto interno, de uso propio, no ofrecido al público
- `unknown`: Sin evidencia suficiente para clasificar

### 3.2. Ejemplos de clasificación
- **Sistema de suscripción**: `purchasable`
- **Formulario "Contactenos"**: `request-quote`
- **Sitio institucional sin venta**: `informational`
- **Beta privada autorizada**: `private-beta`
- **Herramienta interna**: `not-for-sale`

## 3. REGISTRO PARA CADA PRODUCTO

### 3.1. Moderno Access — access.moderno.com.ar

**Modalidad de contratación:** (por registrar)
- Suscripción activa / Pago único / Solicitud de cotización / Desarrollo a medida / Consultoría / Acceso por invitación / Informativo / Desconocido

**Planes visibles:** (por registrar)
- Nivel 1: ...... (precio: ......)
- Nivel 2: ...... (precio: ......)

**CTA principal:** (por registrar)
- Texto: ......
- Funcional: Sí / No
- Destino: ......

**Integración Moderno Pay:** (por registrar)
- Referencia visible: Sí / No
- Redirección a pay.moderno.com.ar: Sí / No
- propio circuito de pago: Sí / No

**Condiciones de contratación:** (por registrar)
- ......
- ......

**Clasificador comercial:** (por registrar)
- purchasable / request-quote / informational / private-beta / not-for-sale / unknown

### 3.2. Moderno Play — play.moderno.com.ar

**Modalidad de contratación:** (por registrar)

**Planes visibles:** (por registrar)

**CTA principal:** (por registrar)
- Texto: ......
- Funcional: Sí / No
- Destino: ......

**Integración Moderno Pay:** (por registrar)
- Referencia visible: Sí / No
- Redirección a pay.moderno.com.ar: Sí / No
- propio circuito de pago: Sí / No

**Condiciones de contratación:** (por registrar)
- ......
- ......

**Clasificador comercial:** (por registrar)
- purchasable / request-quote / informational / private-beta / not-for-sale / unknown

### 3.3. Moderno Hosting Premium — hosting.moderno.com.ar

**Modalidad de contratación:** (por registrar)

**Planes visibles:** (por registrar)
- Nivel 1: ...... (precio: ......)
- Nivel 2: ...... (precio: ......)

**CTA principal:** (por registrar)
- Texto: ......
- Funcional: Sí / No
- Destino: ......

**Integración Moderno Pay:** (por registrar)
- Referencia visible: Sí / No
- Redirección a pay.moderno.com.ar: Sí / No
- propio circuito de pago: Sí / No

**Condiciones de contratación:** (por registrar)
- ......
- ......

**Clasificador comercial:** (por registrar)
- purchasable / request-quote / informational / private-beta / not-for-sale / unknown

### 3.4. Moderno Mercatto — mercatto.moderno.com.ar

**Modalidad de contratación:** (por registrar)

**Planes visibles:** (por registrar)

**CTA principal:** (por registrar)
- Texto: ......
- Funcional: Sí / No
- Destino: ......

**Integración Moderno Pay:** (por registrar)
- Referencia visible: Sí / No
- Redirección a pay.moderno.com.ar: Sí / No
- propio circuito de pago: Sí / No

**Condiciones de contratación:** (por registrar)
- ......
- ......

**Clasificador comercial:** (por registrar)
- purchasable / request-quote / informational / private-beta / not-for-sale / unknown

### 3.5. Moderno Pay — pay.moderno.com.ar

**Modalidad de contratación:** (por registrar)
- *Caso especial: autoridad comercial central*

**Planes visibles:** (por registrar)
- ... (detalle de planes y precios)

**CTA principal:** (por registrar)
- Texto: ......
- Funcional: Sí / No
- Destino: ......

**Integración Moderno Pay:** (por registrar)
- *Como producto: actúa como autoridad, no como producto SaaS convencional*
- Referencia propia: Sí / No
- Integración con otros productos: Sí / No

**Condiciones de contratación:** (por registrar)
- ......
- ......

**Clasificador comercial:** (por registrar)
- purchasable / request-quote / informational / private-beta / not-for-sale / unknown

## 4. DIFERENCIACIÓN DE MODALIDADES PRÁCTICAS

| Modalidad | Señales identificables | CTA típico | Precios visibles |
|-----------|----------------------|------------|-----------------|
| Suscripción | Botón "Suscribirse", actualización periódica | "Suscribirse", "Contratar" | Sí, mensual/anual |
| Pago único | Botón "Comprar", "Adquirir" | "Comprar", "Adquirir" | Sí, una sola vez |
| Solicitud cotización | Formulario "Contactar", "Solicitar presupuesto" | "Contactar", "Solicitar presupuesto" | No (precio bajo petición) |
| Desarrollo a medida | "Proyecto a medida", "Consultarnos" | Sin CTA de compra directo | No |
| Consultoría por proyecto | "Consultoría", "Asesoría" | Contacto directo | No / bajo petición |
| Acceso beta | "Solicitar acceso", "Unirse beta" | Solicitud de ingreso | No / bajo solicitud |
| Informativo | Sin CTA de compra | Ninguno / "Más información" | No |

## 4. LIMITACIONES
- Sin acceso a pasarelas de pago reales
- Sin simulación de transacciones
- Sin credenciales de cuenta comerciales
- Basado únicamente en observación de la interfaz y texto visible

## 5. FORMATO DE ENTREGABLE
Cada sección de producto debe seguir el formato arriba indicado, con:
- Fecha de la verificación
- Modalidad de contratación identificada
- Planes visibles con precios (si existen)
- CTA principal y funcionalidad
- Integración con Moderno Pay identificada
- Condiciones de contratación
- Clasificador comercial definitivo

---
*Informe generado para FASE 1B — Verificación Comercial de los Cinco Productos*
*Restricción: Solo observación de interfaz y texto. No modificar código ni fuentes de productos.*
*Fecha: Dec 12 2026*
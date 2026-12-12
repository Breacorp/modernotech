# PROMPT 15 — ETAPA 5: ARQUITECTURA DE INTEGRACIÓN MODERNO PAY - GRID

## Objetivo

Definir la frontera entre el catálogo institucional, el catálogo comercial, planes, precios, suscripciones, pagos y entitlements. Moderno Pay mantiene la autoridad comercial. El catálogo institucional no debe duplicar precios ni implementar reglas comerciales paralelas. No inventar APIs ni integraciones. Solo documentación. No modificar códigos, fuentes, estados, feature flags, precios ni planes.

---

## 5.1. La frontera entre institucional y comercial

### 5.1.1. Definiciones separadas

| Concepto | Alcance | Responsable | Acceso principal |
|---|---|---|---|
| **Catálogo institucional** | Grid de productos destacables en `moderno.com.ar` | Equipo de producto / Arquitectura | Sección "Productos" en landing; 4 cards máx con CTAs a subdominios |
| **Catálogo comercial** | Precios, planes, suscripciones, facturación | Moderno Pay (`pay.moderno.com.ar`) | Navbar → `https://pay.moderno.com.ar` |
| **Planes y precios** | Tablas detalladas por producto/solución | Moderno Pay | Páginas de planes dentro de pay.moderno.com.ar |
| **Suscripciones** | Gestión de cobros recurrentes, renovaciones | Moderno Pay | Área de cliente dentro de pay.moderno.com.ar |
| **Pagos y entitlements** | Autorización de transacciones, acceso a features | Moderno Pay + Moderno ID | Flujo de pago completado → entitlement activado |

### 5.1.2. Gráfica de separación

```
+-----------------------------------------------------------+
|              MODERNO TECH INSTITUCIONAL                  |
|  +------------------------+  +---------------------------+ |
|  |  GRID PRODUCTOS        |  |  SECCIÓN "PRODUCTOS"      | |
|  |  (4 cards máx)         |  |  - CTAs a subdominios     | |
|  |  - Acceso              |  |  - Badges de estado       | |
|  |  - Play                |  |  - Sin precios/planes     | |
|  |  - Hosting             |  |  - Integración ID         | |
|  |  - Mercatto            |  +---------------------------+ |
|  +------------------------+                           | |
|            ↑                                           | |
|            |  Catálogo institucional NO muestra             | |
|            |  precios ni planes (atributo del grid)           | |
|            |                                                  | |
|  +------------------------+  +---------------------------+  | |
|  |   MODERNO PAY          |  |  ÁREA COMERCIAL          |  | |
|  |  (pay.moderno.com.ar)  |  |  - Precios y planes       |  | |
|  |  - Authority comercial |  |  - Suscripciones          |  | |
|  |  - Checkout/Compras    |  |  - Pagos y entitlements  |  | |
|  +------------------------+  +---------------------------+  | |
+-----------------------------------------------------------+
```

### 5.1.3. Regla de oro de la frontera

> **El grid institucional nunca mostrará precios, planes de suscripción ni reglas comerciales.**
> 
> **El usuario puede acceder a Moderno Pay desde el navbar para conocer precios y suscribirse.**
> 
> **Nunca se implementará una regla comercial paralela en el grid.**

---

## 5.2. Integración con Moderno ID (sin acoplamiento indebido)

### 5.2.1. Flujo de identidad en el grid

| Etapa | Acción | Componente responsable | Comentario |
|---|---|---|---|
| 1. Click CTA en grid | Navegación a `https://subdominio.moderno.com.ar` | Componente ProductCard | No implementa auth propia |
| 2. Llegada al subdominio | Validación de sesión Moderno ID | Flujo propio del subdominio | Cada subdominio gestiona su propio login |
| 3. Área pública del producto | Acceso sin login requerido (salvo productos con área restringida) | Contenido del subdominio | El grid no decide si requiere login o no |
| 4. Si el producto tiene área de usuario | Login / registro mediante Moderno ID | Flujo del subdominio / Moderno ID | Caso excepcional; no grid habitual |

**Regla:** El grid componente **nunca** implementa lógica de autenticación. Siempre delega al flujo natural del subdominio.

### 5.2.2. Moderno ID como autoridad única

| Uso | Integración | Comentario |
|---|---|---|
| Identidad del usuario en subdominios | Moderno ID valida credenciales | Cada subdominio (access, play, etc.) tiene su propio flujo |
| Solicitud de acceso PRIVATE BETA | Moderno ID valida permisos de beta | Solo si hay autorización expresa para Zona 2 |
| Solicitud de cotización | Puede usar atributos de Moderno ID | Condicional; requiere producto con circuito de cotización |
| Grid institucional | No almacena sesiones ni tokens | El grid es presentacional; la auth es del subdominio |

**Regla de oro:** **Modern o ID nunca se expone directamente en el componente ProductCard.** El componente apenas dispara navegación; la autenticación la gestiona el subdominio o el sistema completo.

---

## 5.3. Productos del grid vs Moderno Pay: diferencias irrenunciables

| Aspecto | Grid de productos destacables | Moderno Pay |
|---|---|---|
| **Propósito institucional** | Mostrar 4 productos verificables con CTAs a subdominios | Autoridad comercial total: precios, planes, suscripciones |
| **CTAs disponibles** | "Conocer / Acceder", "Entrar / Jugar", "Contratar / Configurar" (solo hosting) | "Ingresar área comercial", "Calcular costo", "Suscribirse", "Comprar" |
| **Precios y planes** | **Nunca** mostrarlos en cards | **Siempre** visibles en pay.moderno.com.ar |
| **Suscripciones** | No gestionadas por grid | Gestión completa dentro de pay.moderno.com.ar |
| **Pagos** | No procesados por grid | Procesados exclusivamente por Moderno Pay |
| **Entitlements (derechos)** | Derivados del acceso al subdominio (ej: usar Access) | Derivados de la suscripción pagada en Pay |
| **CTA "Contratar"** | Solo para hosting premium con integración Pay comprobada | Para cualquier plan/producto en Pay |
| **CTA "Comprar"** | **Prohibido** en grid | **Disponible** en checkout de subdominios y pay.moderno.com.ar |

### 5.3.1. Cuándo el grid puede mencionar Moderno Pay

| Situación | ¿Puedo mencionar Pay? | Cómo |
|---|---|---|
| El usuario hace click en un card del grid | ✅ Sí, puedo decir "Para suscribirte, ve a Moderno Pay" | Texto informativo, no CTA del grid |
| El grid muestra un card de hosting | ✅ Puedo decir "Contratar incluye integración con Moderno Pay" | Si hosting tiene integración comprobada; mencionar como feature, no como CTA |
| El usuario pregunta "¿Cuánto cuesta?" | ✅ Puedo redirigir a `pay.moderno.com.ar` | Texto/link informativo: "Consultar precios en Moderno Pay" |
| **NUNCA** | ❌ Mostrar precios en cards ❌ Poner CTA "Suscribirse" en grid ❌ Mostrar planes de suscripción en grid | Estas acciones violan la frontera institucional/comercial |

---

## 5.4. Datos que el grid puede vs no puede consumir de Moderno Pay

### 5.4.1. Datos que el grid PUEDE consumir (fuente autorizada, metadata institucional)

| Dato | Origen | Uso en grid |
|---|---|---|
| Nombre del producto | Institucional | Título de la card |
| Descripción breve | Institucional | Subtítulo de la card |
| Subdominio funcional | Institucional | Generación de href CTA |
| Estado Available/No disponible | Institucional (products.ts) | Badge de estado |
| Integración Moderno ID | Institucional (auth flow) | Comentario en ficha, no en grid |
| Categoría del producto | Institucional | Filtrado y agrupación |

**Estos datos ya vienen del `products.ts canonical` Enriquecido; no es necesario consumir Moderno Pay para ellos.**

### 5.4.2. Datos que el grid NO PUEDE consumir (atributo comercial paralela)

| Dato | Por qué no | Alternativa |
|---|---|---|
| Precios numéricos | Pertenece a catálogo comercial | Mostrar "Consultar precios en Moderno Pay" |
| Planes de suscripción (mensual/anual) | Pertenece a catálogo comercial | Redirigir a pay.moderno.com.ar |
| Feature lists por plan (xGB, y usuarios) | Pertenece a catálogo comercial | Excluir del grid; informativo en Pay solo |
| Circuitos de pago completos | Pertenece a catálogo comercial | Botón "Ir a Moderno Pay" en navbar, no en grid |
| Entitlements activados (logs de uso) | Pertenece a catálogo comercial | Solo en área de usuario de Pay |
| Historial de transacciones | Pertenece a catálogo comercial | Solo en historial de Pay |

**Regla estricta:** Si el dato es precio, plan, suscripción, pago o entitlement → **no aparecerá en el grid.** El grid muestra solo datos institucionales (nombre, descripción, subdominio, estado, badge).

---

## 5.5. Flujo de usuario: del grid a Moderno Pay

### 5.5.1. Flujo estándar (mayoritario)

```
1. Usuario navega en moderno.com.ar
2. Ve grid en sección "Productos"
3. Click en card "Hosting Premium" → https://hosting.moderno.com.ar
4. Usuario ficha del producto Hosting (área pública o login según configuración)
5. Usuario necesita contratar un plan
6. Click en navbar → "Moderno Pay" → https://pay.moderno.com.ar
7. Usuario ve planes, precios, suscribe el plan
8. Entitlement activado → usuario tiene acceso al hosting contratado
```

**El grid deriva al usuario a Pay solo mediante navegación en navbar, no mediante CTAs dentro del grid.**

### 5.5.2. Flujo alternativo (hosting con integración Pay comprobada)

```
1. Usuario navega en moderno.com.ar
2. Ve grid en sección "Productos"
3. Click en card "Hosting Premium" → https://hosting.moderno.com.ar/planes
4. Usuario ve circuitos de contratación integrados en el subdominio
5. Completa suscripción sin salir del dominio (o redirección parcial a Pay)
6. Entitlement activado al instante
```

**Este flujo solo procede si existe integración Pay comprobada para hosting.** No es el caso estándar; es una excepción documentada.

---

## 5.6. Matriz de compatibilidad grid ↔ Moderno Pay

| Cuestionario | Grid Institucional | Moderno Pay | Compatibilidad |
|---|---|---|---|
| Mostrar precios en cards | ❌ Prohibido | ✅ Corresponsable | **No compatibles** — grid no muestra precios |
| Mostrar planes de suscripción | ❌ Prohibido | ✅ Corresponsable | **No compatibles** |
| CTA "Contratar" en cards | ✅ Solo hosting con integración | ✅ Corresponsable (cualquier plan) | **Condicional** — solo hosting verificado |
| CTA "Comprar" en cards | ❌ Prohibido | ✅ Corresponsable | **Incompatibles** |
| Redirigir a Pay desde grid | ❌ Prohibido | ✅ Corresponsable | **Incompatibles** (usar navbar) |
| Mostrar Badges de estado | ✅ Corresponsable | ❌ Ajeno | **Compatibles** |
| Mostrar estado Available/No disponible | ✅ Corresponsable | ❌ Ajeno | **Compatibles** |
| Integración Moderno ID | ✅ Corresponsable | ✅ Corresponsable | **Compatibles** (auth flow) |
| Mostrar entitlements activos | ❌ Prohibido | ✅ Corresponsable | **Incompatibles** |

---

## 5.7. Protocolo de actualización cuando cambie la integración con Pay

### 5.7.1. Cuando se habilite una nueva integración Pay-grid

1. **Validar:** El equipo de producto demuestra evidencia de integración comprobada (APIs, flujos de prueba, reports de QA)
2. **Documentar:** Se actualiza el modelo unificado `products.ts canonical` con metadatos `tieneIntegracionPay: true`
3. **Actualizar:** El componente ProductCard pasa a mostrar CTA "Contratar / Configurar" para ese producto específico
4. **Probar:** Validar checklist de 5 puntos para el nuevo CTA
5. **Documentar:** Actualizar la matriz de compatibilidad (sección 5.6) y la documentación interna
6. **Comunicar:** Notificar a stakeholders que hosting premium ahora tiene CTA "Contratar" integrado

### 5.7.2. Cuando se retira una integración Pay-grid

1. **Validar:** Se confirma que la integración ya no está activa o es obsoleta
2. **Documentar:** Se quita el metadato `tieneIntegracionPay: true` del modelo unificado
3. **Actualizar:** El componente ProductCard omite CTA "Contratar" para ese producto; muestra solo badge + descripción
4. **Probar:** Validar que el CTA desaparece al recargar; no romper otros productos
5. **Documentar:** Actualizar la matriz de compatibilidad; registrar en bitácora de cambios
6. **Comunicar:** Informar a stakeholders que el producto volvió a estado "sin CTA de contratación en grid"

**Nunca se modifica el grid "en caliente" sin seguir este workflow documentado.**

---

## 5.8. Consecuencias de violar la frontera

| Violación | Consecuencia | Gravedad |
|---|---|---|
| Mostrar precio en card grid | Engaño al usuario; inconsistencias con pay.moderno.com.ar | Alta — afecta confianza y SEO |
| CTA "Contratar" sin integración Pay | Usuario espera contratar pero no hay circuito; abandono | Media-Alta — frustración de usuario |
| CTA "Comprar" en grid | Confusión con tienda electrónica; uso indebido de contexto institucional | Alta — marca mal posicionada |
| Redirigir grid a pay.moderno.com.ar | Violación de estructuranavbar vs grid; confusión de propósitos | Media — desorientación de navegación |
| Mostrar planes en grid | Sobresaturación de información; mezcla de propósitos institucionales/comerciales | Media-Baja — complica lectura rápida |
| Usar Moderno ID grid para auth forzada | Fallo de seguridad percibido; flujo de auth no es responsabilidad grid | Alta — riesgos de usabilidad y seguridad |

**Todas las violaciones requieren re-documentación y posible rollback de cambios.**

---

## 5.9. Cierre y dictamen

### 5.8.1. Posición final

| Concepto | Posición |
|---|---|
| Grid institucional muestra | 4 cards con CTAs a subdominios; badges de estado; **nunca** precios/planes |
| Moderno Pay autoridad | Precios, planes, suscripciones, pagos, entitlements | Campo separado, navbar acceso |
| Integración Pay-grid | Solo hosting premium con integración comprobada (caso excepcional) |
| Moderno ID | Flujo propio en subdominios; grid no implementa auth propia |
| Frontera institucional/comercial | Inexaminable; reglas absolutas definidas en sección 5.3 |

### 5.8.2. Próximos pasos después de esta arquitectura

1. **Validar los 4 subdominios** (access, play, hosting, mercatto) usando checklist de 5 puntos del Contrato CTA
2. **Implementar el grid** leyendo `products.ts canonical` como source of truth
3. **Asegurar que Moderno Pay** siga siendo accessed solo desde navbar, no desde CTAs grid
4. **Probar breakpoints** y flows de usuario completos
5. **Resolver autorizaciones pendientes** (Academia Online, Style & Tech PRIVATE BETA)
6. **Avanzar con documentación de Moderno Factory** (tras validación exitosa del grid)

**No implementar todavía.** Esta es la arquitectura de integración definitiva. La implementación técnica del componente viene en etapas subsiguientes respetando siempre la frontera institucional/comercial definida aquí.

---
---
---

## PROXIMOS PASOS DESPUÉS DE ESTA INTEGRACIÓN

1. **Ejecutar validación de 5 puntos** sobre los 4 subdominios confirmados (access, play, hosting, mercatto) usando el checklist del Contrato CTA
2. **Construir el componente ProductGrid** leyendo `packages/config/products.ts` canonical enriquecido con metadatos de aliases y dominio
3. **Integrar con landing institucional** en la sección "Productos" (/productos o #ecosistema)
4. **Probar responsive** (mobile 1col / tablet 2cols / desktop 3cols) y flows de CTA destino
5. **Resolver autorizaciones pendientes** (Academia Online pending, Style & Tech PRIVATE BETA condicional, y los 4 de 1 sola fuente)
6. **Presentar Dictamen Final** (sección 6 del PROMPT 15) y decidir: APROBADO PARA IMPLEMENTACIÓN / APROBADO CON OBSERVACIONES / NO APROBADO

**El objetivo conseguido: un catálogo institucional que represente fielmente los productos verificables de Moderno Tech, con separación clara y sin duplicación de reglas comerciales de Moderno Pay.**

**No implementar todavía.** Esta arquitectura define las fronteras y reglas definitivas. La implementación de componentes viene en etapas subsiguientes respetando siempre estos principios.

---
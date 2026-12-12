# PLAN DE INTEGRACIÓN

## Obivo

Definir el plan de integración entre el sitio institucional (moderno.com.ar), Moderno Factory (factory.moderno.com.ar), páginas de productos y Moderno Pay, respetando la autoridad comercial y de identidad correspondiente.

## 1. Fuentes de verdad

| Fuente | Responsabilidad | Alcance |
|---|---|---|
| **Moderno ID** (`auth.moderno.com.ar`) | Identidad y autenticación | Sesión de usuario, permisos RLS, login/logout flow |
| **Moderno Pay** (central) | Comercio y finanzas | Precios, planes, suscripciones, facturación, entitlements |
| **@moderno/config** (repo) | Catálogo de productos | Metadatos de productos, subdominios, estados, categorías |
| **Diseño tokens** (`design-tokens.css`) | Identidad visual | Colores, tipografía, espaciado,-radius,-shadow |

## 2. Flujo de datos propuesto

### 2.1. Landing → Product Info

1. Visitante ingresa a `moderno.com.ar` o `factory.moderno.com.ar`
2. Sistema consulta `@moderno/config` para obtener datos del producto/SaaS
3. Información mostrada: nombre, descripción, estado, CTA, subdominio
4. **Restricción**: Precios y planes SOLO de Moderno Pay, no cálculos locales

### 2.2. Selección de plan → Moderno Pay

1. Usuario hace clic en CTA "Ver planes" o "Contratar"
2. Sistema consulta Moderno Pay API (o endpoint definido) para obtener:
   - Planes disponibles para ese producto
   - Precios actualizados
   - Méstodos de pago disponibles
   - Condiciones comerciales
3. Si la integración Pay no está implementada:
   - Mostrar información de "consultar cotización"
   - Redirigir a formulario de contacto
   - No mostrar precios sin fuente autorizada

### 2.3. Identificación → Moderno ID

1. Si requiere login/registro:
   - Flujo a `auth.moderno.com.ar`
   - Session creada en Supabase central
   - Entitlements consultados via RLS en `user_product_entitlements`
   - Derechos de acceso actualizados automáticamente

2. Si usuario ya identificado:
   - Token/cookie de sesión se propaga a dominios federados
   - Verificación de entitlements por product_id
   - Acceso desbloqueado según tier

### 2.3. Pago → Confirmación

1. Usuario selecciona plan → redirigido a circuito de pago
2. Pago procesado por provedor habilitado (Stripe, MercadoPago, o definido por Moderno Pay)
3. Moderno Pay registra resultado (webhook)
4. Estado de suscripción actualizado en Supabase
5. Derechos de acceso re-verified
6. Usuario retornado a landing con confirmación
7. Comprobante emitido según capacidad del sistema

## 3. Puntos de integración específicos

### 3.1. Hero principal CTA

**Intenciones posibles** (definir cuál aplicar):
- "Conocer soluciones" → Llevar a sección de productos/servicios
- "Explorar productos" → Mostrar catálogo filtrado
- "Hablar sobre un proyecto" → Formulario de contacto

**Cada CTA debe tener destino real**, no botones decorativos.

### 3.2. Fichas de producto

Cada producto debe conducir a su página oficial:

| Producto | Destino | Comentario |
|---|---|---|
| Moderno Access | `https://access.moderno.com.ar` | Redirigir al subdominio funcional |
| Moderno Play | `https://play.moderno.com.ar` | Redirigir al subdominio funcional |
| Hosting Premium | `https://hosting.moderno.com.ar` | O al domain de hosting |
| Mercatto | `https://mercatto.moderno.com.ar` | E-commerce flow |
| Academia Online | `https://academy.moderno.com.ar` | Cursos y capacitación |
| Moderno Pay | `https://pay.moderno.com.ar` | Autoridad comercial |

### 3.3. Formulario de contacto

**Campos obligatorios** (auditar qué es realmente necesario):
- Nombre
- Empresa
- Correo electrónico
- Tipo de consulta (desarrollo, IA, automatización, producto, consultoría)
- Descripción del proyecto o necesidad

**Medio de contacto preferido** (solo canales reales):
- No inventar teléfonos, correos ni WhatsApp
- Usar contactos que realmente existen en la organización

### 3.4. Estados de integración

| Componente | Estado | Qué falta |
|---|---|---|
| API Moderno Pay | Por definir | Endpoints, contratos de datos |
| Autenticación federada | Parcial | Sesión propagate a dominios |
| Sincronización entitlements | Documentado | RLS en Supabase central |
| Cálculo de precios en landing | Inexistente | Debe obtenerse de Pay |
| Formularios de contacto | Implementado (partial) | Validación, protección spam |
| Webhooks de pago | Por definir | Integración con proveedor |

## 4. Consideraciones de seguridad

- ✅ **No exponer credenciales** en URLs o parámetros de cliente
- ✅ **Proteger formularios** contra spam (honeypot o reCAPTCHA si es necesario)
- ✅ **Validar campos** tanto en cliente como en servidor
- ✅ **Registrar errores** sin filtrar información sensible (logs sin credenciales)
- ✅ **Evitar `mailto:`** como sistema de recepción automatizado
- ✅ **Usar formularios seguros** con protección CSRF si es necesario
- ✅ **Session management** via Moderno ID y Supabase central

## 5. Restricciones de esta etapa

**Durante la fase de planificación (FASE B):**

1. No realizar migraciones comerciales ni financieras
2. No activar cobros reales
3. No modificar precios en producción
4. No crear ni cancelar suscripciones
5. No cambiar permisos de clientes
6. No modificar webhooks productivos
7. No publicar cambios en producción
8. No hacer commit ni push sin autorización expresa

**Solo documentar y diseñar**: Estructuras, flujos, puntos de integración, qué falta para implementación real.

## 6. Próximos pasos (FASE C - Diseño)

1. Definir prototipado del hero con CTA real
2. Diseñar formularios de contacto con validación
3. Probar flujos de navegación entre moderno.com.ar y factory (si está implementado)
4. Mapear cada CTA a su destino final (URL real o flujo interno)
5. Definir qué componentes reutilizar vs cuáles crear nuevos
6. Planear migración incremental (no "big bang")

## 7. Checklist de validación antes de implementación

- [ ] Cada CTA tiene destino URL real o flujo definido
- [ ] No hay preciosMostrados sin fuente Moderno Pay
- [ ] Formularios tienen validación de campos
- [ ] No hay enlaces a dominios inexistentes o en desarrollo
- [ ] Accesibilidad básica en componentes nuevos
- [ ] Responsiveness verificada en viewports críticos
- [ ] Build succeeds sin errores de lint/type
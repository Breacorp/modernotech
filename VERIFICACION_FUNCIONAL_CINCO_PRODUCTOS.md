# FASE 1B — VERIFICACIÓN FUNCIONAL DE LOS CINCO PRODUCTOS

## 1. OBJETIVO
Identificar funcionalidades observables, restricciones de acceso y estado de utilización de cada producto sin autenticación privada, basándose únicamente en evidencia visible en la página cargada.

## 2. PROTOCOLO FUNCIONAL

Para cada dominio, después de la verificación técnica, se procederá a:

### 2.1. Observación de funcionalidades
- Identificar componentes de interfaz visibles (menús, tarjetas, formularios)
- Detectar elementos interactivos (enlaces, botones visibles)
- Observar estado de la aplicación (cargando, lista vacía, datos presentes)
- Registrar qué partes de la UI son funcionales sin credenciales

### 2.2. Posibilidad de registro e inicio de sesión
- Determinar si hay formulario de registro visible
- Detectar formulario de login visible
- Identificar enlaces "Crear cuenta", "Login", "Registrarse"
- Anotar si los campos son previsibles o están ofuscados

### 2.2.2. Acceso a funcionalidades sin credenciales
- Probar acciones accesibles: hacer clic en enlaces visibles
- Verificar si la navegación interna funciona
- Identificar pantallas o vistas accesibles
- Registrar restricciones encontradas ("requiere login", "suscripción necesaria", etc.)

### 2.3. Dependencias de Moderno ID
- Buscar referencias a auth, login, Moderno ID en el HTML o JavaScript
- Identificar si el producto depende de una identidad externa
- Registrar si el acceso está condicionado a Moderno ID
- Nota: No intentar bypass de autenticación

### 2.4. Restricciones detectadas
- Mensajes "requiere suscripción"
- Bloqueos de funcionalidad ("solo para usuarios registrados")
- Limitaciones geográficas visibles
- Límites de uso (ej. "3 proyectos gratuitos")
- Advertencias de versión/estado

### 2.5. Evidencia de funcionamiento real
- Datos de muestra presentes en la interfaz
- Listas de elementos cargadas
- Configuraciones visibles y modificables (si aplica)
- Estado de servicios conectados (indicadores, medidores, etc.)

## 3. REGISTRO PARA CADA PRODUCTO

### 3.1. Moderno Access — access.moderno.com.ar

**Tipo de página:** (por registrar - Landing / App / Login / Mantenimiento / Error)

**Funcionalidades observables:** (por registrar)
- ......
- ......
- ......

**Registro e inicio de sesión:** (por registrar)
- Formulario registro: Sí / No
- Formulario login: Sí / No
- Campos identificables: ......

**Acceso sin credenciales:** (por registrar)
- Acciones probables: ......
- Restricciones: ......
- Pantallas accesibles: ......

**Dependencias Moderno ID:** (por registrar)
- Referencia identificada: Sí / No
- ¿Condicionado al login?: Sí / No / desconoled

**Restricciones detectadas:** (por registrar)
- ......
- ......

**Evidencia de funcionamiento real:** (por registrar)
- ......
- ......

### 3.2. Moderno Play — play.moderno.com.ar

**Tipo de página:** (por registrar)

**Funcionalidades observables:** (por registrar)
- ......
- ......
- ......

**Registro e inicio de sesión:** (por registrar)
- Formulario registro: Sí / No
- Formulario login: Sí / No
- Campos identificables: ......

**Acceso sin credenciales:** (por registrar)
- Acciones probables: ......
- Restricciones: ......
- Pantallas accesibles: ......

**Dependencias Moderno ID:** (por registrar)
- Referencia identificada: Sí / No
- ¿Condicionado al login?: Sí / No / desconoled

**Restricciones detectadas:** (por registrar)
- ......
- ......

**Evidencia de funcionamiento real:** (por registrar)
- ......
- ......

### 3.3. Moderno Hosting Premium — hosting.moderno.com.ar

**Tipo de página:** (por registrar)

**Funcionalidades observables:** (por registrar)
- ......
- ......
- ......

**Registro e inicio de sesión:** (por registrar)
- Formulario registro: Sí / No
- Formulario login: Sí / No
- Campos identificables: ......

**Acceso sin credenciales:** (por registrar)
- Acciones probables: ......
- Restricciones: ......
- Pantallas accesibles: ......

**Dependencias Moderno ID:** (por registrar)
- Referencia identificada: Sí / No
- ¿Condicionado al login?: Sí / No / desconoled

**Restricciones detectadas:** (por registrar)
- ......
- ......

**Evidencia de funcionamiento real:** (por registrar)
- ......
- ......

### 3.4. Moderno Mercatto — mercatto.moderno.com.ar

**Tipo de página:** (por registrar)

**Funcionalidades observables:** (por registrar)
- ......
- ......
- ......

**Registro e inicio de sesión:** (por registrar)
- Formulario registro: Sí / No
- Formulario login: Sí / No
- Campos identificables: ......

**Acceso sin credenciales:** (por registrar)
- Acciones probables: ......
- Restricciones: ......
- Pantallas accesibles: ......

**Dependencias Moderno ID:** (por registrar)
- Referencia identificada: Sí / No
- ¿Condicionado al login?: Sí / No / desconoled

**Restricciones detectadas:** (por registrar)
- ......
- ......

**Evidencia de funcionamiento real:** (por registrar)
- ......
- ......

### 3.5. Moderno Pay — pay.moderno.com.ar

**Tipo de página:** (por registrar)
- *Caso especial: autoridad comercial, no producto SaaS convencional*

**Funcionalidades observables:** (por registrar)
- ......
- ......
- ......
- *Enfocarse en: planes, precios, circuitos de contratación, CTA, integraciones visibles*

**Registro e inicio de sesión:** (por registrar)
- Formulario registro: Sí / No
- Formulario login: Sí / No
- Campos identificables: ......

**Acceso sin credenciales:** (por registrar)
- Acciones probables: ......
- Restricciones: ......
- Pantallas accesibles: ......
- *Enfocarse en: flujo de contratación, suscripciones, pagos*

**Dependencias Moderno ID:** (por registrar)
- Referencia identificada: Sí / No
- ¿Condicionado al login?: Sí / No / desconoled

**Restricciones detectadas:** (por registrar)
- ......
- ......

**Evidencia de funcionamiento real:** (por registrar)
- ......
- ......
- *Enfocarse en: modalidad comercial, integración con otros productos, autoridad de precios*

## 4. CLAFES FUNCIONALES POSIBLES

Para cada producto, clasificar en una sola opción:

1. **fully-functional**: Aplicación completa accesible sin credenciales
2. **limited-access**: Aplicación con funcionalidades parcialmente accesibles
3. **login-required**: Acceso requiere autenticación/registro
4. **maintenance-or-coming-soon**: Página de mantenimiento o lanzamiento próximo
5. **error-or-unavailable**: Página de error o producto no disponible

## 5. LIMITACIONES
- Sin credenciales de acceso proporcionadas
- Sin ejecución de JavaScript complejo ni interacción profunda
- Sin test de flujos completos de usuario
- Basado únicamente en observación de la página cargada en HTTP GET

---
*Informe generado para FASE 1B — Verificación Funcional de los Cinco Productos*
*Restricción: Solo observación visual. No modificar código ni fuentes de productos.*
*Fecha: Dec 12 2026*
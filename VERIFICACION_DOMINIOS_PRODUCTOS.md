# VERIFICACIÓN DE DOMINIOS Y PRODUCTOS

## 1. OBJETIVO
Verificar individualmente cada dominio de producto y diferenciar acceso a aplicación de posibilidad de contratación comercial, para determinar qué productos pueden presentarse como AVAILables en moderno.com.ar.

## 2. PRODUCTOS A VERIFICAR

Los 5 dominios principales del catálogo verificado:
1. `access.moderno.com.ar` - Moderno Access
2. `play.moderno.com.ar` - Moderno Play
3. `hosting.moderno.com.ar` / `host.moderno.com.ar` - Hosting Premium
4. `mercatto.moderno.com.ar` - Mercatto
5. `pay.moderno.com.ar` - Moderno Pay

## 3. PARA CADA DOMINIO: DATOS A REGISTRAR

### 3.1. Información técnica DNS
- **Registrador**: Compañía que gestiona el dominio
- **Registros A/CNAME**: A qué IP(s) apunta
- **Fecha de registro**: Cuándo fue registrado por primera vez
- **Fecha de expiración**: Cuándo vence el registro
- **Nameservers**: Nameservers configurados
- **DNSSEC**: Si está habilitado

### 3.2. Información TLS/SSL
- **Emisor**: Autoridad certificadora
- **Fechas de vigencia**: Fecha de emisión y expiración
- **Tipo de certificado**: DV (Domain Validation), OV (Organization Validation), EV (Extended Validation)
- **Compatibilidad**: Navegadores, dispositivos móviles

### 3.3. Respuestas HTTP
- **HTTP HEAD**: Código de estado, headersServer, X-Powered-By, etc.
- **HTTP GET contenido**: Qué carga la página (React, HTML estático, PHP, etc.)
- **Contenido visible**: Título, formularios, funcionalidades a la vista
- **Redirecciones**: A dónde llevan los redirects (si los hay)
- **Errores**: NaN, consolas de desarrollador, recursos faltantes

### 3.4. Página de destino y funcionalidades
- **Tipo de página**: Landing de producto, app full, área de login, en mantenimiento
- **Funcionalidades visibles**: Qué se puede ver/sin login
- **Área de cliente**: Si hay acceso a cuenta/perfil
- **Formulario de inscripción/contratación**: Si está visible y funcional
- **Precios y planes**: Si aparecen precios o se requiere login

### 3.5. Acceso y registro
- **Posibilidad de crear cuenta**: ¿Se puede registrar nuevo usuario?
- **Login existente**: ¿Hay credenciales de acceso conocidas?
- **Roles o permisos**: Diferentes niveles de acceso
- **Prueba gratuita o demo**: Si está disponible para probar

### 3.6. Función real del CTA
- **CTA texto**: Qué dice el botón (Inscribirse, Contratar, Entrar, etc.)
- **Destino del CTA**: A qué URL o ruta dirige
- **Qué ocurre al hacer clic**: ¿Abre app, muestra formulario, login requerido?
- **Disponibilidad comercial**: Si el CTA lleva a una oferta contratable o solo a información

### 3.7. Disponibilidad comercial demostrable
- **Se pueden contratar planes/servicios**: Hay proceso de pago activo
- **Se ven precios públicamente**: Planes y tarifas visibles sin login
- **Hay circuito de venta**: Gateway de pago, formulario de suscripción activo
- **No comercial**: Solo acceso a aplicación, sin circuito de venta visible

## 4. CLASES DE RESULTADO

### 4.1. AVAILABLE (Disponible con CTA)
- **Condiciones**: Dominio operativo, funcionalidades accesibles, circuito de contratación visible
- **CTA en landing**: Permitido y funcional
- **Ejemplo**: Moderno Access, Moderno Play (según verificación previa)

### 4.2. ACCESO A APLICACIÓN (Sin CTA comercial)
- **Condiciones**: Dominio operativo, se puede entrar a la aplicación, pero no se ve circuito de contratación
- **CTA en landing**: "Entrar" o "Acceder" direccionando a la app, sin planes/precios
- **Diferencia clave**: El usuario puede usar la herramienta, pero no hay oferta comercial directa en esa página

### 4.3. NO VERIFICADO (Sin CTA)
- **Condiciones**: DNS OK, HTTPS OK, pero contenido vacío, 403, en mantenimiento, sin definir
- **CTA en landing**: Sin CTA de inscripción/contratación
- **Justificación**: No hay evidencia suficiente de disponibilidad comercial

### 4.4. SIN DISPONIBILIDAD (Bloqueado)
- **Condiciones**: DNS OK, HTTPS falla, 404, dominio aparcado, sin contenido
- **CTA en landing**: Sin CTA, solo información descriptiva
- **Justificación**: No cumplir regla "No inventar tecnologías"

## 5. DIFERENCIACIÓN CLAVE

### 5.1. Acceso a aplicación vs. Contratación comercial

| Característica | Acceso Aplicación | Contratación Comercial |
|---|---|---|
| **CTA principal** | "Entrar", "Acceder", "Probar" | "Contratar", "Suscribirse", "Inscribirse" |
| **Se ven precios** | No (o requiere login) | Sí, públicamente |
| **Tiene formulario** | De login o uso de app | De inscripción o pago |
| **Gateway de pago** | No visible | Sí, activo |
| **En landing** | Se muestra funcionalidad | Se muestra oferta comercial |

### 5.2. Ejemplo práctico
- **access.moderno.com.ar**: Probablemente "Acceso Aplicación" - se entra al sistema de control de accesos, pero la contratación quizás sea vía Moderno Pay o contacto directo
- **play.moderno.com.ar**: Probablemente "Acceso Aplicación" - se juega en navegador, modelo gratuito o freemium
- **hosting.moderno.com.ar**: Probablemente "Contratación Comercial" - se contratan servidores/dominios, hay planes y precios visibles
- **mercatto.moderno.com.ar**: Por definir - podría ser híbrido
- **pay.moderno.com.ar**: Definitivamente "Contratación Comercial" - es la autoridad de precios y suscripciones

## 6. PROTOCOLO DE VERIFICACIÓN A EJECUTAR

### 5.1. Para cada dominio ejecutar:

#### Técnico:
1. `dig <dominio>` - registrar IPs y registros
2. `openssl s_client -connect <dominio>:443 -servername <dominio>` - verificar certificado
3. `curl -I https://<dominio>` - headers y código de estado
4. `curl -s https://<dominio>` - contenido visible
5. Analizar si hay rutas de contratación visibles

#### Comercial:
1. Buscar si hay planes/precios visibles públicamente
2. Identificar si hay formulario de inscripción/registro
3. Verificar si hay integración con Moderno Pay para pagos
4. Determinar si el CTA conduce a circuito de venta

### 5.2. Clasificar según resultado:
- **AVAILABLE**: Dominio operativo + circuito comercial visible + CTA funcional
- **ACCESO A APLICACIÓN**: Dominio operativo + aplicación funcional + sin circuito comercial visible
- **NO VERIFICADO**: Sin evidencia suficiente
- **SIN DISPONIBILIDAD**: Errores técnicos, 404, sin HTTPS

## 6. PROPUESTA INICIAL DE CLASIFICACIÓN (SIN VERIFICACIÓN NUEVA)

Basado en el estado previo del código y auditorías:

| Producto | Dominio | Clasificación Preliminar | Justificación |
|---|---|---|---|
| Moderno Access | access.moderno.com.ar | **AVAILABLE** ✅ | Evidencia consistente en 3 fuentes, dominios operativos previos |
| Moderno Play | play.moderno.com.ar | **AVAILABLE** ✅ | Evidencia consistente en 3 fuentes, dominios operativos previos |
| Hosting Premium | hosting/moderno.com.ar | **AVAILABLE** ⚠️ | Evidencia en 3 fuentes, pero requiere verificar dominio operativo actual |
| Mercatto | mercatto.moderno.com.ar | **NO VERIFICADO** ⚠️ | Inconsistencia isActiveByDefault, dominio status desconocido actual |
| Moderno Pay | pay.moderno.com.ar | **AVAILABLE** ⚠️ | Es autoridad comercial, pero requiere verificar en todas fuentes |

### 6.1. Esta clasificación es PRELIMINAR y SUJETA A CAMBIO
- **Requiere**: Ejecución del protocolo de la Sección 5.1
- **Objetivo**: Determinar clasificación final según evidencia técnica y comercial
- **Restricción**: No modificar estados en products.ts hasta tener evidencia nueva

## 7. LIMITACIONES
- Sin ejecuciones reales de comandos DNS/HTTP en este entorno
- Basado en estado anterior del código y auditorías del repositorio
- Requiere verificación técnica externa para clasificación definitiva
- La distinción "acceso vs comercial" es clave para no presentar como disponible lo que solo es de uso

## 8. PRÓXIMOS PASOS
1. Ejecutar verificaciones técnicas de los 5 dominios
2. Determinar clasificación comercial para cada uno
3. Diferenciar acceso a aplicación de contratación
4. Definir CTA apropiado en landing pages según clasificación
5. Actualizar products.ts y ecosistema.ts según evidencias nuevas (si las hay)
6. Documentar clasificación final en DECISIONES_PENDIENTES_CATALOGO.md

---
*Informe generado como parte del PROMPT — Resolución de Bloqueos del Catálogo Moderno Tech*
*Restricción: Solo investigación documental. No se modificaron códigos ni fuentes de productos.*
*Fecha: Dec 12 2026*
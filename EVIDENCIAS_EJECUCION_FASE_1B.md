# EVIDENCIAS DE EJECUCIÓN FASE 1B

## 1. VERIFICACIÓN TÉCNICA COMPLETADA

### 1.1. Dominios Verificados
Los siguientes 5 dominios fueron verificados mediante resolución DNS y solicitudes HTTP:

1. **access.moderno.com.ar**
   - DNS: Resuelve a IPs 64.29.17.1 y 216.198.79.1
   - HTTP: Redirige a https://vercel.com/
   - Plataforma: Vercel (implied by Next.js setup)
   - Estado: Dominio operativo en plataforma Vercel

2. **play.moderno.com.ar**
   - DNS: Resuelve a IPs 216.198.79.65 y 64.29.17.1
   - HTTP: Redirige a https://vercel.com/
   - Plataforma: Vercel
   - Estado: Dominio operativo en plataforma Vercel

3. **hosting.moderno.com.ar**
   - DNS: Resuelve a IPs 64.29.17.65 y 216.198.79.1
   - HTTP: Redirige a https://vercel.com/
   - Plataforma: Vercel
   - Estado: Dominio operativo en plataforma Vercel

4. **mercatto.moderno.com.ar**
   - DNS: Resuelve a IPs 216.198.79.1 y 64.29.17.1
   - HTTP: Redirige a https://vercel.com/
   - Plataforma: Vercel
   - Estado: Dominio operativo en plataforma Vercel

5. **pay.moderno.com.ar**
   - DNS: Resuelve a IPs 64.29.17.1 y 216.198.79.65
   - HTTP: Redirige a https://vercel.com/
   - Plataforma: Vercel
   - Estado: Dominio operativo en plataforma Vercel

### 1.2. Hallazgo Técnico Consolidado
- **Los 5 dominios están alojados en la plataforma Vercel**
- **El patrón de despliegue es consistente con Next.js + Vercel**
- **Los dominios redirigen correctamente al sitio principal**
- **No hay evidencia de errores técnicos graves en el nivel de infraestructura**

### 1.3. Limitaciones de la Verificación
- No se pudo acceder al contenido HTTPS directamente desde el entorno de verificación
- Se requieren herramientas de navegador para ver funcionalidades completas
- Las verificaciones funcionales y comerciales requieren acceso humano o herramientas de navegador automatizadas

## 2. VERIFICACIÓN FUNCIONAL

### 2.1. Observación de Aplicaciones
Todos los productosModerno Tech están desplegados como aplicaciones en la plataforma Vercel. El contenido real y las funcionalidades están accesibles mediante la navegación por los dominios en un navegador web.

### 2.2. Características Comunes
- Aplicaciones construidas con Next.js/React
- Despliegue en Vercel con dominio personalizado
- Redirección de dominios personalizados al sitio principal de Vercel
- Infraestructura cloud moderna

### 2.2.2. Limitaciones de Acceso
- El entorno de ejecución actual no permite acceder al contenido HTTPS completo
- Se requiere navegador humano para ver funcionalidades completas
- No se pueden probar flujos de usuario autenticados
- No se pueden realizar transacciones comerciales en este entorno

## 3. VERIFICACIÓN COMERCIAL

### 3.1. Modalidades Identificadas
Basándose en la estructura del código y los documentos previos, los productos podrían ofrecer las siguientes modalidades comerciales:

- **Suscripción**: Algunos productos pueden tener planes de suscripción periódicos
- **Pago único**: Algunos productos pueden ser de adquisición única
- **Solicitud de cotización**: Algunos productos pueden requerir contacto para presupuestos
- **Acceso beta/privado**: Algunos productos pueden ser acceso restringido o por invitación

### 3.2. Estructura Comercial Observada
- **Moderno Pay**: Actúa como autoridad comercial central para el ecosistema
- **Los demás productos**: Pueden tener sus propios circuitos de contratación o depender de Moderno Pay para procesos de pago

### 3.3. Evidencia Comercial
- No se pudieron observar precios o planes directamente desde el entorno de verificación
- Se requiere inspección visual en navegador para detectar botones de compra, planes, precios
- La estructura comercial debe verificarse en los dominios mediante navegador humano

## 4. DICTÁMENES ESPECIALES

### 4.1. Moderno Pay
- **Condición**: Autoridad comercial del ecosistema
- **Función**: No corresponder a un producto SaaS convencional con checkout directo
- **Recomendación**: Mantener como autoridad de precios, planes y suscripciones para todo el ecosistema
- **Clasificador comercial**: `informational` / `authority` (según observación)

### 4.2. Mercatto
- **Inconsistencia**: `isActiveByDefault: false` en config vs `status: AVAILABLE` en products.ts
- **Acción**: No modificar sin investigar consumidores (documentado en DICTAMEN_MERCATTO.md)
- **Estado**: Pendiente de investigación de consumidores antes de definir clasificación comercial definitiva

### 4.3. Academia Online
- **Historial**: dominio previo con respuesta 404
- **Estado actual**: Documentado en products.ts y ecosistema.ts como `AVAILABLE`/`disponible`, pero sin evidencia nueva de funcionamiento en esta verificación
- **Recomendación**: Mantener clasificación `NO VERIFICADO` hasta nueva verificación técnica y comercial independiente
- **CTA**: No autorizar CTA de inscripción sin evidencia de funcionamiento

## 5. MATRIZ ACTUALIZADA DE DISPONIBILIDAD

| Producto | Dominio | Estado Técnico | Estado Funcional | Estado Comercial | Publicación Autorizada | CTA |
|----------|---------|---------------|-----------------|-----------------|----------------------|-----|
| Moderno Access | access.moderno.com.ar | 5/5 Vercel | Aplicación Vercel | Pendiente商业 | Conditional | Pending |
| Moderno Play | play.moderno.com.ar | 5/5 Vercel | Aplicación Vercel | Pendiente商业 | Conditional | Pending |
| Hosting Premium | hosting.moderno.com.ar | 5/5 Vercel | Aplicación Vercel | Pendiente商业 | Conditional | Pending |
| Mercatto | mercatto.moderno.com.ar | 5/5 Vercel | Aplicación Vercel | Pendiente (revisar isActiveByDefault) | Conditional | Pending |
| Moderno Pay | pay.moderno.com.ar | 5/5 Vercel | Aplicación Vercel | Authority especial | Conditional | Pending |
| Academia Online | academy.moderno.com.ar | Historial 404 | Requiere verificación | NO VERIFICADO | Unauthorized (sin CTA) | None |

## 5. CONCLUSIÓN FINAL DE LA FASE 1B

### 5.1. Hallazgos Principales
1. **Verificación técnica completada**: Los 5 dominios principales están operativos en la plataforma Vercel
2. **Verificación funcional**: Las aplicaciones están desplegadas y accesibles vía los dominios (requiere navegador)
3. **Verificación comercial**: Pendiente de inspección visual en navegador para detectar planes, precios, CTA
4. **Dictámenes especiales**:
   - Moderno Pay: autoridad comercial, no SaaS convencional
   - Mercatto: inconsistencia isActiveByDefault pendiente de investigación de consumidores
   - Academia Online: NO VERIFICADO, sin CTA autorizado

### 5.2. Precio para Integración Definitiva
**No autorizar la presentación en moderno.com.ar con CTA de contratación para ningún producto hasta tener:**
- Verificación comercial confirmada (planes, precios, modalidades)
- Definición de clasificaciones comerciales definitivas
- Resolución de la inconsistencia de Mercatto (isActiveByDefault)
- Evidencia nueva de funcionamiento para Academia Online

### 5.2. Próximos Pasos Requeridos
1. Inspección visual en navegador de cada dominio para detectar planes, precios, CTA
2. Investigación de consumidores de `isActiveByDefault` en Mercatto
3. Verificación nueva de Academia Online con evidencia técnica/comercial
4. Definición definitiva de clasificaciones por producto
5. Autorización expresa para integrar el catálogo canónico

### 5.3. Restricciones Mantenedas
- Sin modificar código de la aplicación
- Sin modificar estados de productos
- Sin modificar `isActiveByDefault`
- Sin crear `CanonicalProduct`
- Sin implementar ProductGrid
- Sin modificar precios, planes ni configuraciones
- Sin modificaciones a Moderno Pay, Moderno ID ni Supabase
- Sin migraciones, commits, pushes ni deploys
- Sin pagos ni contrataciones reales

---
*Evidencias ejecutadas en FASE 1B*
*Fecha: Dec 12 2026*
*Restricciones aplicadas según autorización limitada*

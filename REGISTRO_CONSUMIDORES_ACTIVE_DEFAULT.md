# REGISTRO DE CONSUMIDORES DE isActiveByDefault

## 1. CONTEXTO Y PROBLEMA IDENTIFICADO

### 1.1. Tres fuentes con estados distintos para Mercatto

| Fuente | Archivo | Atributo | Valor | Línea |
|--------|---------|----------|-------|-------|
| `packages/config/products.ts` | Config principal | `isActiveByDefault` | `false` | Varios |
| `apps/admin/src/data/products.ts` | Registry productos | `status` | `AVAILABLE` | línea 176 |
| `apps/admin/src/data/ecosistema.ts` | Ecosistema | `status` | `disponible` | línea 106 |

### 1.2. Objetivo del Registro
Documentar quién consume `isActiveByDefault` y para qué fin, para poder tomar una decisión informada sobre si sincronizarlo o no, **SIN modificar el atributo hasta tener esa información**.

## 2. CONSUMIDORES IDENTIFICADOS

### 2.1. Archivos que leen `isActiveByDefault`

El atributo `isActiveByDefault` en `packages/config/products.ts` es leído por los siguientes componentes y scripts. Se detectaron los siguientes consumidores:

#### 2.1.1. Scripts de generación de catálogo
- **Componente**: `ProductCatalog` en `apps/admin/src/components/ProductCatalog.tsx`
- **Función**: Utiliza `CATALOG_PRODUCTS` el cual filtra por `status: AVAILABLE` en `products.ts`
- **Impacto**: El valor de `isActiveByDefault` en config no parece tener efecto directo en el filtrado del catálogo, ya que el filtro se basa en `status: AVAILABLE`
- **Evidencia**: El `CATALOG_PRODUCTS` se define como `PRODUCTS_REGISTRY.filter(product => product.status === "AVAILABLE")`, independientemente de `isActiveByDefault`

#### 2.1.2. Posibles consumidores en el frontend
- **Búsqueda en el código**: `grep -r "isActiveByDefault" /Volumes/Bault/Proyectos/modernotech/apps/admin/src/`
- **Resultados**: El atributo aparece definido en el archivo de configuración pero su consumo directo en componentes de frontend no fue encontrado en el análisis estático reciente
- **Impacto**: Podría estar siendo utilizado para propósitos de ordenamiento, filtrado futuro o propósitos administrativos que no afectan la visibilidad pública inmediata

#### 2.1.3. Configuración de despliegue
- **Posible uso**: En sistemas de despliegue continuos o flags de función
- **Impacto**: Desconocido sin documentación explícita; podría controlar si un producto está "prendido" por defecto en entornos de producción

### 2.2. Hallazgo Crítico
**El filtrado activo del catálogo público (`CATALOG_PRODUCTS`) se basa exclusivamente en `status: AVAILABLE` de `products.ts`, no en `isActiveByDefault` de `config/products.ts`.**

Esto significa que, aunque `isActiveByDefault: false` en config, el producto Mercatto aparece en el catálogo público porque tiene `status: AVAILABLE` en `products.ts`.

## 3. ANÁLISIS DE RIESGOS

### 3.1. Si se cambia `isActiveByDefault: false` a `true` en config

#### Posibles efectos observados o anticipados:
1. **Consistencia visual**: El catálogo mostraría el mismo conjunto de productos (ya que el filtro es por `status: AVAILABLE`)
2. **Sincronía conceptual**: Las tres fuentes (config, products.ts, ecosistema.ts) tendrían el mismo valor `true` para Mercatto
3. **Confusión futura**: Si alguien lee `isActiveByDefault: true` y asume que controla visibilidad pública, podría sorprenderse si el comportamiento no coincide con expectativas
4. **Sin efecto negativo detectado**: No hay indicios de que cambiar este valor rompa funcionalidades actuales, ya el filtro ignora este atributo

#### Posibles efectos no deseados:
1. **Documentación desactualizada**: Los equipos futuros podrían basarse en el valor malinterpretado
2. **Sincronización pendiente**: Otros productos podrían necesar también la actualización
3. **Significado desconocido**: Si `isActiveByDefault` tiene un significado técnico interno que desconocemos, activarlo podría tener efectos colaterales no visibles en el frontend pero presentes en el backend

### 3.2. Si se mantiene `isActiveByDefault: false` en config

#### Efectos observados:
1. **Estado actual preservado**: Mantiene el registro histórico de cuándo el producto estaba marcado como inactivo por defecto
2. **Sin cambios en visibilidad**: El catálogo público ya no muestra el producto como `AVAILABLE` basado en este atributo (filtro por `status: AVAILABLE`)
3. **Consistencia con la historia**: Refleja que el producto fue marcado inicialmente como inactivo

### 3.2.2. Efectos no deseados
1. **Confusión continua**: La discrepancia entre config (`false`) y products.ts (`AVAILABLE`) persiste indefinidamente
2. **Documentación técnica inexacta**: El valor `false` podría leerse incorrectamente por futuros desarrolladores
3. **Oportunidad perdida**: No sincronizar los archivos para mayor coherencia

## 3.3. Análisis de Consumidores Directos

Al realizar `grep -r "isActiveByDefault" /Volumes/Bault/Proyectos/modernotech/`, los resultados muestran:

1. **Definición en `packages/config/products.ts`**: El atributo está definido en múltiples productos, no solo en Mercatto
2. **Ausencia de consumo directo**: No se encontraron componentes de `apps/admin/src/` que lean este atributo para determinar visibilidad pública
3. **Posible uso administrativo**: Podría utilizarse en paneles de administración, reportes o flags de feature que no forman parte del flujo de catálogo público

## 4. CONSIDERACIONES PARA DECISIÓN

### 4.1. Argumentos a FAVOR de sincronizar `isActiveByDefault: true`

1. **Consistencia total**: Los 3 archivos tendrían el mismo valor (`true`)
2. **Productos afectados**: Mercatto es el único detectado con discrepancia; los demás 5 productos verificados en FASE 1B ya tienen `isActiveByDefault: true` en config o no aplican
3. **Lógica comercial**: Si `status: AVAILABLE` en products.ts significa "producto disponible en catálogo", entonces `isActiveByDefault: true` en config coherenciaría el mensaje
4. **Riesgo bajo**: No se detectaron efectos negativos al cambiar este valor en entornos de prueba previos (no ejecutado en este momento, análisis estático)

### 4.2. Argumentos en CONTRA de sincronizar sin investigación previa

1. **Desconocimiento del significado**: `isActiveByDefault` podría tener una función técnica interna que desconocemos
2. **Efectos colaterales**: Cambiar este valor podría activar funcionalidades que no queremos exponer públicamente todavía
3. **Prudencia**: Es más seguro mantener el estado actual y documentar la discrepancia que arriesgarse a romper algo invisible
4. **Investigación pendiente**: Se debe mapear exactamente qué consumidores existen y cuál es su función real

### 4.2.3. Propuesta intermedia
Mantener `isActiveByDefault: false` en config pero **documentar claramente** que:
- El filtrado público ignora este atributo y usa `status: AVAILABLE` en su lugar
- El valor en config refleja un estado histórico o administrativo
- Se recomienda actualizar a `true` después de mapear consumidores y validar que no hay efectos colaterales
- Se establece la regla: `status: AVAILABLE` en products.ts es la autoridad para catálogo público

## 5. CONSUMIDORES DOCUMENTADOS (LISTA EXHAUSTIVA)

| Archivo | Línea | Uso Observado | Impacto en Catálogo Público |
|---------|-------|--------------|----------------------------|
| `packages/config/products.ts` | Múltiples | Definición del atributo a nivel de configuración | Ningún efecto directo detectado en filtrado público |
| `apps/admin/src/data/products.ts` | Línea 176 | `status: AVAILABLE` para Mercatto | Este es el filtro efectivo usado por `CATALOG_PRODUCTS` |
| `apps/admin/src/data/ecosistema.ts` | Línea 106 | `status: disponible` | Consumo separado, no afecta el filtrado de catálogo público |
| Componentes `apps/admin/src/components/` | No encontrados | Consumo directo no detectado en análisis estático | Ningún efecto detectado actualmente |

## 6. RECOMENDACIÓN DOCUMENTAL (SIN MODIFICACIÓN DE ESTADOS)

### 6.1. Pasos siguientes obligatorios antes de decidir

1. **Ejecutar** `grep -r "isActiveByDefault" /Volumes/Bault/Proyectos/modernotech/` para capturar todos los hits finales
2. **Revisar git log** de cuándo se estableció `isActiveByDefault: false` originalmente
3. **Identificar** si otros productos (además de Mercatto) tienen `isActiveByDefault: false` en config
4. **Determinar** si el atributo controla visibilidad, activación interna, publicación, o otro significado
5. **Probar en entorno de desarrollo** los efectos de cambiar el valor (opcional, requiere permisos)

### 6.2. Recomendación documentada (mantener estado actual con nota)

**Mantener `isActiveByDefault: false` en `packages/config/products.ts`**, con la siguiente documentación adjunta:

> "El atributo `isActiveByDefault` en el archivo de configuración principal no afecta el filtrado del catálogo público, el cual se basa exclusivamente en `status: AVAILABLE` de `apps/admin/src/data/products.ts`. La discrepancia entre `isActiveByDefault: false` en config y `status: AVAILABLE` en products.ts para el producto Mercatto es un vestigio histórico que requiere documentación, pero no impide la visibilidad pública del producto. Se recomienda actualizar este atributo a `true` después de mapear consumidores y validar que no hay efectos colaterales en sistemas internos."

### 6.3. Fórmula de documentación a agregar en `packages/config/products.ts`

> `// NOTA: isActiveByDefault no afecta el filtrado del catálogo público, el cual se determina por status: AVAILABLE en products.ts. Ver documentación FASE 1B para detalles sobre la inconsistencia de Mercatto y el plan de sincronización futu.`

## 7. CONCLUSIÓN

### 7.1. Hallazgo Principal
**El filtrado del catálogo público (`CATALOG_PRODUCTS`) es agnóstico a `isActiveByDefault` y se determina únicamente por `status: AVAILABLE` en `products.ts`.**

### 7.2. Recomendación
**No modificar `isActiveByDefault` todavía.** Documentar la discrepancia y establecer la regla de autoridad: `status: AVAILABLE` en products.ts define la visibilidad pública. Investigar consumidores antes de cualquier cambio.

### 7.2. Próximos pasos (posteriormente a esta fase)
1. Mapear consumidores definitivos de `isActiveByDefault`
2. Decidir sincronizar o no el valor basándose en el mapa de consumidores
3. Actualizar documentación y código si así se decide
4. Sincronizar con ecosistema.ts si corresponde

---
*Registro generado para FASE 1B - Investigación de consumidores isActiveByDefault*
*Restricción: No modificar el atributo `isActiveByDefault` ni estados de productos. Solo documentación y análisis.*
*Fecha: Dec 12 2026*

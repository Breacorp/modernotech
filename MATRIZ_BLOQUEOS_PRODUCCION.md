# MATRIZ DE BLOQUEOS PARA PRODUCCIÓN - FASE D2

## Objetivo
Clasificar cada hallazgo encontrado durante la auditoría D1 y D2 en niveles de criticidad, diferenciando entre errores que bloquean el despliegue, los que son importantes pero no bloqueantes y las mejoras posteriores.

---

## 1. Clasificación de Niveles

| Nivel | Descripción | Acción Requerida | Ejemplo |
|-------|-------------|------------------|---------|
| **P0 - Crítico** | Errores que impiden o riesgan un despliegue producción | **Detenerse**. Requerir corrección o decisión documentada antes de ANY despliegue. | Errores TypeScript que rompen compilación, enlaces rotos mayor, formularios enganosos. |
| **P1 - Bloqueante para Producción** | Problemas que deben resolverse antes de considerar producción, pero que no detienen el proceso técnico de inmediato | **Resolver antes de producir**. Planificar corrección en próxima iteración. | Enlaces a dominios sin implementar, limitaciones de funcionalidad documentadas, fallos de accesibilidad menores. |
| **P2 - Importante, no bloqueante** | Problemas que mejoran la calidad pero no impiden la producción | **Gestionar en backlog**. Corregir en próxima iteración de mejora. | Core Web Vitals no medidos, pequeñas mejoras de UI/UX, optimizaciones de rendimiento no críticas. |
| **P3 - Mejora Posterior** | Elementos que enriquecen pero no son necesarios para producción mínima | **Gestionar como deseos**. Implementar si hay tiempo y recursos. | Animaciones avanzadas, colores adicionales, contenido extra. |

---

## 2. Matriz de Bloqueos Identificados

| ID | Hallazgo | Nivel | Afecta | Decisión Requerida | Estado Actual |
|----|----------|-------|--------|-------------------|---------------|
| **B01** | 7 errores TypeScript en `ContactoFactorySection.tsx` (TS17008, TS17002, TS1005, TS1109, TS1128) | **P0** | Compilación TypeScript (`tsc --noEmit`) | **Decisión pendiente**: Corregir errores, declarar "known issue", o archivar con documentación. | Archivo `untracked` (nuevo, nunca versionado). `next build` (turbopack) compila OK. |
| **B02** | Enlace Factory `https://factory.moderno.com.ar` en navbar | **P1** | Navegación → destino Factory | **Decisión pendiente**: Mantener con indicador "pending" O retirar temporalmente hasta implementación del dominio. | Enlace documentado en `NAV_LINKS`. Destino sin contenido verificado. |
| **B03** | Formulario `ContactoFactorySection` usa `mailto:` sin backend | **P2** | Funcionalidad de contacto | **Decisión pendiente**: Documentar como limitación. No simular envío exitoso. El estado `submitted` indica apertura de cliente correo. | Funcionalidad documentada y coherente con especificación. Sin backend de envío. |
| **B04** | Core Web Vitals no medidos reproduciblemente | **P3** | Rendimiento / SEO | **Decisión pendiente**: Medir con herramientas disponibles o archivar como mejora posterior. | Entorno sin acceso a Lighthouse/DevTools. Sin banderas rojas en recursos. |
| **B05** | Enlace a dominio sin contenido (potencial) | **P1** | Usabilidad / Navegación | **Decisión pendiente**: Diseño visual "pending" o retirar link hasta implementación Factory. | `factory.moderno.com.ar` sin servicios verificables. |

---

## 3. Diccionario de Decisiones

| Decisión | Opciones | Requerimiento |
|----------|----------|---------------|
| **D01** | **Corregir errores TypeScript** | - Reescribir componente `ContactoFactorySection.tsx` para validar JSX<br>- O declarar "known issue" con documentación<br>- O archivar y mantener `next build` como suficiente | Requiere nueva autorización (Fase D3) |
| **D02** | **Definir política Factory navbar** | - Mantener link con indicador visual "∙ pending" o "∙ Factory"<br>- O retirar link `https://factory.moderno.com.ar` hasta implementación<br>- O cambiar texto a "Factory (por definir)" | Decisión arquitectónica, no técnica. Requiere aprobación de stakeholders. |
| **D03** | **Comunicar limitación formulario** | - Agregar nota al lado del formulario: "Se abre cliente de correo, no hay backend de envío"<br>- O implementar backend después (Fase D4+)| Requerido para gestión de expectativas de usuario. |
| **D04** | **Preparar descriptores Core Web Vitals** | - Configurar Lighthouse CI<br>- Medir y documentar métricas reales<br>- O archivar como "pending medición" | Requiere configuración de herramientas y tiempo. |

---

## 4. Priorización de Acciones

| Orden | ID | Acción | Responsable | Plazo | Dependencias |
|-------|----|--------|-------------|-------|--------------|
| 1 | B01 | Definir política errores TypeScript | Liderazgo técnico | Próxima reunión | Disponibilidad del desarrollador |
| 2 | B02 | Definir política enlace Factory | Liderazgo/producto | Próxima reunión | Decisión D02 |
| 3 | B03 | Comunicar limitación formulario | Equipo de contenido | Inmediata | ninguna |
| 4 | B04 | Considerar medición Core Web Vitals | Equipo de rendimiento | Próximo sprint | Herramientas disponibles |
| 5 | B05 | Definir diseño visual Factory | Equipo de diseño | Próxima reunión | Decisión D02 |

---

## 4. Dictamen de Bloqueos

| Escenario | ¿Desplegar? | Acciones Antes |
|-----------|-------------|----------------|
| **Escenario A**: Errores TypeScript (B01) sin corregir + Factory sin implementar (B02) | ❌ **No** | Pendiente definir ambas políticas |
| **Escenario B**: Errores TypeScript (B01) corregidos + Factory sin implementar (B02) | ⚠️ **A con observaciones** | Mantener enlace pending o retirarlo |
| **Escenario C**: Errores TypeScript (B01) corregidos + Factory implementado (B02 resuelto) | ✅ **Sí** | Producción autorizable |
| **Escenario D**: Cualquier escenario + Formulario `mailto:` sin backend (B03) | ✅ **Sí** (con comunicación) | Comunicar limitación al usuario |

---

## 5. Veredicto Final de Bloqueos

| Veredicto | Condición | Acción |
|-----------|-----------|--------|
| **Bloqueo Total** | Errores P0 sin resolver | Detener despliegue y corregir |
| **Bloqueo Parcial** | Errores P1 sin resolver | Documentar y decidir política |
| **Apto con Observaciones** | P0 resuelto, P1s documentados | Producir con comunicados al usuario |
| **Apto Sin Restricciones** | Todo P0 y P1 resueltos, P2-P3 en backlog | Producción normal |

**Veredicto Actual**: **Bloqueo Parcial** (Escenario: B01 P0 pendiente + B02 P1 pendiente).

La producción no debería autorizarse hasta definir políticas para los bloqueos P0 y P1, aunque la funcionalidad base de la web funciona correctamente.
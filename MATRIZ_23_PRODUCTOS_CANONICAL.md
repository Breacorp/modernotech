# MATRIZ 23 PRODUCTOS CANONICAL

| Producto | domainValidated | technicalStatus | commercialStatus | ctaPolicy | publicationStatus | modalidadComercial | Evidencia |
|----------|-----------------|-----------------|------------------|-----------|-------------------|--------------------|-----------|
| Moderno Access | ✅ | operational | purchasable | comprar | public | -- | HTTP 200 + inspección circuito compra |
| Moderno Play | ✅ | operational | purchasable | entrar | public | -- | HTTP 200 + inspección servicio/cuentas |
| Moderno Cloud | ✅ | operational | purchasable | contratar | public | -- | HTTP 200 + inspección planes/hosting/registro |
| Moderno Mercatto | ✅ | operational | purchasable | comprar | public | -- | HTTP 200 + inspección checkout/pagos |
| **Moderno Pay** | ✅ | operational | **informational** | **consultar** | public | autoridad-institucional | HTTP 200 + **NO** circuito propio verificado |
| Nova AI | ✅ | operational | purchasable | conocer | public | -- | HTTP 200 + inspección copiloto/corporativo |
| Air Gesture | ✅ | operational | purchasable | probar | public | -- | HTTP 200 + inspección funcionalidades gestual |
| Moderno Track | ✅ | informational (nuevo) | informational | consultar | public | -- | HTTP 200 detectado, sin source codebase |
| Academia Online | ❌ | unverified | informational | ninguno | hidden | -- | HTTP 404; docs disponibles, sin circuito |
| Moderno One | ❌ | unverified | not-for-sale | ninguno | hidden | -- | HTTP 404; sin despliegue |
| Cinema Studio AI | ❌ | development | not-for-sale | ninguno | hidden | -- | HTTP 404; flag enabled pero dominio caído |
| Voice AI | ❌ | development | not-for-sale | ninguno | hidden | -- | HTTP 404; flag enabled pero dominio caído |
| Nova Home | ❌ | coming-soon | informational | ninguno | hidden | -- | HTTP 404; "Próximamente", sin CTA |
| Moderno Style & Tech | ❌ | informational (máx) | informational | ninguno | hidden | -- | HTTP 404; `PRIVATE BETA` pero dominio caído |
| Moderno AI | ❌ | unavailable | not-for-sale | ninguno | hidden | -- | HTTP 404; `UNAVAILABLE` + dominio caído |
| Soporte ML | ❌ | unavailable | not-for-sale | ninguno | hidden | -- | HTTP 404; Igual que Moderno AI |
| WaTicket | ❌ | unavailable | not-for-sale | ninguno | hidden | -- | HTTP 404; Igual que Moderno AI |
| Moderno AI Cleaner Pro | ❌ | unavailable | not-for-sale | ninguno | hidden | -- | HTTP 404; Igual que Moderno AI |
| Moderno Weather | ❌ | unavailable | not-for-sale | ninguno | hidden | -- | HTTP 404; Igual que Moderno AI |
| Factory | ✅ (dominio) | unverified (sin codebase) | informational | consultar | hidden | -- | HTTP 200 pero sin repositorio codebase |
| Builder | ✅ (dominio) | unverified (sin codebase) | informational | consultar | hidden | -- | HTTP 200 pero sin repositorio codebase |

| Campo | Valor | Descripción |
|-------|-------|-----------|
| `domainValidated` | ✅ true/❌ false | Si el dominio respondió HTTP 200 o no |
| `technicalStatus` | 6 valores | Estado funcional del producto |
| `commercialStatus` | 5 valores | Modalidad de contratación |
| `ctaPolicy` | 8 valores | Qué CTA mostrarse en interfaz |
| `publicationStatus` | 3 valores | Visibilidad en catálogo público |
| `modalidadComercial` | 3 valores | Sólo Pay: autoridad-institucional vs circuito-propio |

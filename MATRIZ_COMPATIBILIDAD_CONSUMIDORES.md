# MATRIZ DE COMPATIBILIDAD CONSUMIDORES

| Consumidor | Usa canonical-product | Transformación Necesaria | Riesgo de Brecha | Acción |
|------------|--------------------|--------------------------|------------------|--------|
| ProductCard | Sí | Mapear `status`→`technicalStatus`; validar `domainValidated` antes de CTA | **Alto** (fuentes contradictorias) | Implementar adaptador unificador con reglas de desempate: 1) domainValidated:true, 2) commercialStatus!='unavailable', 3) commercialStatus!='development', 4) commercialStatus!='not-for-sale' |
| Landing Hero Grid | Sí (preferente `config`) | Mapear `isActiveByDefault` con mucho cuidado; `domainValidated` preferente | **Medio** (riesgo CTA incorrecto) | Preferir `domainValidated: true` sobre `isActiveByDefault: true`; si ambos falsos, mostrar "informational" |
| Landing SOLUCIONES | No (usa `ecosistema.ts` exclusivo) | Sin transformación | Bajo | Mantener aislado; buen diseño de separación entre secciones |
| Página Detalle | Sí | Mapear `status` AVAILABLE→`operational`, etc. | **Alto** (banner + CTA críticos) | Validar `domainValidated` antes de mostrar cualquier CTA; si no, mostrar banner "informational" con texto explicativo |
| Admin Panel Gestión | Sí (lectura/escritura) | Cuidado con `isActiveByDefault` | **Muy Alto** (admin guarda contradicciones) | **Validación en formulario**: impedir guardar `isActiveByDefault: true` + `status: UNAVAILABLE`; agregar advertencia "Estado contradictorio: producto marcado activo pero dado de baja" |
| Feature Flags | No (independiente) | No determina `commercialStatus` | Bajo | **Recordatorio**: flags controlan desarrollo, no visibilidad pública; `enableVoiceAI: true` no puede tornar Voice AI a `purchasable` |
| Reportes Mensuales | Sí (sobre canónico generado) | Recuento de `commercialStatus` | Bajo | Ejecutar validaciones automáticas (V1-V7) antes de generar reporte; si fallan, human review |
| Script Migración | Sí (lee 3 sources) | Genera canonical-products.json | **Medio** (fuentes pueden tener datos basura) | Ejecutar validaciones V1-V7 antes; si fallan, human review y corregir sources |
| API Pública | Sí (formato transformación) | Transformación a formato API | **Medio-Alto** | Mapear campos canónicos a formato API esperado; field por field validar tipo y rango |
| Sistemas Ticket | No (datos selectivos) | Datos aislados | Bajo | Usar `name` + `description` del canonical cuando sea necesario; no forzar `commercialStatus` |

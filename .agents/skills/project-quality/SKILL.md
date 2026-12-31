---
name: project-quality
description: Revisar calidad proporcional, rutas, integración y preparación de PR sin generar previews parciales.
---

# project-quality

1. Leer AGENTS.md y .agents/WORKFLOW.md; confirmar rama y estado del PR.
2. Revisar diff completo: alcance, secretos, datos privados, archivos generados, dependencias y referencias entre módulos.
3. Comprobar rutas reales de Docusaurus (los prefijos numéricos pueden desaparecer), enlaces dinámicos, estados vacíos y errores.
4. Ejecutar npm ci si procede, npm run typecheck y npm run build si hay terminal. Ejecutar pruebas CORE existentes cuando apliquen. No desactivar enlaces rotos. Para E2E usar Cypress y una suite CORE proporcional; conservar node:test. No agregar cobertura obligatoria ni Playwright.
5. Para UI, revisar PC/móvil, teclado, modo oscuro y persistencia tras recarga. Para APIs, probar éxito, error y falta de conexión. Distinguir revisión estática de prueba real.
6. Preparar lote completo antes de actualizar la rama; preferir una publicación agrupada. Conventional Commits en español.
7. Crear o actualizar PR hacia qa-env (main solo para promoción o migración inicial) con resumen, riesgos y validaciones reales. Consultar CI del último SHA y Vercel cuando corresponda a main; leer logs de fallos y corregir causa.
8. No fusionar sin autorización. Si no se pudo ejecutar un comando o acceder a un preview, indicarlo claramente.

9. Prevenir regresiones del build: usar Array.from al convertir Set/Map o iteradores en arrays; ejecutar el control CORE de patrones y Cypress sobre el build. Revisar selectores estables, alias no reservados, API simulada y datos de recuperación. Si se repite un fallo, inspeccionar DOM/valores y logs antes de modificar assertions. No confundir una búsqueda sintáctica con auditoría semántica completa.

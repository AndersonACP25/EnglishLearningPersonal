---
name: release-security
description: Gestionar CI/CD, dependencias, seguridad y despliegues de ELP sin romper compilación.
---

# release-security

1. Leer AGENTS.md y .agents/WORKFLOW.md; identificar SHA, rama y ejecución afectada.
2. Revisar los logs completos de la etapa fallida y distinguir avisos de errores bloqueantes.
3. Para dependencias, ejecutar npm audit --json, identificar advisories raíz y efectos transitivos. Preferir actualización compatible; usar overrides solo con justificación. No ejecutar npm audit fix --force a ciegas.
4. Generar lockfile con npm, comprobar npm ci, typecheck, build y auditoría posterior. Un informe de cero vulnerabilidades no garantiza seguridad total; verificar regresiones de cambios de versión mayor.
5. Mantener Node.js 22 y Actions compatibles salvo migración justificada. No agregar controles obligatorios sin autorización; mantener onBrokenLinks activo.
6. Para PWA, revisar manifest, service worker, versiones de caché, instalación, recarga y offline de páginas previamente visitadas. No cachear datos privados o de terceros.
7. Agrupar cambios antes de publicar. Consultar CI del último SHA; Vercel se verifica para producción main, no para previews deshabilitados. Revisar logs cuando estén accesibles. Mantener un solo build por ejecución de CI, transferido a Cypress como artefacto del mismo run. No asumir configuración privada.
8. Documentar resultados reales, riesgos pendientes y cambios de configuración. No fusionar ni desplegar manualmente a producción sin autorización.

9. Antes de producción consultar ROADMAP.md y auditorías vigentes. Revisar advisories pendientes y aceptar riesgo residual explícitamente, repetir Lighthouse móvil si hay variación, completar checklist offline físico y A11Y-M01–M07. No confundir build aprobado con despliegue o aceptación final; registrar autorización y SHA desplegado.

10. Conservar informes JSON app/E2E; distinguir avisos directos de entradas propagadas. Ante una actualización propuesta, ejecutar dry-run sin force ni scripts, revisar versión/rangos y regenerar lockfile mediante npm solo si la solución es compatible. Un fallo de consulta no es cero vulnerabilidades. Consultar migration/SECURITY-AUDIT.md y documentar decisión del propietario antes de promover.

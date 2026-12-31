# Auditoría de estabilización — 2026-12-31

## Línea base verificada

Commit `14681556c4857c0d01def86aa972920035c2ac28`, [CI #52982381986](https://github.com/AndersonACP25/EnglishLearningPersonal/actions/runs/52982381986): 62 pruebas CORE aprobadas, typecheck, build y Cypress aprobados.

La auditoría npm de la aplicación reportó 36 entradas (25 altas, 11 moderadas, 0 críticas). Las entradas incluyen propagación por dependencias, no equivalen a 36 fallos independientes ni a explotación comprobada en producción.

| Dependencia con avisos propios | Severidad reportada | Corrección automática reportada |
| --- | --- | --- |
| domutils | Alta | No |
| html-minifier-terser | Alta | No |
| parse5 | Alta | Sí |

Las tres dependencias directas Docusaurus core, preset-classic y plugin-content-docs aparecen afectadas por sus cadenas transitivas; npm reporta fixAvailable=false para ellas. Revisar las rutas de dependencia y compatibilidad antes de cambiar versiones. No aplicar npm audit fix --force ni editar lockfiles manualmente. El sitio es estático, pero el procesamiento de contenido durante build y las herramientas locales siguen expuestos a riesgos de dependencias.

Advertencias observadas: punycode (DEP0040), url.parse (DEP0169), upload-artifact@v4 (runtime Node obsoleto). Investigar origen y versiones compatibles en lote separado; no silenciar advertencias.

## Diagnósticos

- Añadir diagnóstico informativo de locales/parámetros TS sin uso; revisar resultados antes de convertirlo en requisito o eliminar código.
- Añadir auditoría independiente para e2e/Cypress; mantener auditorías informativas sin reducir las comprobaciones CORE.
- Utilidades transversales ya extraídas: arrays, text, clipboard, download.
- Pendiente: revisar diagnóstico del nuevo SHA, comprobar referencias MDX/dinámicas y evaluar correcciones de seguridad con lockfile regenerado por npm y regresión. No declarar saneamiento completo hasta verificarlo.

## Segunda verificación — 2026-12-31

[CI #52984047812](https://github.com/AndersonACP25/EnglishLearningPersonal/actions/runs/52984047812), commit `9a089337edf975e849719a61f4b7240976b9c36c`: 62/62 CORE y 62/62 Cypress. Diagnóstico TypeScript sin errores de locales ni parámetros sin uso. No demuestra ausencia de exportaciones huérfanas ni CSS sin uso. Auditoría E2E: 0 vulnerabilidades reportadas. Auditoría aplicación: 36 entradas, sin cambio.

Cambios de seguimiento: incorporar noUnusedLocals y noUnusedParameters a typecheck obligatorio y eliminar ejecución redundante; actualizar las acciones de artefactos a upload v7 y download v8 (versiones publicadas consultadas en los repositorios oficiales: v7.0.2 y v8.0.2). Validar transferencia de artefactos en el nuevo CI. Los avisos de Node de librerías transitivas no se consideran resueltos. La corrección de parse5 requiere regenerar lockfile con npm; no realizar edición manual ni actualización forzada. Mantener pendiente la mitigación de dependencias y registrar los resultados antes de producción.

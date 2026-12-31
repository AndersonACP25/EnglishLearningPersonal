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

## Tercera verificación y decisión de compatibilidad — 2026-12-31

[CI #52985453713](https://github.com/AndersonACP25/EnglishLearningPersonal/actions/runs/52985453713), commit `0f4ab0049f5cb5a7ded696b26bbc7ab89c0c2bbb`: 62 CORE y 62 Cypress aprobadas. Transferencia de artefactos correcta y sin advertencias de runtime obsoleto de las acciones. El job E2E conserva DEP0005 de Buffer(); no se silenció. Auditoría app: 36 entradas; E2E: 0.

| Paquete instalado | Aviso y decisión |
| --- | --- |
| parse5 7.3.0 | [GHSA-wp8c-jm64-5g84](https://github.com/advisories/GHSA-wp8c-jm64-5g84): corregido en 8.1.1. Cheerio 1.0.0-rc.12 y parse5-htmlparser2-tree-adapter 7.1.0 declaran ^7.0.0; la rama 8.1.1 de hast-util-raw ya está instalada. No forzar cambio mayor sin migrar consumidores y comprobar build. |
| domutils 3.2.2 y 2.8.0 | [GHSA-42h4-gpjh-8xhf](https://osv.dev/vulnerability/GHSA-42h4-gpjh-8xhf): corrección 4.1.0; no hay corrección para 3.x según aviso. No forzar versiones mayores incompatibles con cheerio. |
| html-minifier-terser 7.2.0 y 6.1.0 | [GHSA-rhj3-8v7v-9x9v](https://osv.dev/vulnerability/GHSA-rhj3-8v7v-9x9v): versiones hasta 8.0.0 afectadas, sin corrección automática según auditoría. Evaluar migración upstream de Docusaurus/webpack, no sustituir por otro paquete sin validar API. |

Mitigación provisional: mantener procesamiento de contenido controlado por repositorio, revisar cambios de terceros antes de compilar, no exponer el servidor de desarrollo públicamente ni agregar procesamiento de HTML no confiable. No equivale a corregir las vulnerabilidades. Antes de producción volver a auditar y decidir explícitamente sobre riesgo residual. No hay ejecución npm local disponible en esta sesión; lockfile intacto.

Cobertura adicional: pruebas CORE de portapapeles y descargas, incluidos fallos y liberación de object URLs. Pendiente verificar CI de este lote. La revisión de exportaciones dinámicas y CSS huérfano no es exhaustiva: no eliminar por heurística.

## Fase 6.3

CI 53036578438 confirma 36 entradas app y cero E2E. Se identifican 15 avisos directos en domutils, parse5 y html-minifier-terser. Ver [auditoría de seguridad](SECURITY-AUDIT.md) para versiones y restricciones. Se incorpora evidencia JSON y dry-run no destructivo; no se han modificado dependencias ni aceptado riesgos residuales. R-02 pendiente de decisión después del CI.

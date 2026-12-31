# Roadmap vigente — estabilización y mantenimiento

Referencia: qa-env 02389d8ef3cc8af1dde86ead5eb71b9d65eeb2ef, 31/12/2026. Los planes históricos de migration/ se conservan como evidencia, no como estado actual.

| Fase | Alcance | Estado |
| --- | --- | --- |
| 1 | Modularidad, utilidades, CSS y dependencias | Fusionada, PR #46; riesgo transitivo residual |
| 2 | Rendimiento, caché, responsive, iconos | Fusionada, PR #47; repetir laboratorio móvil |
| 3 | Accesibilidad automatizada, foco, contraste y axe | Fusionada, PR #48; aceptación manual pendiente |
| 4 | Cypress por riesgo, recuperación y prevención | Fusionada, PR #49; 74 CORE y 102 E2E aprobados |
| 5 | README, arquitectura, colaboración, roadmap y agentes | Fusionada, PR #50; CI 53033465374 aprobado |
| 6 | Regresión final y promoción a producción | En curso; lote 6.1 aprobado y 6.2 análisis repetido aprobado; 6.3 diagnóstico aprobado; 6.4 regresión automatizada aprobada; 6.5 preparación documental v2.1.0 en revisión; aceptación manual y riesgo residual pendientes |

## Evidencia de referencia

- [CI final fase 4](https://github.com/AndersonACP25/EnglishLearningPersonal/actions/runs/53031461491): 74/74 CORE, 102/102 Cypress (23 specs, 1:36 reportado), 8 Lighthouse, cero violaciones en seis escenarios axe. Siete resultados incomplete por escenario/regla requieren revisión.
- [Fase 2](migration/PERFORMANCE-AUDIT.md): tamaño 38.422.566 → 30.699.238 bytes (-20,10%) en el cierre de esa fase; no es una medición del build actual.
- Inventario del árbol base: 82 documentos ES, 77 archivos EN; lote 6.1 añade cinco archivos correspondientes (82/82 previstos), 70 lecciones numeradas. No equivale a cotejo lingüístico integral.

## Pendientes y condiciones de fase 6

| ID | Prioridad | Tarea | Evidencia de aceptación |
| --- | --- | --- | --- |
| R-01 | Alta | Rendimiento móvil: diagnóstico de laboratorio concluido, aceptación pendiente | CI 53041109083: medianas 99/100/98, picos no reproducidos, LCP identificado; comprobar candidato y móvil físico antes de GO |
| R-02 | Alta | Revisar 36 entradas npm audit app (25 altas, 11 moderadas) | CI 53037594421: dry-run sin reducción (36 entradas); aceptación explícita del propietario pendiente antes de producción |
| R-03 | Alta | A11Y-M01–M07 | Resultados manuales de teclado, zoom, lector de pantalla, contraste y móvil; revisar incomplete |
| R-04 | Alta | PWA en dispositivo real | Checklist offline, reinicio, modo avión, actualización entre builds y persistencia |
| R-05 | Alta | Regresión funcional ES/EN | CI 53042121974 aprobado (77 CORE/103 E2E); [matriz final](migration/FINAL-REGRESSION.md), smoke candidato pendiente |
| R-06 | Alta | Cinco documentos auxiliares EN localizados | CI 53034726241 aprobado; smoke final pendiente; no certifica cotejo lingüístico |
| R-07 | Media | Cotejo pedagógico contra manual original | Revisar material disponible; mantener pendiente explícito si no se cuenta con fuente |
| R-08 | Media | Exportaciones dinámicas/CSS y crecimiento caché runtime | Diagnóstico antes de eliminar código; no confundir ausencia de referencias con ausencia de uso |
| R-09 | Alta | Promoción qa-env → main y comprobación Vercel | GO explícito del propietario, CI del SHA exacto, deploy correcto y smoke posterior |

Documentos auxiliares EN incorporados en lote 6.1: practice/index.md, practice/pronunciacion.mdx, professional-english/index.md, resources/index.md y vocabulary/index.md. Validación de rutas, anclas e índice aprobada en CI 53034726241; no se modifica la política de fallback.

## Riesgos y decisiones

El cierre de fase 4 (CI 53031461491) registró escritorio 100 en cuatro rutas; móvil inicio ES 49 (LCP 4,92 s, TBT 915,60 ms), EN 68 (LCP 5,08 s), lección 94 y búsqueda 97. No es prueba de causa ni de experiencia de usuarios reales. El job verde no implica rendimiento suficiente. CI 53034726241: móvil ES 74 (TBT 1389,99 ms), EN 100, lección 67 (LCP 5,23 s), búsqueda 98. CI 53035540160: tres muestras por ruta móvil prioritaria, medianas ES 99, EN 99 y lección 95. Primera muestra ES benchmark CPU 507 frente a 2664/2733; coste main.js 3833 frente a 683/689 ms. Se justifica no modificar componentes sin evidencia de regresión persistente. R-01 análisis realizado, revalidación de candidato y smoke móvil pendientes. CI 53038586353 reabre R-01: inicio EN 68/68/68, LCP 5,07 s en las tres muestras, CPU normal y TBT bajo. CI 53041109083 identifica párrafos como LCP y no reproduce picos, con medianas 99/100/98. Se documenta decisión de no refactorizar sin evidencia; causa de picos históricos no confirmada. Aceptación móvil y candidato pendientes.

Auditoría aplicación: 36 entradas reportadas, no 36 explotaciones confirmadas ni necesariamente 36 advisories únicos. El dry-run no encontró corrección automática compatible; no se modifican dependencias. R-02 requiere aceptación explícita del riesgo residual antes de producción; reauditar candidato y reevaluar actualizaciones upstream. Ver [auditoría de seguridad](migration/SECURITY-AUDIT.md). E2E: 0 reportadas. La accesibilidad automatizada no certifica WCAG. Los informes expiran; regenerarlos cuando corresponda.

## Release

No crear v2.1.0 ni promover a main antes de resolver el alcance de traducción y QA final. No declarar producción validada por un PR a QA. Registrar SHA, CI, resultados manuales, riesgos residuales, autorización y despliegue. [CHANGELOG Unreleased](CHANGELOG.md), [notas ES](migration/RELEASE-v2.1.0.md), [notas EN](migration/RELEASE-v2.1.0.en.md) y [plan de publicación/reversión](migration/RELEASE-PLAN-v2.1.0.md) preparados. Comparación de referencia main/PR diverged 55 adelante/5 detrás; verificar sincronización y diff antes de promoción. No se crea tag ni release.

## Después de estabilizar

Priorizar observaciones de uso real y deuda comprobada, no ampliar alcance automáticamente. Nuevas funcionalidades, dependencias, servicios o IA requieren decisión de alcance del propietario. El proyecto mantiene su enfoque personal y estático.

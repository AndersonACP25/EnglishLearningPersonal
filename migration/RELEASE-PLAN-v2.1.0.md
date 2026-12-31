# Plan de publicación y reversión — v2.1.0

Estado: PREPARACIÓN, NO-GO para producción. PR #51 hacia qa-env, CI de referencia 53042121974, SHA 5a3be7dea9af205f4fa8a1637386c88b1a3e68c2. El tag v2.1.0 no se encontró mediante consulta de ref; verificar nuevamente antes de publicar. No se ha enumerado el historial completo de releases.

## Control de ramas

Comparación GitHub main 0b2dbee218e463b43e2186d13a43da135a050d4a → SHA de referencia: diverged, 55 commits por delante y 5 por detrás. Comparación inversa: 5 por delante, archivos reportados 0. Compatible con divergencia de historial de merges, pero no prueba equivalencia de árboles ni ausencia de conflictos. Antes de promoción verificar main y qa-env actualizados, diff efectivo y mergeability, conservar cambios de producción. Si hace falta sincronizar main hacia qa-env mediante PR separado y CI; nunca force push ni sobrescribir main.

## Puertas de aceptación

| Control | Estado inicial | Evidencia requerida |
| --- | --- | --- |
| G-01 PR #51 | Pendiente merge | CI último SHA, revisión y merge del propietario a qa-env |
| G-02 R-01 rendimiento | Pendiente | Revalidar candidato y dispositivo; registrar picos y decisión |
| G-03 R-02 seguridad | Pendiente | Nueva auditoría y aceptación explícita si persisten avisos |
| G-04 R-03 accesibilidad | Pendiente | A11Y-M01–M07, incomplete revisados |
| G-05 R-04 PWA | Pendiente | 14 comprobaciones físicas, actualización entre builds |
| G-06 R-05/R-06 regresión | Pendiente | 14 casos manuales, CI del candidato, smoke bilingüe |
| G-07 R-07/R-08 | Pendiente | Documentar alcance diferido y justificación |
| G-08 R-09 promoción | Pendiente | GO explícito, comparación de ramas, PR qa-env → main, CI de promoción |
| G-09 publicación | Pendiente | Vercel correcto y smoke producción; tag/release exacto |

Consultar [regresión](FINAL-REGRESSION.md), [seguridad](SECURITY-AUDIT.md) y [roadmap](../ROADMAP.md). Los 35 casos/comprobaciones manuales siguen pendientes; no inferir aprobación por CI.

## Secuencia de entrega

1. Fusionar PR #51 solo con CI verde y autorización; registrar SHA qa-env y CI de push. Descargar elp-build del mismo run (retención 1 día) o compilar localmente con Node 22. Para móvil usar origen HTTPS de QA confiable, sin habilitar previews automáticos.
2. Ejecutar aceptación; documentar riesgos y bloqueantes, corregir y revalidar si procede. Registrar GO explícito. Mantener el estado Unreleased hasta confirmación.
3. Revisar el diff real frente a main, comprobar tag y versión interna. El paquete npm privado sigue 0.1.0; no se modifica sin regenerar lockfile con npm. La versión de distribución web se identifica por tag y SHA.
4. Crear PR qa-env → main solo tras GO, con resumen, evidencias y pendientes aceptados; validar CI del último SHA y mergeability. El propietario fusiona.
5. Confirmar Vercel para el SHA fusionado; no asumir preview ni configuración privada. Smoke de inicio ES/EN, búsqueda, lección, traductor con datos ficticios, instalación/actualización PWA y conservación de datos. Confirmar logs y rutas.
6. Solo después, publicar tag/release v2.1.0 del SHA desplegado con notas ES/EN y fecha real. Consolidar CHANGELOG con versión/fecha verificadas mediante el flujo de cambios acordado; evitar redeploy innecesario por documentación. Registrar URL, SHA y CI.

## Reversión

Antes de merge registrar último despliegue estable de Vercel y SHA main, comprobar acceso del propietario a rollback. Si falla despliegue o smoke bloqueante: detener publicación/tag; si está disponible, restaurar el despliegue estable de Vercel con autorización; verificar rutas ES/EN, service worker y estado de datos. Restaurar coherencia del repositorio mediante PR de revert del merge o cambios causantes, revisar diff y CI, fusionar con aprobación y verificar nuevo despliegue. No reescribir historia, borrar datos del navegador ni purgar paquetes offline indiscriminadamente. Una reversión de código no revierte automáticamente localStorage/Cache Storage: probar compatibilidad y actualizaciones del worker, avisar limitaciones, preservar datos. Si ya se publicó una release, registrar incidente y publicar corrección versionada; no mover tag silenciosamente.

## Registro
- SHA candidato / CI:
- Resultado manual y evidencias:
- Riesgo residual aceptado por / fecha / alcance:
- GO propietario / fecha:
- SHA main anterior y despliegue estable:
- PR promoción / CI / SHA fusionado:
- Vercel / smoke:
- Tag / release / fecha:

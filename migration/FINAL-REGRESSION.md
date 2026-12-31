# Regresión final y aceptación — fase 6.4

## Estado de referencia (no candidato final)

CI [53038586353](https://github.com/AndersonACP25/EnglishLearningPersonal/actions/runs/53038586353), SHA 06fabc4e3b4c9a0b3f753761e22281578d5094d7, PR #51 hacia qa-env. Tres jobs correctos, 76 CORE y 103 Cypress aprobados, build ES/EN, 14 auditorías Lighthouse y seis escenarios axe sin violaciones confirmadas. Siete resultados incomplete por escenario/regla requieren revisión humana. Auditoría: 15 avisos únicos, 36 entradas app, cero E2E. El CI no implica aceptación manual ni GO.

## Matriz automatizada de referencia

| ID | Área | Evidencia Cypress del CI | Resultado |
| --- | --- | --- | --- |
| A-01 | Biblioteca, rutas, búsqueda y filtros | library, i18n, search-pagination | Aprobado |
| A-02 | Flashcards, ejercicios y repaso | practice, practice-session | Aprobado |
| A-03 | Conjugaciones y traductor | practice, i18n, translator-api | Aprobado con APIs controladas |
| A-04 | Progreso, exámenes, palabra del día | progress, exams, daily-word | Aprobado |
| A-05 | Notas, favoritos, resaltados y recuperación | notebook, library, highlights, local-recovery | Aprobado |
| A-06 | Exportaciones y respaldos | lesson-export, custom-export, note-export, export-recovery, backup | Aprobado; no prueba PDF guardado por SO |
| A-07 | PWA, descarga, fallo y cancelación | offline, offline-pack | Aprobado con origen aislado; no modo avión físico |
| A-08 | Responsive, foco y accesibilidad | responsive, accessibility, axe-diagnostic | Aprobado en alcance automatizado |
| A-09 | Proyecto y navegación localizada | project, i18n | Aprobado |
| A-10 | CORE, tipos y build | validate job | Aprobado |

Los nombres son specs, no una afirmación de cobertura exhaustiva de cada herramienta. Repetir en el SHA de promoción.

## Preparar entorno de aceptación

Usar el SHA candidato de qa-env después de fusionar PR #51, no el sitio público anterior. En PC con Node 22:

```bash
git checkout qa-env
git pull --ff-only
git rev-parse HEAD
npm run install:all
npm run validate
npm run serve -- --host localhost --port 3000
```

Abrir http://localhost:3000. En otra terminal ejecutar npm run e2e:run si se desea reproducir la suite. Para PWA física usar un origen HTTPS de prueba confiable que sirva ese mismo build, o localhost real en el propio dispositivo; una IP LAN HTTP normalmente no es contexto seguro para service workers. No habilitar previews automáticos ni publicar main para hacer la prueba. Si no hay entorno HTTPS disponible, marcar bloqueado y acordar cómo validar. Usar perfil de prueba y datos ficticios; exportar respaldo privado antes de borrar datos. No subir respaldos personales al repositorio.

## Casos manuales funcionales

Estado inicial de todos los casos: PENDIENTE. Ejecutar ES/EN según aplique, escritorio y móvil real; anotar SHA, dispositivo, OS, navegador/versión, tema, idioma y evidencia.

| ID | Acción | Resultado esperado |
| --- | --- | --- |
| M-01 | Abrir los siete índices; recorrer lecciones y usar anterior/siguiente | 70 numeradas, enlaces y tablas correctos; sin rutas rotas |
| M-02 | Cambiar ES/EN en una lección, abrir los cinco documentos auxiliares | Ruta equivalente, contenido localizado y ejemplos bilingües preservados |
| M-03 | Buscar Present Simple, aplicar categoría/tag, paginar y limpiar | Resultados pertinentes, sin duplicados, navegación y foco correctos |
| M-04 | Flashcards: filtrar, revelar, valorar, repasar y recargar | Categorías individuales, valoración persistente, sesión coherente |
| M-05 | Ejercicios: cambiar categoría/tipo, responder, repetir errores | Evaluación y puntuación correctas; no tipos incompatibles |
| M-06 | Conjugaciones: write, She, interrogativa; copiar y escuchar | Does she write reports? y controles operativos |
| M-07 | Traducir texto ficticio, invertir idioma y probar voz | Resultado o error claro; audio depende de voces, sin pérdida de entrada |
| M-08 | Completar examen, revisar marca, repaso sugerido y palabra del día | Historial y mejores marcas persistentes; rotación local coherente |
| M-09 | Guardar nota, editar desde EN, simular conflicto con segunda pestaña | Datos compartidos por ID; conflicto no sobrescribe silenciosamente |
| M-10 | Guardar favorito, progreso y resaltado; recargar | Favorito y progreso compartidos; resaltado de ruta/idioma, eliminación selectiva |
| M-11 | Exportar dos lecciones y notas filtradas TXT/MD, guardar PDF desde impresión | Contenido/orden correctos, notas privadas excluidas de lecciones, PDF legible |
| M-12 | Exportar JSON ficticio e importar en perfil separado, probar conflicto | Vista previa, validación, decisión de conflicto; no promete copia de todos los datos |
| M-13 | Probar menú, tablas, controles y paneles en 320–425px y escritorio, claro/oscuro | Sin overflow global ni pérdida de acciones; controles táctiles utilizables |
| M-14 | Abrir inicio ES/EN en móvil con carga fría y navegación repetida | Contenido principal visible y controles utilizables; registrar tiempos percibidos y, si es posible, LCP; investigar lentitud reproducible |

## Accesibilidad y PWA

Ejecutar A11Y-M01–M07 de [ACCESSIBILITY-AUDIT.md](ACCESSIBILITY-AUDIT.md), incluidos teclado, zoom real 200/400%, NVDA, contraste de incomplete y forced-colors. Descargar elp-accessibility del CI candidato, revisar cada nodo pendiente y registrar evidencia. No sustituir por viewport Cypress.

Ejecutar los 14 puntos de [OFFLINE-QA-CHECKLIST.md](OFFLINE-QA-CHECKLIST.md): instalación, descarga, reapertura en modo avión, navegación inédita, cancelación, fallo, actualización entre builds, bilingüismo, eliminación y persistencia. Registrar limitaciones de dispositivo o permiso; no marcar aprobado por CI.

## Seguimiento de rendimiento y seguridad

R-01: investigación de laboratorio concluida en CI 53041109083 (77 CORE, 103 E2E, 14 Lighthouse). Medianas móvil ES/EN/lección 99/100/98; los picos de 5 s no se reprodujeron. LCP identificado como párrafos; no se confirma causa histórica. Ver PERFORMANCE-AUDIT.md. Aceptación móvil física y revalidación del candidato pendientes; si se reproduce lentitud, reabrir análisis de trazas. No hay cambio productivo.

R-02: 15 avisos en tres raíces, 36 entradas. Ver SECURITY-AUDIT.md. Reauditar candidato y obtener decisión explícita del propietario si no hay mitigación compatible. Aprobar CI no constituye aceptación de riesgo.

## Registro de ejecución (completar sin datos privados)

| ID | SHA / entorno | Fecha | Estado (PASS/FAIL/BLOCKED/NA) | Evidencia / incidencia |
| --- | --- | --- | --- | --- |
| M-01 | | | PENDIENTE | |
| A11Y-M01 | | | PENDIENTE | |
| PWA-01 | | | PENDIENTE | |

Duplicar filas por caso y entorno. NA requiere justificación; BLOCKED no equivale a aprobado. Corregir defectos bloqueantes y repetir pruebas relacionadas.

## Decisión de publicación

Estado actual: NO-GO para producción; QA puede continuar. Antes de promover: CI completo del SHA candidato, validar R-01 en candidato y dispositivo, aceptación explícita R-02, aceptación manual R-03/R-04/R-05/R-06, documentar R-07/R-08 y revisar [release notes y plan de publicación](RELEASE-PLAN-v2.1.0.md). Los borradores se prepararon en lote 6.5 sin publicar. El propietario autoriza PR qa-env → main y fusión; verificar CI de promoción y Vercel tras merge, luego smoke del despliegue. No crear tag ni release todavía.

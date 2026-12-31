# Fase 2 — Rendimiento y experiencia móvil

Base: `5e1713c16dc5bae2de59d64bfbbe3c6d558ed86a` (qa-env después del PR #46).
Fecha: 2026-12-31.

## Línea base inicial

Inventario Git: icon-512.png 787072 bytes, icon-maskable-512.png 787072, icon-192.png 110857, apple-touch-icon.png 97453. Total 1782454 bytes. No equivale al peso de carga inicial. Conservar dimensiones, transparencia y área segura maskable al comprimir.

El buscador recalcula opciones, filtros y resultados en cada render, incluso al ampliar el límite. El service worker usa descarga secuencial, hash SHA-256 y activación atómica; conservar estas garantías. No modificar aún la selección de chunks por idioma.

## Medición reproducible

`npm run build` seguido de `npm run perf:report`. El informe mide archivos físicos, gzip estimado por archivo de texto, 20 recursos mayores y paquetes offline completos ES/EN/ambos usando la política real. CI conserva el JSON 14 días. No sumar gzip como transferencia inicial ni bytes offline como cuota real: alias y caché pueden añadir coste. Comparar contra la misma configuración de build. No representa Lighthouse ni Core Web Vitals.

## Próximos lotes

1. Medición inicial en CI, Lighthouse móvil/escritorio en build servido y rutas representativas.
2. Optimización de iconos y recursos, conservando formatos PWA.
3. Memoización de cálculos costosos con dependencias explícitas y regresión de búsqueda.
4. Caché y PWA: revisar volumen y actualización sin perder contenido descargado.
5. Pruebas responsive 320/375/425/768/1440 px; ES/EN, tema claro/oscuro, sidebar, resaltados, notas, exportaciones.
6. Comparación final con línea base y pruebas CORE/Cypress.

Sin terminal npm ni navegador de rendimiento conectado en esta sesión. Las métricas de build y experiencia real quedan pendientes; no declarar mejoras de velocidad sin medición.

## Línea base medida en CI

[CI #52988306216](https://github.com/AndersonACP25/EnglishLearningPersonal/actions/runs/52988306216), commit `53d35e77b7f430803405b00f1b3fd9d6113e6c5a`: 725 archivos, 38422566 bytes. JS 20427632 bytes (4872722 gzip estimado), HTML 13949741, CSS 266726, PNG 3564908. Paquetes completos: ES 19161763 bytes / 346 recursos, EN 31144437 / 539, ambos 38175941 / 692. Los dos mayores chunks JS pesan 4286330 (ES) y 4310714 (EN) bytes; identificar su contenido antes de modificar división de chunks. Los PNG se duplican físicamente por locale. No equivale a transferencia de una sola página.

## Segundo lote

SearchPage memoiza opciones de categorías/etiquetas por documentos y locale, corpus filtrado por documentos y filtros, resultados por corpus y consulta. Mostrar más resultados no vuelve a ejecutar la clasificación mientras las dependencias permanezcan estables. No se cambian ranking, consulta, filtros, selección ni persistencia. Pendiente medir tiempos de interacción en navegador y comprobar CI.

Se añade al informe una estimación de recursos JS/CSS referenciados directamente por HTML de rutas representativas (no incluye imports dinámicos, precargas indirectas ni red real). Permite distinguir chunks de entrada del inventario completo. Los iconos PNG no se modifican en este lote: falta un flujo de compresión binaria verificable que conserve píxeles, dimensiones y área maskable. No reducir paquetes offline por heurística.

## Tercer lote — índice compacto

[CI #52991529785](https://github.com/AndersonACP25/EnglishLearningPersonal/actions/runs/52991529785), commit `b22464827d0158559b056d4f78a666418bc30712`: build 38422888 bytes. Las ocho rutas medidas tienen todos sus recursos directos presentes; ES 745708 bytes JS/CSS (211651 gzip estimado), EN 771449 (217668 gzip). Los chunks de 4.3 MB no aparecen en esas referencias HTML directas; no se afirma que sean el coste inicial ni se ha inspeccionado su contenido binario.

El plugin de búsqueda serializaba cada título y texto dos veces (original y normalizado). Esquema 4 conserva texto original y metadatos; el hook prepara las formas normalizadas una vez por índice/metadata, manteniendo compatibilidad con índices anteriores. Sin fetch nuevo ni cambios en rutas, SW, ranking o manifest. Prueba CORE compara resultados, extractos y tamaño JSON de ambos idiomas contra representación anterior. El impacto real en chunks/build queda pendiente de CI; la normalización inicial añade trabajo al cargar el buscador, medir en navegador antes de afirmar mejora de latencia.

## Cuarto lote — resultados del índice compacto y cálculos de práctica

[CI #52992714840](https://github.com/AndersonACP25/EnglishLearningPersonal/actions/runs/52992714840), commit `bd2f2818eaa6105244713e488c58f2baafaf3549`: 67/67 CORE, Cypress aprobado. Build 34190918 bytes frente a 38422566 de línea base; JS 16195984 frente a 20427632; gzip JS estimado 3970443 frente a 4872722. Chunks 6930bb06 ES 2184589 y EN 2178777 bytes. Offline ES 17061037 (346 recursos), EN 26912789 (539), ambos 33944293 (692). Referencias HTML directas sin faltantes; gzip ES 211650 y EN 217667. No se afirma una reducción medida de latencia inicial.

Flashcards reutiliza categorías, conjunto de IDs favoritos, pool y contador conocido según dependencias explícitas. Exercises calcula categorías estáticas fuera del render y memoiza filtros, tipos y estadísticas; normaliza categoría una vez por cambio. Conjugation memoiza selección, conjugaciones y grupos visibles. No se memoizan funciones de eventos ni se modifica el orden de sesiones, audio, persistencia, reglas de evaluación o foco. Pendiente CI y perfil de interacción real. Los cambios reducen cálculos redundantes, no implican una mejora cuantificada de INP.

## Quinto lote — actualización incremental offline

[CI #52994164095](https://github.com/AndersonACP25/EnglishLearningPersonal/actions/runs/52994164095), commit `3b9c0f8fa7d52f81df7ef96e96d653421c8409cf`: 67/67 CORE, Cypress aprobado. Build 34191914 bytes, offline ES 17061535, EN 26913785, ambos 33945289; cantidad de recursos sin cambios.

Al reemplazar o actualizar un paquete, intentar reutilizar la respuesta de la caché activa por URL exacta, solo si pasa las mismas comprobaciones de origen, tipo, Cache-Control y SHA-256 del nuevo manifest. Si falta, cambia o falla la lectura/verificación, solicitar recurso de red y verificarlo. Mantener descarga secuencial, caché staging independiente, cancelación, activación atómica y borrado de la anterior solo después del commit. Sin modificar selección, formato del manifest, conteo, progreso ni almacenamiento persistente. Los bytes de progreso siguen siendo recursos procesados, no bytes transferidos por red. La estimación de cuota conserva el tamaño completo porque staging necesita espacio adicional. No se promete menor tamaño instalado, solo menor transferencia potencial en actualizaciones con recursos idénticos. Dos pruebas CORE cubren reutilización, fallback, rechazo y cancelación; falta validación real entre despliegues y medición de red.

## Sexto lote — responsive

[CI #52995078179](https://github.com/AndersonACP25/EnglishLearningPersonal/actions/runs/52995078179), commit `c1cf9cc5253419840c9f669f6247ddab9974e53d`: aprobado. Ajustes CSS localizados en Flashcards, Exercises, Translator, Offline, ExportPage, SearchPage, Conjugation y biblioteca: permitir reducción de controles, ajuste de etiquetas largas y objetivos táctiles de 44px donde procede. Mantener desplazamiento interno de tablas y listas, sin ocultar overflow global ni cambiar DOM/traducciones.

Nueva matriz Cypress responsive: 5 casos, 19 visitas en ES/EN a 320, 375, 425, 768 y 1440 px. Comprueba landmark main, encabezado y ancho del documento; tolerancia 2px para redondeos. No equivale a inspección visual, pruebas táctiles en dispositivos reales ni cobertura de todos los estados, temas o rutas. Pendiente CI.

## Séptimo lote — herramientas de lectura y tema oscuro

[CI #52999365946](https://github.com/AndersonACP25/EnglishLearningPersonal/actions/runs/52999365946), commit `3a82f9d3527bba6fcb7beabdc7a735fd482b41ea`: 69/69 CORE, 67/67 Cypress (136 total), matriz responsive 5/5, 19 visitas sin desbordamiento global según las aserciones. Los cinco viewports de referencia quedan cubiertos por smoke, no por inspección visual exhaustiva.

Se ajustan los estilos de Highlights, StudyMode, LessonExport y Notebook para que controles, encabezados y etiquetas puedan ajustarse a 320 px con objetivos táctiles de 44 px donde corresponde. Reglas nuevas limitadas a pantalla, no impresión. Se añaden dos casos Cypress de lectura en modo oscuro ES/EN: apertura de herramientas, edición de nota, exportación, panel de resaltados y modo estudio; comprobación de ancho del documento con herramientas abiertas. Pendiente validar CI y dispositivo real. No se cambia la lógica ni se declaran comprobados contraste WCAG ni métricas de navegador.

## Octavo lote — Lighthouse

[CI #53000562316](https://github.com/AndersonACP25/EnglishLearningPersonal/actions/runs/53000562316), commit `d28867b19136d0984ada1fbeb5478574ffe67337`: 69/69 CORE, 69/69 Cypress, herramientas de lectura oscuras ES/EN aprobadas.

Job independiente Lighthouse 13.9.1 con Node 22 y Chrome headless del runner, consume el mismo artefacto del build. Ocho auditorías: home ES, buscador ES, Present Simple ES, home EN; cada ruta en móvil y escritorio. Servidor HTTP estático local, sin Vercel; no reproduce headers CDN ni compresión de producción. JSON retenidos 14 días y tabla en el resumen de Actions. Se registran puntuaciones, LCP, CLS, TBT y FCP; no se imponen umbrales de score todavía, pero sí se exige que las auditorías se completen y se obtengan ocho informes. TBT es métrica de laboratorio, no INP real. La CLI externa se ejecuta con versión fija por npx, sin cambiar package.json ni lockfiles de aplicación; las transitivas del comando no tienen lockfile propio. Comparar ejecuciones repetidas con misma versión de Chrome y condiciones antes de definir budgets. Pendiente CI.

## Noveno lote — diagnóstico PNG y visibilidad Lighthouse

[CI #53001544161](https://github.com/AndersonACP25/EnglishLearningPersonal/actions/runs/53001544161), commit `b05b8eacc34a515e4297cc7915fb171259e96bb9`: 70/70 CORE, 69/69 Cypress, job Lighthouse aprobado y artefacto elp-lighthouse generado con ocho informes. Chrome 159.0.8154.58. El resumen se escribía solo en GITHUB_STEP_SUMMARY; ahora se conserva también en logs con tee para analizar puntuaciones en próximas ejecuciones. No se inventan las puntuaciones de la ejecución anterior.

Script Python estándar scripts/optimize-png.py: valida firma, estructura, CRC, IDAT contiguos; recomprime sin modificar bytes de scanlines filtradas ni otros chunks, conserva el original si no reduce tamaño y rechaza APNG. CI ejecuta diagnóstico de los cuatro iconos sin escribir. Aplicación local explícita: python3 scripts/optimize-png.py --write. No se cambian PNG en este commit; se espera medir reducción real antes de publicar binarios. El diagnóstico no añade dependencias npm ni modifica build.

## Décimo lote — iconos optimizados

CI #53002663415: 70/70 CORE, 69/69 Cypress y 8/8 Lighthouse. Desktop rendimiento 100 en cuatro rutas; móvil inicio ES 91, EN 98, buscador 90, lección 95. LCP móvil 1.5–1.8 s; TBT 137.5–409 ms. Accesibilidad lección 97, otras 100; buenas prácticas y SEO 100. Build previo 34199300 bytes.

Se publican cuatro PNG recomprimidos con DEFLATE fijo; verificación independiente de descompresión byte a byte del flujo original de scanlines y conservación de chunks no IDAT. No son exactamente los tamaños del diagnóstico zlib Python, pero son sin pérdida. Resultados:

- static/img/icon-192.png: 110857 → 3778 bytes.
- static/img/icon-512.png: 787072 → 13513 bytes.
- static/img/icon-maskable-512.png: 787072 → 11616 bytes.
- static/img/apple-touch-icon.png: 97453 → 3521 bytes.

Pendiente CI final, comparación del build y revisión en PWA real. No se cambia manifest ni rutas.

## Cierre fase 2

PR #47 fusionado. [CI final #53004416730](https://github.com/AndersonACP25/EnglishLearningPersonal/actions/runs/53004416730): 70/70 CORE, 69/69 Cypress y 8/8 Lighthouse. Build 30699238 bytes frente a 38422566; PNG 64856 bytes, offline ES 15314343, EN 23419401, ambos 30450905. Rendimiento móvil inicio ES 94, EN 100, búsqueda 97, lección 98; desktop 100 en las cuatro rutas. Accesibilidad lección 97. Resultados de laboratorio; PWA física y métricas de usuarios reales pendientes.

## Seguimiento posterior a fase 3

CI [53013808447](https://github.com/AndersonACP25/EnglishLearningPersonal/actions/runs/53013808447) (commit `f3247e6af6f3ffdf0b523c5ee8c8822b44ab3027`): Lighthouse escritorio 100 en las cuatro rutas; móvil inicio ES 89 (LCP 1.50s, TBT 425ms), Present Simple 67 (LCP 5.25s, TBT 65.5ms), búsqueda 96 (LCP 1.50s, TBT 209ms), inicio EN 100 (LCP 1.50s, TBT 61ms). Accesibilidad, buenas prácticas y SEO 100 en las ocho auditorías. Frente a la última medición de fase 2, posible regresión móvil, especialmente lección. Repetir medición y analizar LCP en fase 6 antes de producción; no atribuir causalidad a cambios de accesibilidad sin evidencia y no tratar datos de laboratorio como datos de campo.

## Seguimiento al cierre fase 4

CI 53031461491, SHA afafdbf: escritorio 100 las cuatro rutas; móvil inicio ES 49 (LCP 4,92 s, TBT 915,60 ms), EN 68 (LCP 5,08 s, TBT 43,50 ms), lección 94 (LCP 1,80 s, TBT 245,50 ms), búsqueda 97 (LCP 1,50 s, TBT 194,50 ms). Accesibilidad, buenas prácticas y SEO 100 en ocho auditorías. Investigar portadas mediante repeticiones comparables antes de producción (R-01). No atribuir causalidad sin trazas ni presentar laboratorio como campo.

## Fase 6 · lote 6.2: medición repetida y diagnóstico

CI 53034726241 (c023e04) aprobado: 74 CORE, 103 Cypress, 8 Lighthouse, cero violaciones axe. Móvil ES home 74 (LCP 1,50s, TBT 1389,99ms), EN home 100 (LCP 1,50s, TBT 50ms), lesson 67 (LCP 5,23s, TBT 42,50ms), search 98 (LCP 1,50s, TBT 167ms). Desktop 100; accesibilidad, buenas prácticas y SEO 100 en ocho informes. Los resultados fluctúan respecto de fase 2 y 4; no hay causa demostrada.

Se amplía el job Lighthouse de ocho a catorce auditorías: dos muestras adicionales de inicio ES, inicio EN y Present Simple móvil, intercaladas en el mismo runner y sobre el mismo build. Se conserva tabla original (primera muestra) y se añade mediana, rango, benchmark CPU, elementos LCP cuando existan y principales costes JS/hilo principal. JSON originales retenidos. No se cambia la app, el throttling, las rutas, las reglas de accesibilidad, ni se selecciona solo el mejor score. Un caso CORE comprueba mediana, datos ausentes y muestras completas. Previsto 75 CORE y 103 E2E. El CI de este lote generará evidencia; R-01 permanece abierto hasta analizarla y decidir si hay corrección de código necesaria. No se han inspeccionado trazas anteriores ni se garantiza mejora de rendimiento.

## Resultado y decisión del lote 6.2

[CI 53035540160](https://github.com/AndersonACP25/EnglishLearningPersonal/actions/runs/53035540160), SHA cfec178: 75/75 CORE, 103/103 Cypress, 14 auditorías Lighthouse, cero violaciones axe en seis escenarios. Chrome 159.0.8154.112. Resultados de laboratorio sobre el mismo build:

| Ruta móvil | Scores | Mediana | LCP mediana (rango) | TBT mediana (rango) |
| --- | --- | ---: | --- | --- |
| Inicio ES | 70/99/99 | 99 | 1,50 s (1,50–1,50) | 124,50 ms (114–4385,50) |
| Inicio EN | 68/99/99 | 99 | 1,50 s (1,50–5,11) | 120,50 ms (69,50–123) |
| Present Simple | 96/95/95 | 95 | 1,80 s (1,80–1,80) | 191,50 ms (181,50–214,50) |

Búsqueda móvil 90 en una sola muestra (LCP 1,50s, TBT 405,42ms); escritorio 100 en cuatro rutas. Benchmark CPU inicio ES 507/2664/2733, evaluación de scripts 3928/650/651ms, main.js 3833/683/689ms. La primera muestra ES coincide con entorno anormalmente lento y costes de ejecución superiores del mismo JS; su TBT de 4385,50ms no se elimina. EN primera muestra LCP 5,11s con CPU 2695,5 y TBT 69,50ms: no se puede atribuir esa caída a CPU. El extractor no obtuvo elemento LCP; no se inspeccionaron trazas completas. Main.js concentra el mayor coste reconocido, pero las otras muestras muestran ejecución estable; no hay evidencia para justificar una refactorización específica. Comparar con fase 2 (94/100/98) es orientativo, no benchmark controlado entre versiones de Chrome y runners.

Decisión: cerrar la investigación R-01 sin cambios productivos por ausencia de regresión persistente en estas muestras; conservar 14 auditorías, medianas, rangos y JSON. No establecer umbrales rígidos de score ni descartar resultados atípicos. Revalidar en el SHA candidato de fase 6 y en móvil real. Si las medianas empeoran consistentemente o el smoke reproduce lentitud, abrir investigación de trazas, LCP y chunks antes de promover. No se certifica rendimiento de campo. Próximo lote: seguridad y dependencias.

## Regresión fase 6.4 — reapertura R-01

CI 53038586353, SHA 06fabc4: 76 CORE, 103 Cypress, 14 Lighthouse. Móvil ES home 89/99/100 (mediana 99), lesson 65/98/98 (98), EN home 68/68/68 (68), search 97, desktop 100. Inicio EN LCP 5,07 s en tres muestras, TBT 33–34,5 ms, benchmark CPU 3420/3455/3321, coste main.js 485/492/491 ms. No coincide con el patrón CPU lenta anterior; el resumen no identifica elemento LCP. Reabrir investigación R-01; obtener trazas y diagnóstico de elemento antes de decidir optimización o justificación. No confundir CI verde con aceptación. No se ha modificado aplicación.

## Investigación de LCP — diagnóstico con trazas

CI 53039437472 (ca422c3) aprobado: 76 CORE, 103 Cypress y 14 Lighthouse. Inicio ES 94/70/70, mediana 70, LCP 4,93 s en dos muestras y TBT 40,50–42,50 ms en dichas muestras. EN 99/99/68, mediana 99; lección 67/98/97, mediana 97. Los hashes main.e8b2ba7b.js y main.f4e2a304.js se mantienen respecto del CI previo, pero el patrón de LCP alto cambia de ruta. Se revisaron portadas ES/EN, library.css, DailyWord, DocItem/Content y registro PWA. No se identifica causa confirmada; DailyWord se monta tras hidratación y es hipótesis, no diagnóstico.

Se activa --save-assets en las 14 auditorías existentes para conservar trazas y devtools logs junto a los JSON. Se amplía el extractor de nodos anidados de insights LCP, métricas observadas frente a estimadas, método de throttling, solicitudes lentas y recursos bloqueantes cuando existan los campos. Los valores ausentes siguen indicados con —. El nuevo caso CORE cubre estructura anidada y ausencia de datos. No se alteran rutas, throttling, configuración del sitio ni scores; previsto 77 CORE y 103 Cypress. Próximo CI debe confirmar la captura y los datos; R-01 continúa abierto hasta revisar evidencias y decidir. No se han inspeccionado las trazas todavía.

## Resultado de instrumentación y criterio de cierre

CI [53041109083](https://github.com/AndersonACP25/EnglishLearningPersonal/actions/runs/53041109083), SHA 5085606: 77 CORE, 103 Cypress, 14 Lighthouse, cero violaciones axe en seis escenarios. Artefacto elp-lighthouse 17.413.035 bytes, ID 18361945403, retención 14 días. Análisis de resumen de logs, no inspección directa de trazas completas.

| Ruta móvil | Scores | Mediana | LCP observado (ms) | LCP estimado (ms) |
| --- | --- | ---: | --- | --- |
| Inicio ES | 88/100/99 | 99 | 390/69/95 | 1501,3/1501,7/1501,4 |
| Inicio EN | 100/100/100 | 100 | 53/62/54 | 1501,4/1502,4/1501,0 |
| Present Simple | 98/98/98 | 98 | 70/69/74 | 1801,2/1801,4/1801,6 |

En las nueve muestras FCP y LCP coinciden, modo simulate. El extractor identifica párrafo dentro del hero ES/EN y párrafo Markdown en lección; no logo ni DailyWord como elemento LCP de estas muestras. La hoja de estilos principal aparece como bloqueante en cada ruta; las solicitudes más lentas observadas en loopback duran 5–8,4 ms aproximadamente. No atribuir causalidad al CSS por su sola presencia. No se reprodujo el pico de 5 s: la diferencia entre observado y estimado es esperable con throttling simulado y no prueba por sí misma un defecto de Lighthouse. El mismo código productivo ha alternado scores y LCP entre ejecuciones.

Decisión: concluir investigación de laboratorio sin refactorizar componentes ni cambiar configuración de simulación, conservar captura y evidencias. R-01 pasa a aceptación de candidato y móvil físico, no a causa raíz resuelta. Si se reproduce lentitud en dispositivo o vuelven medianas de LCP altas, inspeccionar trazas del caso afectado y comparar con throttling devtools como experimento separado, sin sustituir la serie histórica. No abrir nuevas rondas de diagnóstico sin una hipótesis accionable. No promover antes de aceptación manual y seguridad residual.

## Seguimiento lote 6.5

CI 53042121974 (5a3be7d): 77 CORE, 103 Cypress, 14 Lighthouse; medianas móvil ES/EN/lección 89/100/98, LCP mediano 1,50/1,50/1,80 s. Picos individuales 4,91/5,07/5,24 s conservados. No se modificó aplicación; aceptación del candidato y móvil físico sigue pendiente. No declarar causa histórica resuelta.

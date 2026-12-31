# Fase 4 — cobertura Cypress basada en riesgo

Base qa-env `adf9d37e19d13a1fb07aae28be8ddac650cb5fc2` tras PR #48. Referencia validada: CI #53013808447, 72 CORE, 81 Cypress y 8 Lighthouse; seis auditorías axe incluidas en Cypress. No se persigue porcentaje de cobertura de líneas ni duplicación de pruebas unitarias. Se priorizan recorridos funcionales, fallos, límites, persistencia y recuperación. Las pruebas no dependen de servicios externos reales, tiempos fijos, force, retries globales ni hashes CSS.

| Dominio | Cobertura anterior observada | Brecha prioritaria | Lote |
| --- | --- | --- | --- |
| Flashcards / ejercicios | Valoración inicial, error, avance, idioma | Sesión completa, repaso de errores, filtros incompatibles, estado corrupto, normalización | 1 |
| Buscador y navegación | Idioma, filtros, foco, rutas | Sin coincidencias, combinación de filtros, paginación y recuperación | 2 |
| Persistencia local | Notas, favoritos, resaltados, progreso compartido | Datos dañados y aislamiento entre lecciones; recuperación | 3 |
| Offline y exportación | Descarga real, lectura sin servidor y exportaciones existentes | Cancelación, fallo y recuperación, selección de recursos y validación de archivos | 4 |
| Traductor | Interfaz bilingüe | Éxito/error/timeout con respuestas controladas, sin llamadas externas reales | 5 |
| Calidad de suite | Acciones compartidas, testIsolation, CI sin retries | Revisar duplicaciones, tiempos, selectores y causas de fallos; cierre | 6 |

## Lote 1

Cuatro pruebas nuevas en practice-session.cy.js: repaso vacío y sesión de una tarjeta con repetición y persistencia; recuperación de JSON corrupto y dirección inversa; cambio de categoría incompatible y rechazo de respuesta vacía; sesión de cinco preguntas con 80%, repaso de único error y resultado 100%. Se usan respuestas esperadas independientes del evaluador y se verifica el prompt de cada pregunta, sin depender del orden aleatorio. La última prueba usa banco conocido; cambios educativos legítimos exigirán actualizar expectativas. No se modifica código productivo ni dependencias. Previsto 85 Cypress; CI pendiente. Las aceptaciones manuales de fase 3 y rendimiento permanecen registradas para fase 6.

## Corrección CI lote 1

CI #53017664599: CORE/build y Lighthouse correctos, 84/85 Cypress. Los otros tres casos nuevos aprobaron; el caso de categoría incompatible falló antes de evaluar el comportamiento porque cy.select no encontró coincidencia literal con Traducción. El componente filtra categorías con normalización NFC; se identifica el valor real del option normalizado y se exige exactamente una coincidencia, se selecciona el valor original y se verifica la categoría elegida. Se comprueba disabled mediante propiedad DOM de option. La diferencia Unicode es una hipótesis, no se inspeccionó el DOM del runner; si persiste, investigar opciones reales. Se mantienen todas las expectativas funcionales y no se cambian datos ni producto. Pendiente CI.

## Segundo fallo y selector inequívoco

CI #53019217851: 84/85 Cypress, CORE/build y Lighthouse correctos. La normalización anterior no encontró ninguna opción coincidente, por lo que NFC/NFD por sí solo no resuelve el fallo. El selector anterior buscaba cualquier label que contuviera Tema (incluido texto de opciones); se identifica directamente el select de categoría mediante data-testid y selector compartido. Se comprueba unicidad y disponibilidad, se comparan valores sin acentos y se incluye el inventario real de opciones en la aserción para diagnóstico si vuelve a fallar. Se mantiene la comprobación de categoría y todas las aserciones de comportamiento. No se ha confirmado cuál elemento seleccionó el runner anteriormente; el cambio de producto se limita al atributo de prueba, sin modificar lógica ni interfaz. Pendiente CI.

## Tercer fallo — defecto real de categorías en build

CI #53020084696: 84/85 Cypress; CORE/build y Lighthouse correctos. El diagnóstico del select inequívoco muestra exactamente [{value:'',label:'Todos'},{value:'[object Set]',label:'GramáticaVocabularioTraducción'}]. Esto confirma un defecto de renderizado de opciones del producto, no un problema de selector ni Unicode. En código fuente la colección de categorías se obtiene con spread de Set; la forma del DOM es compatible con una transformación de spread que no expande iterables, aunque no se ha inspeccionado aún el JavaScript compilado para confirmar la causa de herramienta. Se sustituye por Array.from(new Set(...)) en Exercises y en Flashcards (mismo patrón, corrección preventiva). Se exige la lista completa de categorías individuales en ejercicios y varias categorías individuales únicas en flashcards, sin [object Set]. Se preservan los criterios del caso original, no se cambia el banco ni se omiten pruebas. Pendiente CI del nuevo build.

## Lote 2 — paginación y filtros de búsqueda

CI #53020810209 aprobado: 72/72 CORE, 85/85 Cypress, 8/8 Lighthouse y cero violaciones axe en seis escenarios. El arreglo de categorías queda validado en el build. El índice recorre 82 archivos Markdown/MDX de docs (70 lecciones numeradas y 12 índices/referencias), confirmado en el árbol del SHA base. Cuatro pruebas nuevas: recorrer todo el catálogo ES y EN por bloques de 15 hasta el último bloque, mantener orden de prefijos, rutas únicas/localizadas y contador; reiniciar límite al modificar consulta o categoría; aplicar etiqueta Presente desde tarjeta y restaurar filtros sin perder consulta, resultados ni foco. No se duplican casos básicos existentes. El tamaño del catálogo se actualiza cuando cambie el contenido editorial, sin inferirlo del contador probado. No hay cambios productivos ni dependencias. Previsto 89 Cypress. La revisión transversal de spread sobre iterables no se completó por límite del conector; continúa como pendiente separado de calidad. Validación CI pendiente.

## Lote 3 — persistencia, aislamiento y recuperación

CI #53023936118 aprobado: 72/72 CORE, 89/89 Cypress, 8/8 Lighthouse y cero violaciones axe en seis escenarios. Cinco casos nuevos en local-recovery.cy.js: conflicto de edición con modificación externa simulada en almacenamiento (no una segunda pestaña real), borrador vacío sin borrado, nota corrupta aislada con editor bloqueado, favoritos corruptos y recuperación por nueva escritura, progreso corrupto con conservación de otra entrada válida, resaltados corruptos y aislamiento entre lecciones. Se comprueban estados visibles y datos almacenados; no se simula pérdida física del almacenamiento ni sincronización entre dispositivos. Sin dependencias ni cambios productivos; previsto 94 Cypress, CI pendiente. Las claves de lección se verificaron contra archivos fuente y el prefijo de cada modelo.

## Lote 4 — offline y exportación

CI #53025015200 aprobado: 72/72 CORE, 94/94 Cypress, Lighthouse correcto y cero infracciones axe en seis escenarios. Se añade una integración de worker real con servidor aislado: instalar ES, intentar reemplazar por EN con recurso 503, cancelar un segundo intento con recurso retenido, comprobar identidad íntegra del paquete anterior y ausencia de caché staging. El fallo/retención solo afectan al origen de pruebas y se liberan tras el caso. Dos pruebas de exportación: capturar Blob TXT/MD de notas filtradas, verificar nombres, MIME, contenido literal y exclusión; simular 503 en exportación de lección, conservar selección y reintentar. Se intercepta la descarga del Blob, no se valida el diálogo del sistema ni PDF real. No se modifica código productivo ni dependencias. Previsto 97 Cypress; CI pendiente.

## Corrección CI lote 4

CI #53026275545: 96/97 Cypress, CORE/build y Lighthouse correctos; ambas pruebas de exportación aprobaron. Offline falló en estimate (línea 67), tras marcar Inglés y desmarcar Español: 'No disponible' en lugar de MB, antes de probar el fallo de recurso. Se detecta el mismo patrón spread sobre Set de las categorías ya corregidas: toggle y sameSelection en Offline/model.ts pasan a Array.from(new Set(...)). La causa de compilación concreta no se ha inspeccionado; es una hipótesis respaldada por el defecto previo y el punto de fallo actual. Se amplía el caso de configuración existente para comprobar selección de idioma y bloque individual con estimación habilitada, y el caso de integración exige los estados checked y el error real de recurso antes de comprobar conservación del paquete. Sin omitir pruebas, sin aumentar tiempos de espera; CI pendiente.

## Lote 5 — traductor y APIs controladas

CI #53027258674 aprobado: 72/72 CORE, 97/97 Cypress, 8/8 Lighthouse, cero violaciones axe en seis escenarios. Cinco casos nuevos: traducción con dirección y parámetros reales, deduplicación IPA, reversión de idiomas; diccionario 404 sin perder traducción (EN); HTTP 503 y respuesta inválida con reintento y decodificación HTML; límite de 500 bytes UTF-8 y ausencia de petición sin envío; timeout mediante reloj controlado y recuperación. Todas las respuestas externas se interceptan; no se mide disponibilidad real de proveedores. Corrección preventiva del spread sobre Set en translate.ts (IPA): Array.from(new Set(...)); la prueba exige dos IPA distintas sin duplicado. Sin dependencias. Previsto 102 Cypress; CI pendiente. Auditoría transversal completa sigue pendiente para lote 6.

## Corrección CI lote 5

CI #53028575404: 101/102 Cypress, CORE/build y Lighthouse aprobados; cuatro de cinco pruebas nuevas aprobaron, incluida la deduplicación IPA. El caso de timeout no llegó a ejecutar la solicitud: Cypress rechazó el alias reservado `slow` en cy.as(). Se renombra a `delayedTranslation`, sin modificar la lógica del caso, el reloj controlado, los límites de espera ni las aserciones. Pendiente CI para validar el escenario completo.

## Lote 6 — cierre técnico y prevención

CI #53029568962 aprobado sobre bd3ae83: 72/72 CORE, 102/102 Cypress (23 specs, 1:26 de ejecución reportada), Lighthouse correcto y cero violaciones axe en seis escenarios. Los 21 casos añadidos respecto de 81 representan +25.93% en cantidad, no cobertura de líneas. El caso de timeout aprobó tras corregir el alias. Revisión transversal por tandas de los 108 archivos JS/TS/TSX de src en ese SHA: ninguna coincidencia de los patrones de línea spread directo sobre new Set/Map o llamadas keys/values/entries con receptor simple. El nuevo control CORE usa AST TypeScript sobre todos los archivos cliente para detectar spread directo de constructores/iteradores en arrays y tiene pruebas positivas/negativas; no cubre todos los tipos de variables, MDX ni artefactos compilados. No se afirma causa específica de Babel sin inspeccionar bundle. Se centralizan selectores del traductor, se actualizan AGENTS, skill project-quality y e2e README con política preventiva. No se retiran casos ni se agregan dependencias. Previsto 74 CORE y 102 Cypress; CI del cierre pendiente. Mantener aceptaciones manuales A11Y-M01–M07, regresión PWA en dispositivo, rendimiento y riesgos de dependencias para fase 6; no promover a main aún.

## Cierre validado de fase 4

PR #49 fusionado a qa-env. [CI final 53031461491](https://github.com/AndersonACP25/EnglishLearningPersonal/actions/runs/53031461491), SHA afafdbf: 74/74 CORE y 102/102 Cypress, 23 specs, 1:36 reportado, Lighthouse 8 auditorías y seis escenarios axe sin infracciones. Control AST aprobado. Aceptaciones manuales y riesgos de producción siguen en ROADMAP.md. No declarar cobertura de líneas ni WCAG.

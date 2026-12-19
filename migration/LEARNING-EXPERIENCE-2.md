# Learning Experience 2.0

Alcance acordado: mejoras seleccionadas por el propietario, por fases. Mantener las 69 lecciones, rutas, datos locales y pruebas unitarias.

| Fase | Alcance | Estado |
| --- | --- | --- |
| 1 | Buscador y acciones Guardar/Ver lección | CI #122: smoke E2E exitoso |
| 2 | Cypress E2E, smoke de búsqueda y favoritos, integración CI | Lockfile recuperado del CI #138 y versionado; nuevo CI pendiente |
| 3 | Tags nativos, categorías y filtros combinados | 69/69 etiquetadas; validada en CI #138 |
| 4 | Tabs, última actualización y SEO | Implementada; CI #138 exitoso |
| 5 | Acerca del proyecto, autor y novedades | CI #127 exitoso |
| 6 | Internacionalización: interfaz y estrategia de traducción gradual | 6.4.2 validada en CI #136 y regresión #138 |
| 7 | Highlight persistente por lección | CI #138 exitoso |
| 8 | Validación y cierre | Cierre técnico implementado; CI y smoke visual pendientes |

Cypress reemplaza la propuesta de Playwright para E2E, no las pruebas unitarias de Node. No instalar dependencias sin lockfile reproducible. Idiomas iniciales: español (predeterminado) e inglés; traducción progresiva. Highlight debe preservar Markdown, accesibilidad y datos locales.

## Fase 1

El plugin de búsqueda entregaba el índice mediante importación dinámica; se sustituye por el módulo JSON síncrono de addRoute, igual que el plugin de flashcards. Es una hipótesis de integración basada en revisión de código, no una reproducción del fallo en navegador. Se agrega prueba de contrato con índice real, búsqueda de contenido y slug explícito. Guardar se integra a la barra de estudio; acciones de resultados en una fila adaptable. Confirmar búsqueda, recarga directa, navegación, favoritos y móvil en preview. No se cambia almacenamiento.

## Fase 2

Cypress 16.5.1 en paquete aislado e2e (Node 22), ocho escenarios CORE y job E2E separado después del CI original. No utiliza Cypress Cloud ni Playwright. npm no está disponible por red en el entorno de edición; CI genera inicialmente e2e/package-lock.json y conserva el artefacto para versionarlo. Tras recuperar el lockfile, eliminar el paso de generación inicial; npm ci debe ser el único método de instalación en CI. Pendiente confirmar ejecución real y ajustar selectores/rutas si fallan.

### Estabilización CI #119

4/8 E2E aprobados. Capturas: búsqueda mostraba texto escrito pero cero coincidencias; ejercicios iniciaba selección múltiple pese al filtro fill. Hipótesis común: interacción antes de hidratar React en SSG. Se bloquean controles hasta que el componente esté montado y el índice disponible; pruebas esperan habilitación, comprueban valores y usan selectores estables. No se aumentan timeouts, reintentos ni se omiten pruebas. Lockfile generado por CI, pendiente de versionado. Nueva ejecución pendiente.

### Estabilización CI #120

5/8 E2E aprobados; ejercicios corregidos. Tres fallos persistentes de búsqueda con coincidencias. Se sustituye la clase Unicode de marcas por rango explícito de acentos combinantes para evitar discrepancias de transpilación y se atiende input nativo además de change. Se añade prueba unitaria de normalización y diagnóstico del texto de resultados en Cypress. La causa definitiva requiere nueva ejecución real; no se suprimen casos ni se aumentan timeouts.

### Estabilización CI #121 — revisión del motor

El CI #121 mantiene 5/8 E2E aprobados. Confirmado cero coincidencias con consultas válidas; el propietario reproduce el error en la página. Se preprocesan títulos y texto en el plugin y se versiona el índice; el motor usa un recorrido explícito y las cadenas normalizadas del índice (con compatibilidad para índices antiguos). Se simplifica el estado de búsqueda y se añade prueba de serialización real y escenario E2E de sugerencias. No se declara resuelto hasta comprobar CI y preview. No se modifica la persistencia de favoritos ni se eliminan casos.

### Fase 3.1 — categorías y etiquetas piloto

CI #122: 19/19 CORE y 9/9 Cypress. Se agrega taxonomía con claves estables, categorías de todos los documentos, etiquetas nativas en las dos lecciones de pronunciación, catálogo /tags y filtros combinados con consulta. Dos escenarios Cypress y una prueba CORE adicionales. No se asignan niveles MCER ni se cambian rutas de lecciones. El resto de las 69 lecciones se etiquetará en el siguiente lote. Lockfile de Cypress aún pendiente de versionar. Validación del nuevo SHA pendiente.

### Fase 3.2 — clasificación completa

CI #123: 20/20 CORE, 11/11 E2E. Se añaden etiquetas nativas a las otras 67 lecciones; las dos de pronunciación conservan sus etiquetas. Taxonomía de 53 claves temáticas, sin niveles MCER arbitrarios. No se cambia el cuerpo de las lecciones ni sus rutas. Se incorpora prueba de inventario de las 69 lecciones y E2E de filtro presente. CI del nuevo SHA y lockfile de Cypress pendientes.

## Fase 4

Se usan Tabs y TabItem nativos en la lección 51 como comparación adicional; se conservan las tablas y los enlaces originales. Last Update muestra la fecha del último cambio Git en los documentos, sin publicar nombres de autores; CI descarga el historial completo. SEO: descripción explícita de portada, keywords generales y configuración del sitemap del preset clásico; se conservan URL canónica, metadatos nativos y tarjeta social existente. Sin nuevas dependencias, sin cambiar rutas. Se añade un escenario Cypress de cambio de pestañas. CI #124: CORE 21/21 confirmado; E2E todavía en ejecución al iniciar el lote. Validación de fechas y metadatos en producción pendiente.

## Fase 5

Se incorpora una página Markdown/MDX independiente en src/pages/acerca.mdx y el blog nativo bajo /novedades, con autor centralizado en blog/authors.yml, dos publicaciones iniciales, feeds RSS y Atom, enlaces en navegación y pie de página, y dos escenarios Cypress. No se agrega CMS, backend ni dependencias. Las publicaciones son borradores editoriales del proyecto para aprobación del propietario; no incluyen datos personales adicionales ni afirmaciones de certificación. CI #125 CORE 21/21 aprobado, E2E aún en curso al consultar. Pendiente validar el nuevo SHA y versionar lockfile de Cypress.

### Estabilización CI #126

21/21 CORE y 14/15 E2E aprobados. El escenario del blog localizaba primero el enlace de navegación oculto mediante cy.contains global y luego intentaba filtrarlo por visibilidad. Se acota la búsqueda al cuerpo de la publicación y a la ruta /acerca, manteniendo la comprobación de visibilidad, navegación y retorno a la biblioteca. No se cambia la aplicación, no se omiten pruebas ni se amplían timeouts. Pendiente nuevo CI.

## Fase 6.1 — infraestructura bilingüe

CI #127 confirmado: 21/21 CORE y 15/15 E2E. Se habilitan es y en con localeDropdown nativo, catálogos de traducción de navegación, footer y blog. Los plugins personalizados respetan baseUrl del locale; los favoritos usan rutas canónicas sin prefijo en para evitar duplicados. Las lecciones y las interfaces de las herramientas siguen en español como respaldo hasta los siguientes lotes. Se añaden dos E2E de rutas localizadas y búsqueda/flashcards. Sin dependencias ni cambios de almacenamiento. CI #128 confirmado: 21/21 CORE y 17/17 E2E; compilación bilingüe aprobada. Lockfile Cypress sigue pendiente.

## Fase 6.2 — portada y presentación traducidas

Se traduce la portada completa en i18n/en/docusaurus-plugin-content-docs/current/intro.md y Acerca del proyecto en i18n/en/docusaurus-plugin-content-pages/acerca.mdx, conservando estructura, estilos, métricas y rutas. Se mantiene un aviso explícito sobre el contenido y herramientas todavía en español. Se añaden dos escenarios Cypress de navegación localizada. Sin cambios en las 69 lecciones originales ni nuevas dependencias. Pendiente CI del nuevo SHA.

### Estabilización CI #129

La compilación inglesa detectó dos enlaces rotos de la portada: ./study-guide.md y ./resources/index.md apuntaban a archivos fuente ausentes del árbol traducido. Se reemplazan por enlaces nativos Link a las rutas públicas /study-guide y /resources, que Docusaurus localiza con el prefijo correspondiente. Se agrega un E2E de navegación a ambos documentos de respaldo. No se deshabilita onBrokenLinks: throw ni se duplica contenido. Pendiente CI del nuevo SHA.

## Fase 6.3.1 — buscador y favoritos

CI #130 confirmado exitoso. Se usa @docusaurus/Translate con identificadores estáticos y catálogo i18n/en/code.json. Se traducen interfaz, mensajes, etiquetas accesibles, categorías y los 53 tags del buscador, sin modificar claves, índice ni rutas. Favoritos comparte almacenamiento entre idiomas y reutiliza la normalización del buscador. Se adapta E2E existente y se agrega escenario bilingüe de filtros y favoritos. El contenido de lecciones y catálogo nativo de tags todavía mantiene sus textos originales. Pendiente validar CI del nuevo SHA.

## Fase 6.3.2 — traductor, pronunciación y conjugaciones

CI #131 exitoso. Se traducen los tres componentes compartidos y los mensajes del hook de audio mediante el catálogo nativo. El servicio de traducción y el modelo de conjugación conservan su lógica independiente; sus errores y notas conocidas se localizan en la presentación. Se mantienen las traducciones españolas de los verbos como datos educativos. Dos E2E verifican controles localizados y conjugación; no llaman al servicio de traducción externo ni requieren audio real. Los documentos que contienen herramientas siguen en español. Pendiente CI y lockfile de Cypress.

## Fase 6.3.3 — flashcards, ejercicios y modo de estudio

CI #132 confirmado exitoso. Se localizan controles, categorías, progreso, mensajes, estados y etiquetas accesibles de flashcards, ejercicios y modo de estudio, incluidos botones de revelar/ocultar celdas. Se preservan IDs, respuestas, preguntas, explicaciones educativas, claves de almacenamiento y lógica de evaluación. Se añaden tres E2E y se actualiza el escenario existente de flashcards en inglés. Las ocho interfaces principales quedan implementadas; contenido y validación bilingüe integral pertenecen al lote 6.4. Pendiente CI y lockfile de Cypress.

## Fase 6.4.1 — contenido complementario

CI #133 exitoso. Se traducen las nueve categorías de navegación lateral, las 53 etiquetas nativas con claves y permalinks intactos, la guía de estudio, dos publicaciones de novedades y el cargo del autor. Los enlaces a lecciones individuales de la guía inglesa se representan mediante referencias numeradas y buscador cuando no se han comprobado sus rutas públicas; se conservan las recomendaciones educativas. Se añaden dos E2E de catálogo y blog. Las 69 lecciones mantienen su contenido original. Pendiente CI y auditoría bilingüe, incluidos filtros de sidebar y enlaces de herramientas; lockfile Cypress pendiente.

### Estabilización CI #134

La compilación inglesa detectó referencias relativas a la guía de estudio desde nueve documentos de respaldo que permanecen en español. Se corrigen las once referencias con Link nativo a la ruta pública /study-guide, conservando el fragmento original del cronograma mediante un identificador explícito en la guía inglesa. Se mantiene la validación estricta de enlaces; no se cambia contenido educativo. Pendiente CI del nuevo SHA.

## Fase 6.4.2 — auditoría bilingüe

CI #135 exitoso. Se localiza el filtro del sidebar y sus estados accesibles, se corrige el aviso de la presentación inglesa y se documenta la regla de enlaces entre árboles traducidos. Dos pruebas CORE comprueban paridad de 53 tags y favoritos canónicos; dos E2E cubren filtro lateral, ancla del cronograma y persistencia de flashcards y modo de estudio entre idiomas. Se mantienen 69 lecciones originales y sus datos educativos. Cierre de implementación de la interfaz, no de la traducción editorial integral. Pendiente nuevo CI, revisión visual y versionado del lockfile Cypress.

## Fase 7 — resaltados persistentes

CI #136 exitoso. Resaltador de cuatro colores, selección dentro de párrafo/lista, almacenamiento local por permalink (idiomas separados), restauración con offsets y cita textual única, listado y eliminación individual/total. CSS Custom Highlight API sin alterar DOM gestionado por React, sin dependencias. Se excluyen tablas, controles, código, detalles y tabs. Máximo 100 por documento y 2000 caracteres por selección. Dos CORE y un E2E de selección, recarga y eliminación. Pendiente CI, soporte real en dispositivos, revisión visual y lockfile Cypress.

### Estabilización CI #137

TypeScript detectó TS2488 en dom.ts: NodeListOf<Element> no es iterable según las bibliotecas configuradas. Se utiliza Array.from(querySelectorAll(...)) en lugar de spread, conservando la comprobación de elementos excluidos. No se modifica tsconfig ni se relaja la validación. Pendiente nuevo CI.

## Fase 8 — cierre técnico

CI #138 exitoso en el SHA 58e84f091346bd7e6393232341cde0263890befc. Se incorpora el lockfile original generado por npm y recuperado del artefacto cypress-lockfile (ID 17328324003): lockfile v3, 170 entradas, Cypress 16.5.1, registro oficial npm. Se elimina generación temporal y artefacto de lockfile; npm ci instala ambos paquetes y el caché E2E considera ambos lockfiles. No se modifican versiones, pruebas ni código de aplicación. El estado combinado de Vercel para dicho SHA indica build-rate-limit; no se confirma despliegue. Pendiente CI del nuevo SHA, preview, smoke real PC/móvil/modo oscuro y aprobación del propietario. Traducción editorial integral de 69 lecciones fuera del cierre de interfaz.

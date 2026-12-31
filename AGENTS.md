# Instrucciones para agentes — EnglishLearningPersonal (ELP)

## Objetivo y prioridades
Mantener una biblioteca personal de inglés que combina apuntes, práctica activa y herramientas web accesibles desde PC y móvil. Priorizar: corrección educativa, funcionamiento, privacidad, mantenibilidad y experiencia de estudio. No confundir una funcionalidad implementada con una funcionalidad probada.

## Contexto y alcance
- Docusaurus 3, React, TypeScript, Markdown/MDX, Node.js 22 y npm; GitHub Actions y Vercel.
- Aplicación estática con interactividad en el navegador, PWA y almacenamiento local. No hay backend propio, autenticación, base de datos ni integración de IA generativa en la aplicación.
- Traductor: MyMemory y Free Dictionary API; audio: Web Speech API. Las consultas externas requieren conexión y no deben contener datos privados.
- Las 49 lecciones originales, 200 flashcards y 28 ejercicios iniciales son una referencia histórica, no límites de crecimiento.
- Consultar README.md, ARCHITECTURE.md, ROADMAP.md, CONTRIBUTING.md, .agents/WORKFLOW.md y la skill correspondiente antes de trabajar. El roadmap vigente prevalece sobre el estado histórico de migration/.

## Arquitectura y mantenibilidad
- docs/: contenido fuente; un archivo Markdown por tema. MDX solo cuando se necesite interactividad o composición.
- plugins/: lógica de compilación e índices (buscador, flashcards); no duplicar las tablas de vocabulario o verbos.
- src/components/: componentes, hooks y lógica de dominio por funcionalidad; separar datos, evaluación, almacenamiento y presentación.
- src/utils/: utilidades transversales sin dependencia de componentes; mantener persistencia, reglas educativas y mensajes localizados en su módulo. La validación TypeScript obligatoria incluye locales y parámetros sin uso (npm run typecheck; alias npm run check:unused); confirmar referencias MDX, plugins y rutas antes de eliminar exportaciones.
- src/pages/: entradas de rutas; src/theme/: extensiones de Docusaurus; preferir wrappers sobre reemplazar temas completos.
- src/css/custom.css: punto de entrada de estilos globales; mantener el orden de imports. src/css/tokens.css: variables de tema. Los demás CSS globales se organizan por responsabilidad; *.module.css: estilos específicos. Evitar CSS inline y reglas globales innecesarias. Al extraer estilos, preservar selectores, especificidad, orden y media queries; comprobar ambos temas y responsive.
- static/ y src/client/: recursos públicos, manifest y service worker. No cachear datos privados ni consultas de terceros.
- Respetar SSR: no acceder a window, localStorage, navigator o speechSynthesis durante renderizado del servidor. Manejar ausencia de API, errores, carga y estados vacíos.
- Preservar rutas públicas, slugs explícitos e identificadores de tarjetas. Docusaurus puede quitar prefijos numéricos de los nombres de archivos: comprobar permalink real, no deducirlo únicamente del nombre. Preferir enlaces Markdown relativos entre documentos del mismo árbol; cuando un documento tenga traducción independiente, utilizar Link de Docusaurus con la ruta pública localizada y conservar los IDs de anclas compartidas. Mantener claves de traducción estáticas y evitar duplicar lógica o contenido educativo.
- Reutilizar funciones existentes y evitar nuevas dependencias, frameworks, backend o servicios sin justificación y autorización cuando amplíen el alcance.
- Mantener responsive, modo claro/oscuro, navegación por teclado, etiquetas accesibles y mensajes de error comprensibles.

## Contenido educativo
- En lecciones ampliadas incluir definición en inglés sencillo y español, objetivos, teoría, ejemplos, errores frecuentes, práctica con soluciones y resumen según corresponda. Explicaciones en español; ejemplos en inglés y traducción cuando corresponda.
- Usar etiquetas editoriales informativas y clases compartidas elp-lesson-tags y elp-definition-pair; evitar badges decorativos excesivos o niveles MCER sin fundamento.
- Preservar temas, subtemas, tablas, ejemplos, notas, ejercicios y pronunciaciones del original. Distinguir material nuevo; no inventar atribuciones.
- Conservar orden pedagógico y numeración original 01–49; fonética formal después del bloque básico.
- Usar templates/lesson.md, encabezados jerárquicos y admonitions. Omitir apartados no aplicables.
- Preferir tablas simples con encabezados claros (Inglés, Español, Pronunciación, Ejemplo, Respuesta) para compatibilidad con modo de estudio.
- En las lecciones 31 y 46, conservar estructura e identificadores de las tablas numeradas; revisar el extractor si cambia el formato.
- No presentar pronunciación aproximada como IPA ni asignar niveles MCER sin fundamento. Las traducciones válidas no siempre coinciden con respuestas predefinidas.
- No publicar datos personales, secretos ni documentos privados; sustituir ejemplos identificables por ficticios y registrar la decisión.

## Flujo de trabajo y publicación
1. Inspeccionar rama base, estado del PR, instrucciones y archivos afectados; identificar dependencias y criterios de aceptación.
2. Preparar cambios coherentes completos, revisar el diff, referencias cruzadas, rutas, tipos, estados vacíos y comportamiento móvil.
3. Cuando haya entorno de ejecución, ejecutar npm ci si corresponde, npm run typecheck y npm run build antes de publicar; ejecutar pruebas CORE existentes si aplican. No afirmar que se ejecutaron comandos no disponibles.
4. Agrupar cambios relacionados antes de actualizar la rama. Evitar un push por archivo o por cambio parcial. Con Git local, pueden existir varios commits locales y un solo push; con API, preferir un árbol y commit atómicos para un lote. No reescribir historial ni usar force push sin autorización.
5. Usar la misma rama/PR abierto para cambios del lote; si ya se fusionó, crear rama desde qa-env y PR nuevo hacia qa-env. Reservar PR qa-env → main para promoción de versión; la migración inicial de infraestructura es una excepción hacia main. No escribir directamente en main ni fusionar sin autorización.
6. Revisar CI del SHA más reciente y Vercel solo cuando corresponda a producción; no confundir ejecuciones anteriores con la revisión actual. Si fallan, leer logs, corregir causa y agrupar el fix; no desactivar validaciones para aprobar.
7. Informar qué se implementó, qué se verificó realmente y qué falta. Recomendar merge a qa-env solo con CI correcto y validación funcional pertinente; los previews de Vercel no son requisito. Promover a main mediante PR con regresión y verificar el despliegue después de la fusión. Si no hay acceso a logs de Vercel, declarar el límite.
8. Actualizar README, skills, reglas y documentación afectada cuando cambien arquitectura, funciones, seguridad o flujo de trabajo.

## Calidad proporcional
- CI: npm ci, auditoría npm audit --json informativa, npm test, npm run typecheck y npm run build con detección de enlaces rotos activa.
- Cypress es la herramienta E2E elegida para este proyecto; incorporar una suite pequeña de flujos CORE en una fase dedicada, con lockfile generado por npm y CI reproducible. Mantener node:test para lógica unitaria. No introducir Playwright.
- No agregar suites E2E extensas, umbrales de cobertura, commitlint, hooks obligatorios ni controles rígidos de contenido sin necesidad y aprobación.
- Priorizar pruebas específicas de lógica CORE (búsqueda, evaluación, filtros, persistencia y parsing) y smoke manual en PC/móvil.
- Comprobar compatibilidad de datos existentes en localStorage; versionar claves si cambia el esquema y definir migración o degradación segura.
- Nunca deshabilitar onBrokenLinks ni sustituir correcciones por silenciamiento de errores.

## Seguridad y dependencias
- Versionar package-lock.json; regenerarlo con npm, mantenerlo sincronizado y validar instalación reproducible.
- Revisar npm audit y distinguir avisos directos de efectos transitivos; no interpretar cero alertas como ausencia absoluta de riesgos.
- No ejecutar npm audit fix --force indiscriminadamente. Evaluar versiones corregidas, compatibilidad de overrides, build y regresión funcional. Revisar también las GitHub Actions obsoletas.
- Evitar credenciales en código cliente, logs, archivos de agentes, PR o ejemplos. El repositorio es público.
- Tratar respuestas de APIs como datos no confiables; validar estructura, evitar HTML sin sanear, gestionar límites, errores y cancelación.

## Conventional Commits
Formato: tipo(alcance opcional): descripción breve en español.
Tipos: feat, fix, docs, style, refactor, perf, test, build, ci, chore, revert.
- docs para lecciones y documentación; feat para funcionalidad; fix para errores; style para presentación sin cambios funcionales.
- Mantener prefijos y scopes en minúsculas. Usar ! o BREAKING CHANGE si hay incompatibilidades.
- Agrupar por intención, no por archivo. No reescribir commits históricos.

Ejemplos:
- docs(grammar): agregar lección sobre presente simple
- fix(search): resolver rutas de resultados
- chore(ai): actualizar instrucciones de agentes

## Skills y orquestación
Consultar .agents/README.md para selección de skills y .agents/WORKFLOW.md para el flujo compartido. Son instrucciones versionadas, no agentes autónomos ni herramientas ejecutables. No instalar servicios o conectores por defecto.

## Arquitectura Cypress
- Specs por flujo de usuario, con Arrange/Act/Assert y aserciones explícitas en el spec. Reutilizar acciones funcionales de `e2e/cypress/support/actions/` y selectores de `support/selectors.js`; reservar Custom Commands para flujos transversales.
- No crear clases POM por defecto, ni exponer estado interno de React solo para automatizar. Las acciones de este proyecto operan por UI; los App Actions directos quedan reservados para preparación de estado cuando exista una API estable.
- Preferir IDs/data-testid para controles, roles/labels y texto para comportamiento visible o i18n. Usar reintentos nativos, no waits fijos, mantener aislamiento y no esconder assertions de negocio en helpers.

- Para materializar Set, Map o sus iteradores en arrays del cliente, usar Array.from(...), no spread directo; el build produjo opciones [object Set] aunque las pruebas unitarias aprobaron. Validar el build real con Cypress cuando cambien colecciones.
- Usar alias Cypress descriptivos por dominio (p. ej. delayedTranslation), evitando palabras reservadas como slow. Ante un fallo de selección, comprobar opciones reales y valores, no solo texto ni ampliar timeouts.
- Simular APIs externas, fallos HTTP y reloj cuando se pruebe recuperación; conservar aserciones de estado y datos, sin sleeps ni omisión de pruebas. Revisar los resultados del SHA exacto.

## Offline Learning
- Generar inventario desde el build real, no desde slugs deducidos. Mantener archivos públicos de mismo origen, comprobar respuesta y hash, descargar a caché temporal antes de activar un paquete. Preservar paquete previo ante fallo y no borrar localStorage de estudio. No cachear API externa, secretos ni respuestas privadas. Validar navegación offline real y distinguir caché de descarga explícita.

## Consistencia editorial e internacionalización
- En listas de navegación de lecciones, ocultar prefijos numéricos visibles sin cambiar IDs, rutas, orden pedagógico ni referencias del material. La búsqueda por número y los identificadores originales se conservan.
- Para contadores dinámicos en ES/EN, utilizar claves estáticas de traducción `.one` y `.other`, con singular cuando el valor sea 1 y plural para 0 y demás enteros. Ajustar sustantivo, adjetivo y verbo de la oración; no concatenar una `s` ni reutilizar cadenas plurales para singular. Si se agregan idiomas con otras reglas, usar su categoría de pluralización correspondiente. Comprobar 0, 1 y múltiples en QA. Mantener etiquetas descriptivas y claves i18n estables.

## Traducción completa ES/EN
- Mantener español como fuente canónica e inglés en `i18n/en/docusaurus-plugin-content-docs/current/`, mismo nombre de archivo, ID, slug, tags y orden. Traducir títulos, explicaciones, instrucciones, encabezados y textos de interfaz; conservar ejemplos ingleses, equivalencias españolas, pronunciaciones, respuestas, tablas y componentes. No añadir idiomas ni API externa sin aprobación.
- Mantener anclas existentes al traducir encabezados (IDs explícitos cuando cambien), revisar enlaces entre traducciones y documentos todavía no traducidos. Indexar la versión localizada con fallback al original; no duplicar resultados ni fuentes de flashcards. Preservar numeración interna y comprobar modo estudio, offline y navegación ES/EN.

- Antes de publicar traducciones ejecutar `npm run check:i18n` sobre todo el árbol. Usar Link con rutas públicas verificadas en referencias entre documentos localizados y de fallback, en ambos sentidos. El control se ejecuta también antes del build; mantener `onBrokenLinks: 'throw'` como comprobación definitiva. No inventar rutas ni desactivar controles.

- Preflight obligatorio de migración: antes de escribir una lección, simular el lote con `npm run check:i18n -- --plan fundamentals/50-possessive-nouns.md` (rutas relativas a docs; admite varias). Revisar todas las referencias entrantes y salientes que indique, incluso índices y páginas auxiliares; aplicar Link con rutas públicas verificadas y anclas preservadas. Después de preparar la traducción, ejecutar `npm run check:i18n` sin parámetros y el build completo. Si solo hay API remota, enumerar el árbol Git recursivo del SHA base, inspeccionar por tandas todos los documentos efectivos EN (traducción si existe, fuente ES si no), más las nuevas traducciones, sin asumir que el inventario histórico o una búsqueda parcial es exhaustivo. Agrupar traducción, enlaces y roadmap en un commit atómico antes de actualizar el PR; declarar cualquier comprobación que no pueda ejecutarse.

- Al traducir índices o etiquetas de navegación, buscar en todos los specs Cypress y acciones compartidas las expectativas de texto del idioma anterior. Seleccionar enlaces por href localizado estable cuando se prueba navegación y comprobar explícitamente la etiqueta esperada en cada idioma cuando se prueba i18n. Actualizar las aserciones en el mismo lote; no eliminar cobertura ni aumentar timeouts para ocultar discrepancias.

## Documentación y aceptación de estabilización
- Mantener README como entrada breve, ARCHITECTURE.md para contratos técnicos, CONTRIBUTING.md para flujo y ROADMAP.md para pendientes/decisiones. No duplicar métricas históricas como actuales; citar SHA y CI.
- No declarar traducción completa por presencia de archivos: revisar auxiliares EN, fallback y cotejo editorial. No declarar WCAG ni ausencia de vulnerabilidades por CI verde.
- Antes de promover: resolver condiciones R-01 a R-09 del roadmap según prioridad; registrar pruebas manuales, mediciones móviles repetidas y riesgo residual explícito. No crear release ni desplegar por iniciativa propia.

## Ramas y despliegues
- Desarrollo: ramas feat/*, fix/*, docs/* desde qa-env y PR hacia qa-env. Main es producción; promoción explícita por PR qa-env → main, sin fusionar automáticamente. Mantener ambas ramas sincronizadas cuando haya fixes de producción.
- GitHub Actions valida PR y push a main y qa-env, conserva todas las pruebas y reutiliza el build validado como artefacto del mismo run para Cypress. No descargar builds de otros SHA ni eliminar comprobaciones.
- Vercel: rama de producción main; deshabilitar despliegues Git de las demás ramas mediante vercel.json. No exigir un check Vercel de preview en QA. Revisar producción tras promover. No crear v2.1.0 hasta completar traducción y QA final.

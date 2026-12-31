# EnglishLearningPersonal (ELP)

Biblioteca personal de inglés y plataforma web de práctica activa. Reúne apuntes estructurados, audio, vocabulario, ejercicios y herramientas de consulta en una aplicación instalable desde el navegador.

**Sitio publicado:** [english-learning-personal.vercel.app](https://english-learning-personal.vercel.app/)

## Objetivo

Transformar un manual de inglés de 125 páginas en una experiencia digital organizada, mantenible y accesible desde computadora y celular. El proyecto prioriza el aprendizaje personal sobre una arquitectura empresarial innecesaria.

El contenido original consta de 49 lecciones en siete bloques. La plataforma incorpora 200 flashcards y un banco inicial de 28 ejercicios. Estas cantidades son referencias iniciales, no restricciones de crecimiento.

## Ruta de aprendizaje

| Bloque | Contenido | Originales | Total editorial |
| --- | --- | ---: | ---: |
| 01 Fundamentos | Abecedario, números, matemáticas, fechas, pronombres, posesivos y descripción | 17 | 19 |
| 02 Presente y comunicación | Verbos, rutinas, auxiliares, Have Got y To | 10 | 12 |
| 03 Pronunciación | Fonética, linking y vocales | 2 | 2 |
| 04 Tiempos verbales | Mapa verbal, doce tiempos especializados y conjugaciones | 3 | 16 |
| 05 Gramática y estructuras | Preposiciones, preguntas, conectores, formación de palabras y ortografía | 7 | 8 |
| 06 Vocabulario cotidiano | Situaciones reales, compras, ocupaciones y vocabulario frecuente | 7 | 10 |
| 07 Inglés profesional | QA Automation, comunicación y práctica integrada | 3 | 3 |
| **Total** | | **49** | **70** |

Consultar [guía de estudio](docs/study-guide.md), [inventario](migration/INVENTORY.md) y [auditoría de migración](migration/AUDIT.md). El PDF original no se publica en el repositorio; el cotejo literal integral sigue pendiente.

## Funcionalidades

| Herramienta | Ruta | Propósito |
| --- | --- | --- |
| Biblioteca | / | Inicio, bloques de aprendizaje y accesos directos. |
| Buscador | /buscar | Índice local de títulos y contenido; coincidencias parciales, relevancia y acceso a lecciones. |
| Traductor | /traductor | Español ↔ inglés, copia, IPA disponible y audio. |
| Pronunciación | /pronunciacion-audio | Texto libre, voces disponibles, acento y velocidad. |
| Comparador de conjugaciones | /conjugaciones | 100 verbos irregulares del manual y 18 regulares, 7 pronombres, 12 tiempos, afirmaciones, negaciones, preguntas, audio y copia. |
| Flashcards | /flashcards | 100 palabras y 100 verbos; categorías, sesiones, audio y autoevaluación. |
| Ejercicios | /ejercicios | Selección múltiple, completar y traducción; explicaciones y repaso de errores. |
| Favoritos | /favoritos | Guardar lecciones, palabras y verbos; buscar y filtrar. |
| Modo de estudio | Dentro de las lecciones | Ocultar y revelar celdas de tablas compatibles. |
| Acerca del proyecto | /acerca | Origen, propósito, autor y tecnologías. |
| Novedades | /novedades | Blog nativo y seguimiento de la evolución. |
| PWA | Navegador compatible | Instalación y consulta offline limitada. |

Las funcionalidades se describen según el código de esta revisión; su disponibilidad en producción depende de la fusión y el despliegue. Las 28 preguntas interactivas no incluyen automáticamente los ejercicios escritos de las lecciones.

## Ampliación editorial de lecciones

La primera ampliación desarrolló las 49 lecciones originales, bloque por bloque. Cada tema ampliado incorpora objetivos, definición bilingüe, teoría, ejemplos, errores frecuentes, práctica y resumen según corresponda, sin perder los apuntes originales. La plantilla y estilos compartidos mantienen consistencia visual. Consultar [seguimiento editorial](migration/EXPANSION.md).

La segunda ampliación añade las lecciones 50–69: posesivos, doce tiempos verbales, conjugaciones, Have y To, matemáticas, dinero y compras, patrones ortográficos y ocupaciones. La lección 70 cubre las categorías de edad. El contenido suma 70 lecciones (49 originales y 21 nuevas). Para más información, consultar [segunda ampliación editorial](migration/EXPANSION-2.md) para conocer el estado de CI, revisión y fusión.

## Fundamentos de aprendizaje

- **Recuperación activa (active recall):** intentar recordar una respuesta antes de verla. Se aplica mediante flashcards, ejercicios y modo de estudio.
- **Práctica distribuida:** repartir el repaso en sesiones cortas durante varios días. ELP permite sesiones y repaso manual; todavía no implementa un algoritmo automático de repetición espaciada.
- **Retroalimentación:** mostrar una respuesta modelo y su explicación para identificar errores. Los ejercicios comparan variantes predefinidas; no evalúan semánticamente todas las traducciones posibles.
- **Comprensión y producción:** combinar lectura, escucha, escritura y conversación; el audio sintético apoya la práctica, pero no mide la pronunciación del estudiante.
- **IPA y aproximaciones:** el Alfabeto Fonético Internacional representa sonidos; las lecturas aproximadas en español son ayudas didácticas, no equivalentes exactos.

## Stack tecnológico

| Tecnología | Responsabilidad |
| --- | --- |
| Docusaurus 3.10.2 | Generación estática, rutas, navegación, documentación y tema. |
| React 19 | Componentes e interacción en el navegador. |
| TypeScript 5.9 | Tipos y comprobación estática. |
| Markdown / MDX | Contenido editable y componentes interactivos cuando se necesiten. |
| CSS Modules / Infima | Estilos por componente, tokens, responsive y modo oscuro. |
| Node.js 22 / npm | Entorno recomendado de desarrollo, compilación e instalación reproducible. |
| Web Speech API | Síntesis de voz mediante speechSynthesis. |
| localStorage | Favoritos, preferencias y progreso de flashcards por navegador. |
| Service Worker / Cache Storage | PWA y caché de recursos públicos. |
| GitHub Actions / Vercel | Integración continua y alojamiento. |

## Arquitectura

ELP utiliza **generación de sitios estáticos (SSG)**: Docusaurus procesa Markdown/MDX y plugins durante el build, genera HTML y recursos JavaScript/CSS, y React incorpora interactividad en el cliente. Esto evita un servidor de aplicación propio para el contenido.

```mermaid
flowchart TD
    D[Documentos Markdown y MDX] --> B[Build Docusaurus]
    P[Plugins de búsqueda y flashcards] --> B
    B --> S[Sitio estático en Vercel]
    S --> U[Navegador o PWA]
    U --> L[localStorage]
    U --> C[Service Worker y Cache Storage]
    U --> A[Web Speech API]
    U --> T[MyMemory y Free Dictionary API]
```

La aplicación no tiene backend propio, base de datos, autenticación ni IA generativa integrada. Las APIs externas del traductor son una excepción al procesamiento local. La separación por funcionalidad evita que la interfaz, la lógica de evaluación y los datos dependan de un único archivo.

## Estructura del repositorio

```text
EnglishLearningPersonal/
├── .agents/
│   ├── README.md             # Catálogo de instrucciones
│   ├── WORKFLOW.md           # Orquestación ligera
│   └── skills/               # Skills versionadas
├── .github/workflows/ci.yml  # Integración continua
├── docs/                     # Lecciones, guía y práctica
├── migration/                # Inventario y auditoría del manual
├── plugins/
│   ├── local-search/         # Índice de búsqueda
│   └── flashcards/           # Extracción de tablas
├── src/
│   ├── client/               # Registro del service worker
│   ├── components/           # Herramientas y lógica reutilizable
│   ├── utils/                # Utilidades transversales de texto, arreglos y navegador
│   ├── css/                  # Entrada custom.css, tokens y estilos globales por responsabilidad
│   ├── pages/                # Entradas de páginas interactivas
│   └── theme/                # Extensiones de Docusaurus
├── static/                   # Logo, iconos, manifest, SW y offline
├── templates/lesson.md       # Plantilla de contenido
├── AGENTS.md                 # Reglas de colaboración
├── docusaurus.config.ts
├── sidebars.ts
├── package.json
└── package-lock.json
```

## Instalación local

Requisitos: Git, Node.js 22 recomendado y npm. No necesita Docker, credenciales ni servicios locales.

```bash
git clone https://github.com/AndersonACP25/EnglishLearningPersonal.git
cd EnglishLearningPersonal
npm ci
npm run start
```

Abrir http://localhost:3000.

| Comando | Uso |
| --- | --- |
| npm ci | Instalar las versiones del lockfile. |
| npm run install:all | Instalar dependencias de la aplicación y Cypress en orden. |
| npm run check | Ejecutar pruebas CORE y TypeScript en paralelo. |
| npm run validate | Ejecutar check y, si pasa, build completo (incluye i18n y manifest offline). |
| npm run start | Servidor de desarrollo con recarga. |
| npm test | Ejecutar pruebas unitarias CORE con Node.js. |
| npm run typecheck | Revisar tipos, locales e importaciones sin uso, sin emitir archivos. |
| npm run check:unused | Alias de la validación TypeScript obligatoria, incluidos locales y parámetros sin uso. |
| npm run audit:app | Auditoría JSON del árbol de dependencias de la aplicación. |
| npm run audit:e2e | Auditoría JSON del árbol independiente de Cypress. |
| npm run perf:report | Medir recursos, tamaños gzip y paquetes offline de un build existente. |
| npm run build | Generar sitio estático y validar enlaces. |
| npm run serve | Servir el build de producción localmente. |
| npm run clear | Limpiar caché de Docusaurus. |
| npm audit | Consultar avisos de seguridad. |

En VS Code, usar la versión TypeScript del workspace.

## Funcionamiento de las herramientas

### Búsqueda y flashcards

Los plugins locales generan índices durante la compilación. El buscador normaliza tildes y mayúsculas y devuelve coincidencias por título y contenido. Docusaurus puede eliminar prefijos numéricos de nombres de archivos; las rutas deben seguir los permalinks reales y los slugs explícitos.

Los mazos se extraen de las tablas numeradas de las lecciones 31 y 46. No se mantienen copias independientes de las palabras. El estado aprendido/repasar, las categorías, el sentido de traducción y los favoritos permiten personalizar la práctica.

### Pronunciación y traductor

El laboratorio usa Web Speech API, texto libre de hasta 500 caracteres, cuatro velocidades y voces de inglés estadounidense o británico cuando el sistema las ofrece.

El traductor usa [MyMemory](https://mymemory.translated.net/doc/spec.php) (hasta 500 bytes por consulta) y [Free Dictionary API](https://dictionaryapi.dev/) para IPA de palabras inglesas cuando esté disponible. Requiere Internet; puede estar sujeto a cuotas, errores y disponibilidad externa. El texto consultado se envía al proveedor: no introducir datos privados. No requiere API keys propias.

### Ejercicios, favoritos y modo de estudio

Los 28 ejercicios iniciales incluyen 12 de gramática, 8 de vocabulario y 8 de traducción. Las sesiones permiten filtros, aleatorización, respuestas modelo, puntuación y repaso de errores; los resultados no se guardan históricamente.

Favoritos guarda lecciones y tarjetas por identificador. El modo de estudio permite revelar celdas de tablas simples cuyos encabezados reconoce; no oculta automáticamente párrafos libres, tablas complejas ni todas las respuestas fuera de tablas. Las preferencias son locales.

## PWA y almacenamiento

Una **Progressive Web App** es un sitio que puede instalarse desde navegadores compatibles y ofrecer capacidades adicionales, como caché offline.

- Android/Chrome: menú → Instalar aplicación o Agregar a pantalla de inicio.
- iOS/Safari: Compartir → Agregar a pantalla de inicio.
- El service worker se registra en la aplicación compilada, mediante HTTPS o localhost. Para probar ambos idiomas y la PWA, ejecutar `npm run preview:local`.
- Desde Herramientas → Contenido offline, seleccionar idiomas y bloques, consultar tamaño y descargar. Esperar confirmación antes de desconectar. La caché de navegación previa sigue disponible como complemento.
- El paquete incluye las páginas seleccionadas y recursos compartidos. El traductor requiere Internet y algunas voces también. El navegador puede liberar almacenamiento; instalar la PWA no equivale a descargar el paquete.

localStorage conserva favoritos, estado de flashcards y preferencias de estudio por navegador y origen. No sincroniza PC y celular ni previews con producción; puede perderse al borrar datos del navegador. No almacena cuentas ni ofrece copia de seguridad todavía.

## CI/CD, seguridad y publicación

GitHub Actions valida PR hacia main y pushes a main con Node.js 22, checkout/setup-node v6, npm ci, auditoría informativa, pruebas CORE, typecheck y build. Se mantiene la detección de enlaces rotos. El job Cypress E2E se ejecuta después de CORE, TypeScript y build. No se imponen umbrales de cobertura ni commitlint.

Vercel: proyecto estático, preset Docusaurus, raíz del repositorio, instalación npm ci, build npm run build, salida build, Node.js 22 recomendado. Los despliegues automáticos se limitan a main mediante vercel.json; confirmar Production Branch main en Settings → Environments → Production → Branch Tracking. Como respaldo, elegir Only build production en Ignored Build Step (los builds cancelados aún pueden consumir cuota).

Para reducir previews parciales:

1. Preparar y revisar un lote completo de cambios.
2. Validar localmente cuando haya terminal disponible.
3. Agrupar commits antes de un push; con API, preferir commit atómico por lote.
4. Abrir o actualizar PR y verificar CI y Vercel del último SHA.
5. Hacer smoke funcional pertinente y fusionar solo con autorización del propietario.

La auditoría de dependencias es informativa. Durante la estabilización del PR #6, npm reportó 36 → 0 vulnerabilidades al fijar cinco dependencias transitivas (css-what, serialize-javascript, tinypool, uuid y websocket-driver). El resultado corresponde a esa auditoría, no garantiza seguridad futura. Mantener lockfile sincronizado y validar compatibilidad al modificar overrides. Evitar npm audit fix --force indiscriminado.

## Desarrollo asistido por IA

[AGENTS.md](AGENTS.md) define reglas compartidas. [.agents/README.md](.agents/README.md) describe skills y [.agents/WORKFLOW.md](.agents/WORKFLOW.md) define la orquestación ligera: análisis, implementación, revisión, validación, publicación y aprobación.

Las skills son instrucciones versionadas, no plugins instalados ni agentes ejecutándose en segundo plano. No se requieren MCP, claves de modelos ni un framework de orquestación.

Utilizar Conventional Commits en español, por ejemplo:

```text
docs(grammar): agregar lección sobre presente simple
fix(search): corregir rutas de resultados
chore(ai): actualizar instrucciones de agentes
```

## Estado y roadmap

| Fase | Estado |
| --- | --- |
| 1 Arquitectura | Implementada |
| 2 UX/UI | Implementada |
| 3 Agentes y skills | Implementada, con actualización de reglas |
| 4 Migración | 49 lecciones incorporadas; cotejo integral pendiente |
| 5 CI/CD | Implementada |
| 6 PWA | Implementada; gestor de paquetes offline y validación de integración CI #151; smoke móvil pendiente |
| 7 Herramientas de aprendizaje | Implementada; estabilización y smoke funcional pendientes |
| 8 Seguimiento e IA | Seguimiento local, metas, historial y repaso espaciado por bloque implementados. IA sin definir |

Mi progreso, Mi cuaderno, la palabra del día, las exportaciones y los exámenes funcionan sin una cuenta. La sincronización es manual mediante respaldos JSON.

## Privacidad y limitaciones

Repositorio público: no publicar secretos, documentos privados ni información personal. El material fonético aproximado y las traducciones automáticas requieren criterio pedagógico. No se ofrece certificación de nivel MCER. Revisar en PC y móvil las herramientas modificadas antes de considerar una fase validada.

### Navegación y traductor renovados

Los siete índices comparten tarjetas de lecciones con títulos sin prefijo numérico. El filtro del sidebar busca por nombre o número, sin sustituir el buscador de contenido completo. El buscador admite formatos de carga del índice y consulta metadatos de rutas de Docusaurus. El traductor utiliza dos paneles, intercambio de idiomas, audio y copia; conserva los proveedores originales y el envío explícito con Traducir para evitar consultas externas por cada pulsación. El límite se mide en bytes UTF-8. Validar funcionalmente en PC, móvil y modo oscuro tras publicar.

## Cypress E2E

Cypress es el framework elegido para automatización de navegador. La suite vive en `e2e/` para separar sus dependencias del sitio y conservar el lockfile principal. Usa Node 22. Los casos CORE cubren navegación, búsqueda, favoritos, móvil, conjugaciones, flashcards y ejercicios. No requiere Cypress Cloud ni credenciales.

Instalación reproducible: `npm ci` y `npm ci --prefix e2e`. Ambos lockfiles están versionados; al cambiar dependencias, actualizar el lockfile correspondiente con npm y revisar el diff. En una terminal, `npm run build` y `npm run serve -- --port 3000`; en otra, `npm run e2e:open` (interactivo) o `npm run e2e:run` (headless Electron). CI ejecuta el job E2E después de las validaciones CORE y conserva capturas de fallos. CI utiliza únicamente npm ci para instalar dependencias y conserva las evidencias de fallos.

## Presentación y descubrimiento

El sitio utiliza etiquetas nativas de Docusaurus y filtros combinados de texto, categoría y etiqueta. Las 70 lecciones se clasifican por temas, no por niveles MCER arbitrarios. La lección 51 incluye una comparación con Tabs nativos; se conservan sus tablas. La fecha de última actualización se obtiene del historial Git (requiere historial disponible en el entorno de compilación). La portada tiene descripción SEO y se genera un sitemap con el preset clásico; se mantiene la imagen social existente. No se requieren dependencias adicionales.

## Internacionalización progresiva

Español es el idioma predeterminado (`/`) e inglés está disponible bajo `/en/`. Se usa el selector nativo y los catálogos `i18n/en/`. La navegación, pie de página, portada, presentación, guía de estudio, novedades y las ocho interfaces interactivas cuentan con traducción inglesa. Las traducciones completas de las 70 lecciones se incorporan progresivamente; las pendientes conservan las explicaciones originales. Los datos educativos bilingües se conservan. El catálogo de etiquetas mantiene sus claves y rutas. `npm run start -- --locale en` inicia el entorno inglés; `npm run build` compila ambos idiomas. No se duplican las fuentes de flashcards ni los datos de estudio.

## Resaltados de lectura

Abre Resaltados en una lección, selecciona texto de un párrafo o elemento de lista y elige un color. Los cuatro colores se guardan en localStorage por ruta e idioma. Se puede eliminar un fragmento o toda la lista. Se usa CSS Custom Highlight API sin modificar el DOM de React ni el Markdown. No se admiten tablas, código, respuestas plegadas, controles ni selecciones entre bloques. Si el contenido cambia, solo se recupera una coincidencia textual inequívoca; las selecciones no localizadas se pueden eliminar. Navegadores sin soporte visual conservan acceso a la lista. No hay sincronización automática entre dispositivos. Pendiente smoke móvil y modo oscuro.

## Vista previa bilingüe local

`npm start` ejecuta Docusaurus en modo desarrollo para un único idioma. Para probar el selector ES/EN y evitar 404 al navegar entre idiomas, usar `npm run preview:local`, que compila y sirve ambos idiomas en http://localhost:3000/. Para hot reload en inglés, usar `npm run start -- --locale en`. El componente LastUpdated conserva las fechas reales de Git en producción y muestra 19/12/2026 como fecha de referencia en desarrollo, sin el texto de simulación. El sidebar oculta los prefijos numéricos visualmente, pero permite buscar por número y mantiene IDs y rutas.

## Offline Learning 2.1

### Uso

1. Abre la aplicación compilada (HTTPS o localhost con `npm run preview:local`).
2. Ve a Herramientas → Contenido offline (`/offline`, `/en/offline`).
3. Selecciona español, inglés o ambos y los bloques/herramientas deseados.
4. Revisa el tamaño estimado y pulsa Descargar contenido. Mantén abierta la pantalla hasta confirmar la finalización.
5. Activa modo avión y comprueba que puedes reabrir la PWA y acceder al material descargado.
6. Al detectar una versión nueva, usa la selección guardada y actualiza manualmente. Puedes cancelar antes de activar el nuevo paquete o eliminarlo sin borrar los datos de estudio.

El tamaño es la suma de bytes de los archivos seleccionados, no el uso exacto de almacenamiento. El CI #151 midió 666 recursos y 37.463.151 bytes para el inventario bilingüe; puede variar en compilaciones posteriores. La cuota y el permiso de persistencia dependen del navegador. No se garantiza almacenamiento indefinido ni ejecución de descargas en segundo plano.

### Arquitectura

El build genera `offline-manifest.json` con rutas emitidas, grupos, tamaños y SHA-256. El Service Worker verifica respuestas públicas del mismo origen, prepara un paquete temporal y activa su puntero después de completar todos los recursos. Conserva el paquete anterior ante fallo o cancelación antes del commit. Los chunks de JavaScript compartidos pueden incluir material adicional al seleccionado. Se conserva la caché runtime y localStorage; eliminar una descarga explícita no borra estos datos.

El gestor separa modelo, cliente MessageChannel, estado React, almacenamiento, traducciones y presentación. El indicador de conexión usa navigator.onLine como señal, no como garantía de acceso al servidor. Las pantallas fallback ES/EN explican cuándo no hay contenido disponible. Las actualizaciones son manuales por hash de inventario, no automáticas ni por número de release.

### Calidad y límites

CI #151: 30 CORE y 36 Cypress aprobadas, incluyendo descarga por UI, interrupción del origen HTTP aislado, apertura de una lección no visitada, Flashcards y persistencia tras eliminar paquete. Esto no equivale a validar modo avión, reinicio de PWA, cancelación, actualización entre despliegues o cuota real en móvil. Ver [checklist manual](migration/OFFLINE-QA-CHECKLIST.md) y [roadmap](migration/OFFLINE-LEARNING-2.1.md). El preview Vercel del SHA probado alcanzó el límite de compilaciones; no se confirma despliegue en producción. La traducción de títulos y explicaciones avanza en el roadmap editorial ES/EN.

### Validación de enlaces i18n

`npm run check:i18n` revisa los enlaces Markdown relativos entre el árbol localizado EN y los documentos de fallback, en ambas direcciones, antes de compilar. Indica archivo, línea y destino; no modifica archivos. Usar `Link` de Docusaurus con la ruta pública verificada para corregirlos. El control es específico de enlaces inline y no sustituye al build estricto, que comprueba rutas y referencias renderizadas.

## Flujo QA y producción

- Crear ramas de trabajo desde `qa-env`, abrir PR hacia `qa-env` y validar GitHub Actions. No desplegar previews automáticamente.
- Promover a `main` mediante un PR de versión desde `qa-env` tras validar la regresión. El propietario autoriza la fusión. Verificar Vercel después de la promoción.
- CI ejecuta CORE, TypeScript, build bilingüe y validación de enlaces en `validate`. Publica `build/` como artefacto de corta duración, recuperado por Cypress en el mismo run, sin repetir la compilación. Las instalaciones reproducibles y evidencias de fallo se conservan.
- No exigir Vercel como check de PR cuando los previews están deshabilitados; revisar reglas de protección en GitHub. Conservar los checks CORE y Cypress.
- Para revisar QA localmente: `git checkout qa-env`, `git pull`, `npm ci`, `npm run preview:local`. No crear la release v2.1.0 hasta completar internacionalización y QA final.

## Mi progreso

En Herramientas → Mi progreso (`/progreso`) puedes consultar el avance general y por categoría. En cada lección elige Pendiente, En curso o Completada. Abrir una página no modifica el avance. Retomar abre la última lección marcada en curso. Solo las completadas cuentan para el porcentaje.

El navegador guarda un estado y una marca de tiempo por ID de lección en localStorage con el prefijo `elp-progress-v1:`. Las versiones ES y EN comparten los datos en el mismo origen y perfil. Volver a Pendiente elimina solo esa entrada. No hay sincronización automática, cuenta ni respaldo en el servidor. Borrar los datos del sitio elimina el avance.

### Tiempo e historial local

Mi progreso muestra el tiempo estimado de hoy, el acumulado y las cinco últimas lecciones distintas visitadas. Cada lección tiene una entrada `elp-activity-v1:` con su última visita, tiempo total y subtotal del último día local. No se guardan las teclas ni el contenido de las interacciones. El historial es independiente del estado manual.

El contador funciona en la lección visible con foco. Se pausa al salir o tras dos minutos sin interacción y se reanuda al volver, desplazarte, pulsar una tecla o tocar la pantalla. Se guarda cada 15 segundos y al salir. Un cierre inesperado puede perder el último intervalo. Los datos empiezan con esta versión.

### Rachas y meta semanal

La semana empieza el lunes según el calendario local. La meta inicial es de 60 minutos y se puede ajustar en Mi progreso. Cada día con al menos un minuto acumulado entre lecciones suma a la racha. Si ayer estudiaste, tienes hasta el final de hoy para continuarla. El mejor registro se conserva aunque se interrumpa la racha.

La meta se guarda en `elp-weekly-goal-v1`. Las entradas de actividad conservan los campos anteriores y añaden subtotales diarios por fecha local. De las entradas antiguas solo se puede recuperar el último subtotal fechado de cada lección. El tiempo total anterior se conserva completo.

### Exámenes por bloque

En **Herramientas → Exámenes por bloque** (/examenes), selecciona uno de los siete bloques. Cada intento presenta cinco preguntas en inglés con orden aleatorio y tres opciones. Al finalizar verás la puntuación, las explicaciones en el idioma de la interfaz y enlaces a las lecciones. Puedes reintentar con las mismas preguntas en otro orden. El mejor resultado de cada bloque se guarda en este navegador con la clave `elp-exam-best-v1:<bloque>`. La mejor marca se incluye en los respaldos JSON nuevos. No modifica el avance manual.

El historial local conserva los últimos diez intentos completos por bloque en `elp-exam-history-v1:<bloque>`, con fecha y puntuación, sin guardar respuestas. El último intento determina el próximo repaso. Si aciertas hasta tres preguntas, se sugiere el día siguiente. Con cuatro aciertos se esperan tres días y con cinco, siete días. Al abrir los exámenes, **Para repasar hoy** reúne los bloques pendientes. Puedes practicar antes de la fecha sugerida. El historial y las fechas de repaso permanecen en el dispositivo. Importar una marca anterior no inventa intentos.

### Exportar una lección, su categoría o el manual

En **Herramientas → Exportar lecciones** combina categorías completas y lecciones individuales. Buscar filtra la vista y conserva la selección. Marcar una categoría incluye todas sus lecciones aunque haya un filtro. El archivo sigue el orden del curso sin duplicados.

En modo lectura, abre **Más herramientas → Exportar lección** y selecciona la lección actual, su categoría o el manual completo. Elige TXT, Markdown o Imprimir / PDF. Para guardar un PDF selecciona esa opción en el diálogo del navegador. Las respuestas desplegables se omiten salvo que marques **Incluir respuestas**. La exportación se genera en el dispositivo y excluye las notas personales.

El manual sigue el orden de las lecciones en el idioma activo. Puedes cancelar la preparación. Si una página no está disponible, comprueba la conexión y vuelve a intentarlo. No se descarga un archivo parcial.

### Exportar apuntes

En Mi cuaderno, deja la búsqueda vacía para exportar todo o filtra por título o contenido. Texto plano (.txt) y Markdown (.md) descargan un archivo UTF-8 con títulos, fechas UTC y texto. Markdown conserva cada apunte en un bloque literal. Imprimir / PDF abre el diálogo del navegador para imprimir o guardar como PDF cuando el dispositivo lo permite. Estos documentos son para lectura. La restauración de datos utiliza el respaldo JSON.

### Mi cuaderno

Abre **Mis notas** en una lección para escribir un apunte de texto libre. Cada cambio con contenido se guarda en este navegador. Para eliminar la nota usa **Eliminar nota** y confirma. Vaciar el editor deja intacta la última versión guardada. En Herramientas → Mi cuaderno (`/cuaderno`) puedes buscar por título o texto y volver al editor. Las notas aparecen por fecha de edición, de más reciente a más antigua.

ES y EN comparten una nota por ID en `elp-notes-v1:` dentro del mismo perfil y origen. Si otra pestaña cambia el apunte, copia tu borrador antes de recargar. No hay sincronización automática ni respaldo externo. Al borrar los datos del sitio se pierden las notas. Evita incluir información sensible. Para acceder sin conexión, actualiza el paquete de herramientas y descarga las lecciones correspondientes.

### Sincronización manual y respaldos portátiles

En Mi progreso o Mi cuaderno abre **Sincronización manual y respaldos JSON**. Usa **Compartir respaldo** si tu navegador permite compartir archivos JSON o descarga el archivo y pásalo por un canal privado. En el otro dispositivo selecciona el archivo, revisa la lista y confirma. Los archivos contienen texto sin cifrar. Guárdalos en privado. La transferencia es manual y local. Incluye notas, estados, actividad por lección (con fechas para calcular rachas), meta semanal personalizada y mejores puntuaciones por bloque. No incluye favoritos, resaltados, flashcards ni ajustes del navegador.

El formato elp-study versión 1 acepta hasta 16 MB. La importación valida el archivo y los identificadores antes de escribir. Por defecto agrega solo registros nuevos. Compara las versiones de cada conflicto y elige cuál conservar. Para actualizar también el primer dispositivo, exporta desde el segundo e importa el resultado en el primero. Los borrados no se propagan. Si eliges reemplazar, sobrescribe los conflictos completos sin sumar tiempos y conserva los registros ausentes del archivo. Descarga primero una copia local. Si se interrumpe una escritura, el sitio intenta revertir los cambios y avisa si no pudo restaurarlos todos.

### Palabra del día

La portada ES/EN usa las 100 palabras de la lección 46, con una rotación por fecha local, ejemplos bilingües, audio mediante la voz del navegador, favoritos compartidos con Flashcards, práctica y acceso a los siete días anteriores. El contenido se incluye en la portada descargada. La reproducción sin conexión depende de las voces instaladas.

### Auditoría de rendimiento de laboratorio

El job Lighthouse de CI consume el build validado y genera ocho informes JSON (inicio ES, buscador ES, Present Simple ES e inicio EN, móvil/escritorio). Consultar el resumen del run y el artefacto `elp-lighthouse` (14 días). Se usa Lighthouse 13.9.1 mediante npx, Chrome headless y Node 22, sin añadir dependencias a la aplicación. Los scores son diagnósticos; no hay umbrales mínimos todavía. LCP y CLS son mediciones de laboratorio, TBT no sustituye INP real. Ver [auditoría de rendimiento](migration/PERFORMANCE-AUDIT.md).

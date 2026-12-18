# EnglishLearningPersonal

Biblioteca personal de aprendizaje de inglés con Docusaurus 3 y TypeScript.

**Sitio:** https://english-learning-personal.vercel.app/

## Inicio local
Node.js 20+ (recomendado 22) y npm.

```bash
npm install
npm run start
```

Abrir http://localhost:3000. Versionar package-lock.json para instalaciones reproducibles.

## Validación
```bash
npm run typecheck
npm run build
npm run serve
```

En VS Code seleccionar TypeScript: Select TypeScript Version → Use Workspace Version.

## Instalar como aplicación (PWA)
Abrir el sitio publicado en un navegador compatible. En Android/Chrome, usar el menú y elegir Instalar aplicación o Agregar a pantalla de inicio. En iOS/Safari, compartir y agregar a pantalla de inicio. La disponibilidad depende del navegador.

El service worker se registra en producción. Para probarlo localmente, ejecutar npm run build y npm run serve, abrir el sitio, recargar después de que el service worker tome control y visitar una lección. Probar una recarga de esa URL sin conexión; la caché no garantiza todas las lecciones ni toda navegación interna de Docusaurus. No se usa caché offline en npm run start. La primera carga requiere conexión.

## Buscador local
La opción Buscar abre /buscar. El índice se genera desde docs/ durante el arranque y la compilación de Docusaurus; no requiere API, backend ni claves. Busca en títulos y contenido, ignora tildes y mayúsculas y muestra fragmentos de coincidencias. Los nuevos apuntes se incluyen al reconstruir el sitio. El funcionamiento offline del buscador depende de que sus recursos estén almacenados en caché.

## Pronunciación mediante audio
El laboratorio /pronunciacion-audio usa Web Speech API (speechSynthesis) sin dependencias, API keys ni backend propio. Permite texto de hasta 500 caracteres, acentos estadounidense y británico, selección de voces disponibles, cuatro velocidades, reproducción y detención. Las voces dependen del sistema y algunas necesitan Internet. No graba ni evalúa la pronunciación del usuario. Validar audio en un navegador real de PC y Android.

## Flashcards
La ruta /flashcards genera dos mazos a partir de las tablas Markdown de las lecciones 31 y 46. Permite filtrar categorías, elegir dirección de traducción, tamaño de sesión, orden aleatorio y tarjetas pendientes de repaso. Las respuestas incluyen ejemplos o las tres formas verbales y audio sintético. El estado aprendido/repasar se guarda en localStorage por navegador; no se sincroniza ni usa un algoritmo de repetición espaciada. No se duplican las tablas del manual.

## Ejercicios interactivos
La ruta /ejercicios contiene un banco inicial de 28 preguntas (12 de gramática, 8 de vocabulario y 8 de traducción), con selección múltiple, completar y traducción escrita. Permite elegir tema, tipo y tamaño de sesión; el orden de preguntas es aleatorio. Incluye retroalimentación, enlaces de repaso, audio de respuestas modelo de traducción, puntuación y repetición de errores. La evaluación compara respuestas predefinidas ignorando mayúsculas, espacios repetidos y puntuación básica; no es una evaluación semántica de IA. El resultado no se conserva al cerrar la página.

## Favoritos
La ruta /favoritos permite consultar, filtrar, buscar y quitar lecciones, palabras y verbos guardados. Los botones se encuentran en las lecciones, los resultados de búsqueda y las respuestas de flashcards. Las flashcards permiten una sesión solo con favoritos. El almacenamiento local por navegador evita duplicados por ruta o identificador y actualiza las vistas abiertas; no hay sincronización entre dispositivos. Si el almacenamiento falla, los cambios pueden perderse al recargar.

## Modo de estudio
En las lecciones, activar Modo de estudio para ocultar traducciones, pronunciaciones, ejemplos o respuestas en tablas Markdown con encabezados reconocibles y estructura simple. Cada celda oculta tiene un botón Ver; Ocultar de nuevo reinicia las revelaciones. Volver a lectura restaura el contenido original. Las preferencias se guardan localmente. Las explicaciones en texto libre, tablas complejas y respuestas fuera de tablas no se ocultan automáticamente; los detalles desplegables del manual conservan su comportamiento. No se duplican ni modifican las lecciones.

## Traductor
La ruta /traductor consulta MyMemory para traducciones ES–EN y EN–ES (hasta 500 bytes por petición) y Free Dictionary API para IPA de palabras inglesas cuando esté disponible. Reutiliza la síntesis de voz del navegador. Requiere conexión para traducir y tiene límites externos. No enviar información privada; las consultas se transmiten a los proveedores. No requiere claves ni backend propio.

## Seguridad de dependencias
Se fijan mediante overrides cinco dependencias transitivas con versiones corregidas según la auditoría de npm. El candidato se generó con npm en GitHub Actions; npm audit reportó 0 vulnerabilidades. Mantener el lockfile y comprobar npm ci, typecheck y build antes de actualizar los overrides.

## Integración continua
GitHub Actions ejecuta npm ci, typecheck y build en PR hacia main y pushes a main. La auditoría npm audit --json es informativa y no bloquea el CI. No hay suite E2E ni umbrales de cobertura obligatorios. Conventional Commits se mantiene como convención de trabajo, sin un bloqueo automático.

## Estructura
- docs/: contenido modular.
- src/css/: estilos globales.
- templates/: plantillas educativas.
- AGENTS.md: reglas obligatorias de trabajo.
- .agents/skills/: instrucciones locales de agentes.

## Contribuciones
Usar Conventional Commits con descripciones en español, por ejemplo:
`docs(grammar): agregar lección sobre presente simple`.
Abrir PR hacia main y verificar typecheck y build antes de fusionar.

## Estado
Inicio y estilos base implementados. Las 49 lecciones están incorporadas en siete bloques, junto con la guía de estudio y las fuentes del manual. Consultar migration/INVENTORY.md para trazabilidad. Validación local realizada según confirmación del propietario. CI ligero configurado; sitio publicado en Vercel según confirmación del propietario. Identidad visual basada en el escudo aprobado, adaptado a SVG; PWA inicial implementada; validaciones de compilación, instalación y consulta offline pendientes. Cotejo integral pendiente. El repositorio es público: no publicar datos personales ni documentos privados.

# EnglishLearningPersonal v2.1.0 — Offline Learning y estabilización

**Borrador de release — no publicada.** Alcance previsto, sujeto a aceptación del candidato y comparación final con producción.

## Aprendizaje
- 70 lecciones en siete bloques y 82 documentos con archivo EN correspondiente; 200 flashcards y banco inicial de 28 preguntas interactivas.
- Buscador por contenido, categorías y etiquetas; herramientas de conjugación, traducción, audio y repaso.
- Modo estudio, notas, resaltados, favoritos, progreso, exámenes y palabra del día; exportación selectiva TXT/Markdown e impresión PDF, respaldo JSON de alcance limitado.

## Offline
- PWA con descarga por idioma/bloque, estimación, progreso, cancelación, actualización y eliminación de paquetes.
- Inventario de build y validación SHA-256; activación tras descarga completa, preservación del paquete previo ante fallo o cancelación antes de activar.
- Indicador de conexión, almacenamiento y pantallas alternativas bilingües.

## Estabilización
- Modularización de componentes, CSS y utilidades, índice compacto y optimización sin pérdida de iconos.
- Mejoras responsive, contraste, foco, semántica y objetivos táctiles.
- Cobertura de regresión y recuperación de datos, filtros Set/Map, traductor y offline.
- CI con build único, diagnósticos de rendimiento, seguridad y documentación de aceptación.

## Evidencia
CI [53042121974](https://github.com/AndersonACP25/EnglishLearningPersonal/actions/runs/53042121974), SHA 5a3be7d: 77 CORE, 103 Cypress, 14 auditorías Lighthouse, seis escenarios axe sin violaciones confirmadas. Medianas móvil ES/EN/lección 89/100/98; muestras atípicas conservadas. Resultado de referencia, no CI del SHA final.

## Limitaciones y pendientes
- Instalar no descarga automáticamente todo el contenido. Traductor requiere Internet; audio y almacenamiento dependen del navegador.
- Respaldo JSON local sin cifrar y de alcance limitado; no sustituye todos los datos de estudio.
- Localización 82/82 archivos no certifica cotejo pedagógico integral.
- 15 avisos transitivos únicos (36 entradas); dry-run sin corrección compatible, aceptación del propietario pendiente.
- Pendientes aceptación manual, revisión de incomplete axe, PWA real, rendimiento físico y CI/despliegue final.

Ver [changelog](../CHANGELOG.md), [plan de publicación](RELEASE-PLAN-v2.1.0.md) y [English release notes](RELEASE-v2.1.0.en.md). No crear tag ni release antes de GO.

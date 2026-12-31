# Changelog

Los cambios pendientes se registran en Unreleased. Solo asignar fecha y versión publicada después de aceptación, promoción y verificación del despliegue. La versión de distribución web se identifica por tag/release y SHA; el manifiesto npm privado conserva su versión interna hasta una decisión de versionado coordinada.

## [Unreleased] — objetivo v2.1.0

### Añadido
- Biblioteca de 70 lecciones en siete bloques; 82 documentos fuente con archivo EN correspondiente, incluidos cinco auxiliares de práctica, pronunciación, vocabulario, inglés profesional y referencias.
- Gestor PWA de paquetes offline por idioma/bloque, estimación, descarga verificada, actualización, cancelación y eliminación.
- Herramientas de lectura, modo estudio, notas, resaltados, progreso, exámenes, palabra del día, exportación selectiva y respaldo/importación de estudio según alcance de la guía de uso.
- Matrices de aceptación, arquitectura, documentación de contribución y auditorías reproducibles de calidad.

### Mejorado
- Componentes de flashcards, ejercicios, traductor, conjugaciones, buscador y resaltados separados por responsabilidad; utilidades y CSS compartidos.
- Índice local compacto, memoización, iconos PNG sin pérdida, reutilización de recursos offline verificados y diseño responsive.
- Contraste, foco, semántica, objetivos táctiles, tablas desplazables y enlaces distinguibles.
- CI con build único, CORE, Cypress, axe, Lighthouse repetido con trazas y diagnósticos de seguridad.

### Corregido
- Materialización de Set/Map en filtros de ejercicios/flashcards, selección offline y pronunciaciones.
- Recuperación de errores de persistencia, cancelación/reemplazo offline y exportación; cobertura de fallos y timeout del traductor.
- Referencias bilingües y localización de documentos auxiliares, preservando rutas y anclas.
- Comportamientos de foco y controles en lector y buscador; pruebas automatizadas de regresión.

### Seguridad y limitaciones
- 15 avisos únicos transitivos (36 entradas npm audit: 25 altas, 11 moderadas, 0 críticas); dry-run sin reducción. No se aplicó corrección incompatible. Aceptación explícita pendiente.
- Aceptación manual de accesibilidad, PWA física, smoke final y rendimiento móvil pendientes; no certificación WCAG ni métricas de campo.
- Traducción de archivos completa según inventario, no cotejo lingüístico/pedagógico integral.
- Traductor requiere Internet; audio depende de voces disponibles; respaldos locales sin cifrar no contienen todos los datos.

Evidencia de referencia: CI 53042121974, 77 CORE, 103 Cypress, 14 Lighthouse, seis escenarios axe sin violaciones confirmadas. No es una release publicada. Ver [notas ES](migration/RELEASE-v2.1.0.md), [notes EN](migration/RELEASE-v2.1.0.en.md) y [plan de publicación](migration/RELEASE-PLAN-v2.1.0.md).

## Historial anterior
Consultar releases y commits del repositorio. Este archivo comienza en el lote de estabilización; no reconstruye fechas ni versiones anteriores no verificadas.

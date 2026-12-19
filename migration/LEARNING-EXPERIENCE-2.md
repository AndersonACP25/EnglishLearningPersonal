# Learning Experience 2.0

Alcance acordado: mejoras seleccionadas por el propietario, por fases. Mantener las 69 lecciones, rutas, datos locales y pruebas unitarias.

| Fase | Alcance | Estado |
| --- | --- | --- |
| 1 | Buscador y acciones Guardar/Ver lección | Implementada; CI y smoke pendientes |
| 2 | Cypress E2E, smoke de búsqueda y favoritos, integración CI | Pendiente |
| 3 | Tags nativos, categorías y filtros combinados | Pendiente |
| 4 | Tabs, última actualización y SEO | Pendiente |
| 5 | Acerca del proyecto, autor y novedades | Pendiente |
| 6 | Internacionalización: interfaz y estrategia de traducción gradual | Pendiente |
| 7 | Highlight persistente por lección | Pendiente |
| 8 | Validación y cierre | Pendiente |

Cypress reemplaza la propuesta de Playwright para E2E, no las pruebas unitarias de Node. No instalar dependencias sin lockfile reproducible. Idiomas iniciales por definir antes de traducir contenido. Highlight debe preservar Markdown, accesibilidad y datos locales.

## Fase 1

El plugin de búsqueda entregaba el índice mediante importación dinámica; se sustituye por el módulo JSON síncrono de addRoute, igual que el plugin de flashcards. Es una hipótesis de integración basada en revisión de código, no una reproducción del fallo en navegador. Se agrega prueba de contrato con índice real, búsqueda de contenido y slug explícito. Guardar se integra a la barra de estudio; acciones de resultados en una fila adaptable. Confirmar búsqueda, recarga directa, navegación, favoritos y móvil en preview. No se cambia almacenamiento.

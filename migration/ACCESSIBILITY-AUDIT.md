# Fase 3 — Accesibilidad

Base qa-env: `531f4592a0f97226ff0091388b947f21bdc36fde` tras PR #47. Objetivo WCAG 2.2 AA; no se declara conformidad a partir de pruebas automáticas.

## Línea base

CI [53004416730](https://github.com/AndersonACP25/EnglishLearningPersonal/actions/runs/53004416730): 70/70 CORE, 69/69 Cypress, 8/8 Lighthouse. Accesibilidad 97 en Present Simple móvil/escritorio, 100 en las otras seis auditorías. Los scores no identifican por sí solos la causa ni prueban conformidad. Consultar informes JSON y repetir auditorías en estados interactivos.

## Plan

1. Foco y teclado: controles que desaparecen, navegación, selección, cierre de paneles, tablas y diálogos; WCAG 2.1.1, 2.4.3, 2.4.7, 2.4.11.
2. Semántica y nombres accesibles, estados, mensajes, formularios, tablas, jerarquía de encabezados e idioma; 1.3.1, 3.3.2, 4.1.2, 4.1.3.
3. Contraste claro/oscuro, foco visible, objetivos táctiles, zoom y reflow; 1.4.3, 1.4.10, 1.4.11, 2.5.8.
4. Auditoría automatizada de estados representativos con axe-core/Cypress si se puede instalar y bloquear de forma reproducible; mantener Lighthouse.
5. Regresión ES/EN y revisión manual con teclado y lector de pantalla; registrar limitaciones y pendientes.

## Primer lote

StudyTable conserva el mismo botón DOM al mostrar/ocultar celdas, añade aria-expanded y aria-controls con ID React estable. No renderiza respuestas ocultas. Sidebar devuelve foco al filtro al limpiar, en lugar de dejarlo en un botón que desaparece. Se conserva el diseño, persistencia y rutas. Pruebas de teclado en Cypress, pendientes de CI. No se ha ejecutado lector de pantalla ni inspección visual en esta sesión.

## Corrección CI del primer lote

CI #53005576947: CORE y Lighthouse correctos; 69/71 Cypress. Los dos nuevos casos no observaron el efecto de cy.press(ENTER) en Electron (aria-expanded permaneció false; filtro no recibió foco). La causa probable es la entrega del evento de teclado en el runner, no confirmada como defecto de la aplicación. Se usa type('{enter}') dirigido al botón enfocado y se comprueba foco antes de activar. Se mantienen las aserciones de foco y estado, sin click forzado, retries ni espera fija. Pendiente repetir CI; la simulación de teclado no sustituye prueba física.

## Segundo fallo y separación de cobertura

CI #53006873880: CORE/build y Lighthouse correctos; Cypress repite exactamente las dos aserciones fallidas después de sustituir cy.press por type Enter. No se ha demostrado que Electron entregue la activación nativa ni se ha demostrado un defecto de la aplicación. Separamos las comprobaciones: Cypress usa clic normal sobre botón previamente enfocado, verifica identidad del DOM, foco, aria-expanded, aria-controls, ocultación real y retorno al filtro. No se presenta como prueba de activación por teclado. La verificación nativa de Enter/Espacio y navegación Tab/Shift+Tab se mantiene explícitamente pendiente en la revisión manual, sin deshabilitar casos ni cambiar comportamiento de aplicación para satisfacer el runner. No hay esperas artificiales, force ni retries.

## Segundo lote — estados y navegación de herramientas

CI [53007926770](https://github.com/AndersonACP25/EnglishLearningPersonal/actions/runs/53007926770): aprobado en commit `b5879a05a2c573f6593449900e10b47b4bc5c82e`. SearchFilters devuelve foco al campo tras limpiar o restablecer filtros. Flashcards y Exercises exponen conteo disponible mediante role=status. ActivePractice limita el anuncio de resultado al texto de feedback y deja enlaces/botones fuera de la región viva; conserva foco programático. Exams devuelve foco al título al salir de una sesión, sin enfocar al cargar inicialmente. Dos casos Cypress verifican retorno de foco y regiones de disponibilidad; pendiente CI. La validación nativa de teclado y lector de pantalla sigue pendiente.

## Tercer lote — contraste semántico

CI #53008809196 aprobado. El naranja decorativo #d65d05 tiene contraste 3.87:1 en blanco y 3.57:1 sobre learning-surface claro, insuficiente para texto normal. Se conserva el acento decorativo y se incorpora --elp-accent-text #a64800 (5.92:1 y 5.46:1), con naranja claro existente en tema oscuro. Tokens semánticos success/danger independientes del tema para mensajes de Offline, Exams, Translator y Highlights. Se añaden dos pruebas CORE de contraste matemático de tokens y parejas explícitas de resaltado/progreso. Las superficies oscuras de Infima se usan como referencias (#1b1b1d/#242526), no como comprobación del CSS computado. No se afirma conformidad de todos los estados, bordes, opacidades ni contenido. Pendiente CI y auditoría real de contraste.

## Cuarto lote — axe-core

CI #53009835856 aprobado. Se incorpora axe-core 4.11.1 como dependencia de desarrollo exclusiva de e2e, sin dependencias transitivas de ejecución; versión e integridad cotejadas con manifiesto oficial y lockfiles públicos, entrada de lock añadida de forma acotada sin resolver npm localmente. CI npm ci comprobará instalación. Seis auditorías de documento completo ES/EN, móvil/escritorio, claro/oscuro; lecciones con notas y exportación abiertas, búsqueda activa, configuración de práctica. Informes de violaciones, nodos, impacto e incomplete, y reglas aprobadas. Diagnóstico inicialmente informativo respecto a hallazgos, no silencioso: cada ejecución debe producir resultados y evidencia; se establecerá política de regresión tras revisar línea base. No se cambian componentes productivos ni se declara conformidad WCAG.

## Quinto lote — hallazgos de axe y corrección

CI #53010865975 aprobado; informes ZIP de axe-core 4.11.1 revisados: 6 escenarios, 4 sin violaciones confirmadas. Reader ES claro: link-in-text-block, 6 nodos (2.79:1 frente al texto circundante). Reader EN oscuro: link-in-text-block, 7 nodos (1.53:1 frente al texto circundante), scrollable-region-focusable, 9 tablas. Total 22 nodos en 3 incidencias por escenario/regla, dos reglas distintas, todos serious; cero critical. Las comprobaciones incomplete siguen abiertas: color-contrast en los seis escenarios (165 apariciones de nodos en total) y link-in-text-block en búsqueda (15), no son violaciones confirmadas. Causas incluyen gradientes, solapamientos, contenido no textual y celdas parcialmente ocultas.

Se subrayan enlaces de lectura dentro de párrafos/listas/celdas/citas, excluyendo botones. StudyTable añade tabIndex=0 solo si hay overflow medido, conserva tabIndex explícito y semántica table, usa ResizeObserver y resize con limpieza; no añade roles artificiales. Se verifican estilos y tablas en los dos escenarios de lectura; las seis auditorías bloquean regresiones de las dos reglas corregidas, tras guardar evidencia. Otras reglas permanecen en modo diagnóstico. Pendiente CI, verificación manual de Tab/flechas, contrastes incomplete y lector de pantalla.

## Sexto lote — objetivos táctiles, reflow y regresión

CI [53012022427](https://github.com/AndersonACP25/EnglishLearningPersonal/actions/runs/53012022427): 72/72 CORE, 79/79 Cypress, 8/8 Lighthouse; los seis escenarios axe registran cero violaciones confirmadas (antes 22 apariciones de nodos). Persisten siete resultados incomplete por escenario/regla (no siete nodos): uno en cada escenario salvo buscador oscuro, que tiene dos. No se han validado manualmente los contrastes no concluyentes.

Se elevan favoritos y enlaces de resultado a 44px; etiquetas interactivas, revelar celdas, limpiar sidebar y resúmenes de exportación tienen mínimo 24px, con 44px en los contextos táctiles o estrechos especificados. Se reserva margen de desplazamiento para foco bajo navbar y se añade tratamiento forced-colors. No se altera navegación, escala global, impresión ni se oculta overflow. Dos pruebas Cypress del buscador ES/EN a 320px verifican dimensiones de controles, contenido y reflow. El viewport estrecho es aproximación de reflow, no prueba de zoom real 200%/400%, teclado ni lectores de pantalla. A partir de la línea base cero, todas las violaciones confirmadas de las reglas WCAG seleccionadas en los seis escenarios axe bloquean CI; incomplete sigue registrado para inspección manual. Pendiente nueva ejecución.

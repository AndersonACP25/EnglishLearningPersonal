# Release readiness — Segunda ampliación

Fecha: 19 de diciembre de 2026. PR #18, docs/ampliacion-matematicas → main.

## Evidencia técnica

SHA funcional revisado: `2db6293e8d8e8890499f1c1d9c2e65ad4cb05e48`.

- [CI #115](https://github.com/AndersonACP25/EnglishLearningPersonal/actions/runs/50521444553): npm ci, npm test (16 aprobadas, 0 fallidas), typecheck y build exitosos. npm audit informó 0 vulnerabilidades en esa ejecución; no garantiza ausencia futura de riesgos.
- [Vercel](https://vercel.com/anderson-acp/english-learning-personal/9jmswuqo5sASuZiWuQHzYA9tFTVm): success para el SHA revisado.
- PR abierto, sin conflictos en el momento de la revisión.
- Índices: fundamentos 19, presente 12, pronunciación 2, tiempos 16, gramática 8, vocabulario 9, profesional 3. IDs 01–69 únicos y completos. La compilación valida enlaces internos reconocidos por Docusaurus; no sustituye pruebas de rutas dinámicas.

## Criterios de aceptación

| Criterio | Estado |
| --- | --- |
| Inventario de 69 lecciones y guía de ampliaciones | Aprobado por revisión estática |
| Pruebas CORE, TypeScript y build | Aprobado en SHA funcional |
| Vercel | Aprobado en SHA funcional |
| Preservación de IDs de flashcards | Aprobado por pruebas CORE |
| Revisión pedagógica | Parcial; cotejo integral pendiente |
| Responsive, contraste, teclado y foco | Pendiente de smoke manual |
| Audio, traducción y favoritos en navegador | Pendiente de smoke manual |
| PWA offline y actualización | Pendiente de smoke manual |
| CI y preview del commit documental posterior | Verificar antes de fusionar |

## Smoke manual de aceptación

Abrir el [preview del PR](https://english-learning-personal-git-docs-ampliaci-75ab0c-anderson-acp.vercel.app). Usar datos ficticios; no introducir información privada en el traductor.

| ID | Escenario | Resultado esperado |
| --- | --- | --- |
| SM-01 | Portada y siete bloques | 69 lecciones; contadores correctos; acceso a las herramientas |
| SM-02 | Abrir 66–69 y navegar entre lecciones | Contenido, tablas, enlaces y respuestas desplegables visibles |
| SM-03 | Buscar pronunciacion y QA Automation | Coincidencias pertinentes y navegación a la lección |
| SM-04 | Comparar cut y write, She, afirmativa e interrogativa | cutting, writes, Does she write reports?; doce formas; copiar funciona |
| SM-05 | Flashcards: solo repaso, valorar todas, repetir | Repite las tarjetas originales de la sesión |
| SM-06 | Ejercicios: responder, avanzar y repasar errores | Puntuación correcta y navegación coherente |
| SM-07 | Guardar favorito, recargar y quitar | Persistencia local y eliminación correctas |
| SM-08 | Traductor ES/EN y audio | Traducción o mensaje de error claro; audio cuando el navegador lo permite |
| SM-09 | 375, 425, 768 y 1440 px, claro y oscuro | Sin desbordamiento global, controles utilizables, contraste legible |
| SM-10 | Teclado: Tab, Enter y foco tras avanzar | Foco visible y secuencia coherente |
| SM-11 | PWA: visitar página online y recargar offline tras activar worker | Página almacenada disponible o fallback claro; no se promete offline total |

Registrar navegador, resolución, resultado y evidencia de cada caso. No se ejecutaron estos casos desde esta revisión.

## Decisión

GO condicionado: no se identificaron bloqueantes técnicos en el CI del SHA funcional. Antes de fusionar, comprobar el CI y Vercel del último SHA, ejecutar el smoke manual y corregir cualquier fallo crítico. El cotejo lingüístico exhaustivo, IPA y respuestas abiertas siguen pendientes como trabajo editorial; no se certifica un nivel de idioma. No se amplían mazos ni banco de ejercicios en este PR. La fusión corresponde al propietario.


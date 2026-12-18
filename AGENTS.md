# Instrucciones para agentes — EnglishLearningPersonal

## Objetivo
Mantener una biblioteca personal de inglés con Docusaurus, accesible desde PC y móvil. Priorizar aprendizaje, fidelidad al material original y mantenibilidad.

## Arquitectura
- Un archivo Markdown por tema; MDX solo cuando sea necesaria interactividad.
- Mantener contenido en docs/, estilos globales en src/css/custom.css y componentes reutilizables en src/components/.
- Evitar estilos inline, dependencias innecesarias, backend y servicios no justificados.
- Mantener diseño responsive, modo claro/oscuro, navegación y accesibilidad.
- No modificar archivos ajenos al alcance del cambio ni secretos.

## Contenido educativo
- Usar español para explicaciones e inglés para ejemplos, con traducción cuando corresponda.
- Preservar temas, subtemas, ejemplos, tablas, notas, ejercicios y pronunciaciones al migrar.
- Conservar orden pedagógico y numeración original 01–49; fonética formal después del bloque básico.
- Distinguir material nuevo de contenido original; no inventar atribuciones.
- Usar encabezados jerárquicos, tablas Markdown y admonitions de Docusaurus.
- Usar templates/lesson.md como punto de partida; omitir apartados no aplicables.
- No publicar datos personales ni documentos privados o de terceros sin autorización; sustituir datos identificables por ejemplos ficticios y registrar esa decisión.
- No presentar la pronunciación aproximada como IPA ni asignar niveles MCER sin fundamento.

## Flujo de trabajo
1. Revisar archivos existentes, índice fuente y alcance antes de editar.
2. Aplicar cambios pequeños y coherentes en una rama de trabajo.
3. Revisar diferencias, enlaces, tablas y navegación móvil.
4. Ejecutar npm run typecheck y npm run build; ejecutar pruebas CORE existentes cuando correspondan.
5. Informar resultados reales y validaciones pendientes. No afirmar que se ejecutaron pruebas que no se pudieron ejecutar.
6. Abrir PR hacia main salvo indicación distinta. No fusionar sin autorización.

## Calidad proporcional al proyecto
- CI ligero: npm ci, npm run typecheck y npm run build.
- No agregar suites E2E, cobertura mínima, commitlint, hooks obligatorios ni validaciones rígidas de contenido sin una necesidad concreta y aprobación del usuario.
- Para cambios de apuntes, priorizar revisión del contenido y compilación; reservar pruebas automatizadas específicas para funcionalidades CORE interactivas cuando se justifiquen.
- Los 49 temas originales son una referencia de migración, no un límite de crecimiento.

## Conventional Commits (obligatorio)
Formato: tipo(alcance opcional): descripción breve en español. Para cambios incompatibles utilizar ! o un pie BREAKING CHANGE.
Tipos: feat, fix, docs, style, refactor, perf, test, build, ci, chore, revert.
- Usar docs para agregar o modificar lecciones, feat para funcionalidad, fix para errores.
- Usar style solo para formato sin cambios funcionales; cambios visuales funcionales pueden ser feat o fix.
- Evitar mensajes genéricos; separar cambios independientes.
- Mantener prefijos y scopes en minúsculas. No reescribir commits históricos.
Ejemplos:
- docs(grammar): agregar lección sobre presente simple
- fix(typescript): eliminar configuración obsoleta
- chore(ai): actualizar instrucciones de agentes

## Skills locales
Consultar .agents/skills/lesson-authoring/SKILL.md, .agents/skills/manual-migration/SKILL.md y .agents/skills/project-quality/SKILL.md según el trabajo. Son instrucciones versionadas; no implican instalación de plugins externos.

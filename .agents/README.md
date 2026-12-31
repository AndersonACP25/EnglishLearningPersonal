# Entorno de trabajo asistido por IA

Esta carpeta contiene instrucciones locales reutilizables para agentes que colaboran en ELP. No es un runtime de IA ni ejecuta tareas automáticamente.

## Selección de instrucciones

| Skill | Cuándo utilizarla |
| --- | --- |
| lesson-authoring | Crear, corregir o ampliar apuntes. |
| manual-migration | Comparar y migrar contenido del manual original. |
| interactive-learning | Crear o modificar buscador, flashcards, audio, ejercicios, favoritos, traductor o modo de estudio. |
| project-quality | Revisar cambios, validaciones y preparación del PR. |
| release-security | Dependencias, auditoría, CI/CD, PWA y despliegues Vercel. |

Leer AGENTS.md primero. Aplicar únicamente las skills relacionadas con la tarea; project-quality acompaña los cambios de código y publicación. El flujo común se define en [WORKFLOW.md](WORKFLOW.md).

## Contexto para agentes

- README.md: entrada al proyecto, herramientas, instalación y evidencia de referencia.
- ARCHITECTURE.md: contratos de módulos, datos y PWA; CONTRIBUTING.md: flujo de colaboración.
- ROADMAP.md: estado vigente, pendientes R-01–R-09 y criterios de promoción.
- migration/INVENTORY.md y migration/AUDIT.md: trazabilidad de contenido y revisión histórica.
- templates/lesson.md: formato de lecciones.
- package.json y docusaurus.config.ts: configuración efectiva del proyecto.
- .github/workflows/ci.yml: validaciones reales de integración.

Evitar duplicar estas reglas en configuraciones específicas de cada IDE o proveedor. Los archivos locales con credenciales se mantienen fuera del repositorio.

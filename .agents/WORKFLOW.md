# Orquestación de trabajo — ELP

Flujo ligero para una persona o un agente; los roles son responsabilidades, no procesos autónomos.

| Etapa | Responsabilidad | Resultado |
| --- | --- | --- |
| 1. Analizar | Planificar y seleccionar skills | Alcance, criterios de aceptación, rama y archivos afectados. |
| 2. Implementar | Autor de contenido o desarrollador | Cambios completos, modulares, sin duplicación. |
| 3. Revisar | QA / revisión técnica | Diff, rutas reales, riesgos, compatibilidad, comprobaciones CORE. |
| 4. Validar | CI y revisión manual | Resultados de comandos y pruebas disponibles; pendientes explícitos. |
| 5. Publicar | Responsable del PR | Un lote coherente, commit(s) en español y actualización de rama agrupada. |
| 6. Aprobar | Propietario | CI del último SHA, smoke pertinente y decisión de merge; Vercel se verifica tras promover a main. |

## Enrutamiento

- Contenido: lesson-authoring → project-quality.
- Migración: manual-migration → lesson-authoring → project-quality.
- Funcionalidad: interactive-learning → project-quality.
- Seguridad, hosting o CI: release-security → project-quality.
- Cambios mixtos: combinar solo las instrucciones necesarias y revisar puntos de integración.

## Publicación sin previews parciales

Preparar los archivos antes del push. Con Git local, ejecutar validaciones y publicar todos los commits relacionados juntos. Con API remota, crear un árbol y un commit atómico cuando sea posible; no actualizar la rama por cada archivo.

GitHub Actions valida los PR y pushes a qa-env y main. Vercel despliega automáticamente solo main según vercel.json; el PR de promoción debe aprobarse con CI correcto antes de fusionar. El despliegue de main y su CI de push pueden ejecutarse en paralelo. Si no hay terminal, realizar revisión estática, publicar una versión coherente y verificar CI posterior. Si falla, corregir en el mismo PR sin ocultar el fallo.

## Registro de entrega

En el PR incluir: alcance, decisiones, archivos o módulos afectados, validaciones realizadas con resultado, limitaciones, estado del último SHA y smoke sugerido. Evitar afirmar éxito por una ejecución de otro commit. El propietario decide la fusión.

## Ramas

Crear ramas de trabajo desde qa-env y abrir PR hacia qa-env. Promover lotes estables por PR qa-env → main únicamente con autorización del propietario. La migración inicial de infraestructura se revisa contra main y se incorpora a qa-env antes de empezar nuevos lotes. El build de validate se comparte como artefacto de la misma ejecución con Cypress; conservar pruebas CORE, TypeScript, enlaces y offline.

## Preflight editorial ES/EN

Simular todas las lecciones del lote con `npm run check:i18n -- --plan <ruta.md> [otra-ruta.md]`. Resolver tanto enlaces entrantes como salientes, incluyendo índices. Verificar permalinks en el build o referencias públicas previamente comprobadas. En entorno remoto sin checkout, enumerar todos los Markdown/MDX del árbol Git recursivo y revisar el árbol EN efectivo por tandas antes de publicar; agrupar todos los cambios en un único árbol/commit. Ejecutar el guard sin plan y build cuando exista terminal; CI conserva su validación estricta. No avanzar con nuevas lecciones si el último CI del lote sigue fallando.

## Cierre de estabilización

Consultar ROADMAP.md antes de planificar. Diferenciar documentos históricos de estado actual. Registrar SHA, resultados del último CI y límites de automatización. No tratar el job Lighthouse verde como umbral de rendimiento ni axe sin violaciones como certificación. Para promoción, comprobar condiciones de fase 6, aceptación manual, riesgo residual de dependencias y autorización del propietario.

# Orquestación de trabajo — ELP

Flujo ligero para una persona o un agente; los roles son responsabilidades, no procesos autónomos.

| Etapa | Responsabilidad | Resultado |
| --- | --- | --- |
| 1. Analizar | Planificar y seleccionar skills | Alcance, criterios de aceptación, rama y archivos afectados. |
| 2. Implementar | Autor de contenido o desarrollador | Cambios completos, modulares, sin duplicación. |
| 3. Revisar | QA / revisión técnica | Diff, rutas reales, riesgos, compatibilidad, comprobaciones CORE. |
| 4. Validar | CI y revisión manual | Resultados de comandos y pruebas disponibles; pendientes explícitos. |
| 5. Publicar | Responsable del PR | Un lote coherente, commit(s) en español y actualización de rama agrupada. |
| 6. Aprobar | Propietario | CI y preview del último SHA, smoke pertinente y decisión de merge. |

## Enrutamiento

- Contenido: lesson-authoring → project-quality.
- Migración: manual-migration → lesson-authoring → project-quality.
- Funcionalidad: interactive-learning → project-quality.
- Seguridad, hosting o CI: release-security → project-quality.
- Cambios mixtos: combinar solo las instrucciones necesarias y revisar puntos de integración.

## Publicación sin previews parciales

Preparar los archivos antes del push. Con Git local, ejecutar validaciones y publicar todos los commits relacionados juntos. Con API remota, crear un árbol y un commit atómico cuando sea posible; no actualizar la rama por cada archivo.

GitHub Actions y Vercel pueden ejecutarse en paralelo: este flujo no impone que Vercel espere al CI. Si no hay terminal, realizar revisión estática, publicar una versión coherente y verificar CI posterior. Si falla, corregir en el mismo PR sin ocultar el fallo.

## Registro de entrega

En el PR incluir: alcance, decisiones, archivos o módulos afectados, validaciones realizadas con resultado, limitaciones, estado del último SHA y smoke sugerido. Evitar afirmar éxito por una ejecución de otro commit. El propietario decide la fusión.

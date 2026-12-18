---
name: project-quality
description: Revisar cambios, calidad del proyecto y preparación de PR.
---

# project-quality

1. Revisar AGENTS.md y el alcance de la tarea.
2. Inspeccionar git diff y comprobar que no hay secretos, datos personales, archivos generados ni cambios ajenos.
3. Ejecutar npm run typecheck y npm run build; ejecutar pruebas CORE disponibles según alcance.
4. Comprobar navegación, tablas móviles y modo oscuro si cambia la interfaz.
5. Usar Conventional Commits con descripción en español.
6. Crear PR hacia main con resumen, pruebas realizadas y pendientes; no fusionar sin autorización.

---
name: lesson-authoring
description: Crear o actualizar lecciones de inglés con formato consistente y compatible con las herramientas de estudio.
---

# lesson-authoring

1. Revisar AGENTS.md, templates/lesson.md y la categoría correspondiente.
2. Conservar numeración pedagógica, rutas públicas, slugs y anclas existentes. Durante ES/EN, preferir `Link` de Docusaurus con permalink verificado para referencias internas nuevas o modificadas; evitar enlaces relativos que crucen traducción/fallback. Antes de traducir, ejecutar `npm run check:i18n -- --plan <ruta-relativa-a-docs>` para anticipar enlaces entrantes y salientes; después ejecutar `npm run check:i18n` y build. Si se trabaja por API sin terminal, revisar el árbol Git recursivo completo del SHA base por tandas, no una selección manual.
3. Para ampliación, incorporar objetivos, definición bilingüe (inglés sencillo y español), teoría progresiva, ejemplos traducidos, casos cotidianos/profesionales, errores frecuentes, práctica con soluciones y resumen según el tema. Distinguir contenido nuevo del original y conservar lo existente. Reutilizar etiquetas y tarjetas de definición de templates/lesson.md.
4. Usar encabezados, tablas simples y admonitions; encabezados como Inglés, Español, Pronunciación, Ejemplo y Respuesta facilitan el modo de estudio. No asumir que este oculta texto libre.
5. Distinguir aproximaciones para hispanohablantes de IPA; no inventar transcripciones ni niveles MCER.
6. Si se modifican las tablas de las lecciones 31 o 46, preservar identificadores y comprobar el extractor de flashcards, audio y favoritos. No duplicar datos.
7. Revisar lectura móvil, modo oscuro, búsqueda y enlaces. Actualizar inventario si cambia la trazabilidad.
8. Aplicar project-quality antes de publicar; agrupar cambios y declarar comprobaciones no ejecutadas.

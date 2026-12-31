---
name: interactive-learning
description: Mantener herramientas de aprendizaje modulares, accesibles y compatibles con Docusaurus y PWA.
---

# interactive-learning

1. Leer AGENTS.md y revisar componente, plugin, rutas y fuentes de datos relacionados.
2. Separar presentación, lógica, datos y persistencia. Reutilizar useSpeech y componentes existentes; evitar dependencias nuevas.
3. Buscador: comprobar formato del índice, normalización, consultas vacías y con coincidencias, rutas de resultados y favoritos.
4. Flashcards: generar mazos desde tablas originales, conservar IDs, probar filtros, traducción inversa, revelado, repaso y progreso.
5. Ejercicios: comprobar combinación tema/tipo, número disponible, evaluación, alternativas predefinidas, resumen y repaso de errores. No afirmar evaluación semántica.
6. Favoritos y estudio: validar persistencia, duplicados, eliminación, estados de almacenamiento no disponible y revelado de tablas compatibles.
7. Audio y traductor: proteger SSR, gestionar permisos o APIs ausentes, cancelación y errores de red, límites, voces y fonética no disponible. No inventar IPA.
8. Probar estados inicial, vacío, carga, éxito y error; PC, móvil, teclado y modo oscuro. Mantener datos privados fuera de servicios externos.
9. Actualizar README y aplicar project-quality. No confundir el navegador simulado con prueba de voz o PWA real.

10. Offline: regenerar inventario desde build bilingüe, verificar selección y hashes, conservar paquete previo ante error/cancelación y datos locales al eliminar. Usar servidor aislado en Cypress para verificar fallos reales de red del origen; no sustituir modo avión y reinicio de PWA en dispositivo. No afirmar disponibilidad de audio o traducción sin comprobar requisitos externos.

11. Para persistencia y exportación, comprobar aislamiento de lecciones, conflicto de notas, recuperación de datos dañados y contenido de Blob; respaldos JSON no equivalen a copia total. Validar paginación y filtros ES/EN sobre build real. Documentar cambios de contrato en ARCHITECTURE.md y uso en guía de herramientas.

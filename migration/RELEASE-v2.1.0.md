# EnglishLearningPersonal v2.1.0 — Offline Learning

## Nuevas funcionalidades
- Gestor de contenido offline en español e inglés.
- Descarga completa o por bloques, selección de idiomas y herramientas.
- Estimación de tamaño, progreso real, cancelación y eliminación.
- Detección de versiones nuevas y actualización manual con selección guardada.
- Indicador de conexión y pantallas alternativas bilingües.
- Consulta de almacenamiento y solicitud de persistencia.

## Calidad técnica
- Inventario generado durante el build y validación SHA-256.
- Activación del paquete tras completar recursos; conservación del anterior ante fallo antes del commit.
- Sin backend ni nuevas dependencias.
- 30 CORE y 36 Cypress aprobadas en CI #151 (SHA anterior al cierre documental).
- Descarga y navegación con origen HTTP inaccesible verificadas mediante Cypress.

## Consideraciones
- Instalar la PWA no descarga automáticamente todo el contenido.
- Traductor requiere Internet; audio depende de voces locales.
- Almacenamiento sujeto a políticas del navegador.
- Los títulos individuales y explicaciones de las lecciones aún conservan su idioma original.
- Pendientes smoke físico, cancelación/rollback y actualización entre despliegues.
- Confirmar CI final y despliegue antes de publicar; Vercel alcanzó el límite de compilaciones en la revisión #151.

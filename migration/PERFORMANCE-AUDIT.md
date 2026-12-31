# Fase 2 — Rendimiento y experiencia móvil

Base: `5e1713c16dc5bae2de59d64bfbbe3c6d558ed86a` (qa-env después del PR #46).
Fecha: 2026-12-31.

## Línea base inicial

Inventario Git: icon-512.png 787072 bytes, icon-maskable-512.png 787072, icon-192.png 110857, apple-touch-icon.png 97453. Total 1782454 bytes. No equivale al peso de carga inicial. Conservar dimensiones, transparencia y área segura maskable al comprimir.

El buscador recalcula opciones, filtros y resultados en cada render, incluso al ampliar el límite. El service worker usa descarga secuencial, hash SHA-256 y activación atómica; conservar estas garantías. No modificar aún la selección de chunks por idioma.

## Medición reproducible

`npm run build` seguido de `npm run perf:report`. El informe mide archivos físicos, gzip estimado por archivo de texto, 20 recursos mayores y paquetes offline completos ES/EN/ambos usando la política real. CI conserva el JSON 14 días. No sumar gzip como transferencia inicial ni bytes offline como cuota real: alias y caché pueden añadir coste. Comparar contra la misma configuración de build. No representa Lighthouse ni Core Web Vitals.

## Próximos lotes

1. Medición inicial en CI, Lighthouse móvil/escritorio en build servido y rutas representativas.
2. Optimización de iconos y recursos, conservando formatos PWA.
3. Memoización de cálculos costosos con dependencias explícitas y regresión de búsqueda.
4. Caché y PWA: revisar volumen y actualización sin perder contenido descargado.
5. Pruebas responsive 320/375/425/768/1440 px; ES/EN, tema claro/oscuro, sidebar, resaltados, notas, exportaciones.
6. Comparación final con línea base y pruebas CORE/Cypress.

Sin terminal npm ni navegador de rendimiento conectado en esta sesión. Las métricas de build y experiencia real quedan pendientes; no declarar mejoras de velocidad sin medición.

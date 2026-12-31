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

## Línea base medida en CI

[CI #52988306216](https://github.com/AndersonACP25/EnglishLearningPersonal/actions/runs/52988306216), commit `53d35e77b7f430803405b00f1b3fd9d6113e6c5a`: 725 archivos, 38422566 bytes. JS 20427632 bytes (4872722 gzip estimado), HTML 13949741, CSS 266726, PNG 3564908. Paquetes completos: ES 19161763 bytes / 346 recursos, EN 31144437 / 539, ambos 38175941 / 692. Los dos mayores chunks JS pesan 4286330 (ES) y 4310714 (EN) bytes; identificar su contenido antes de modificar división de chunks. Los PNG se duplican físicamente por locale. No equivale a transferencia de una sola página.

## Segundo lote

SearchPage memoiza opciones de categorías/etiquetas por documentos y locale, corpus filtrado por documentos y filtros, resultados por corpus y consulta. Mostrar más resultados no vuelve a ejecutar la clasificación mientras las dependencias permanezcan estables. No se cambian ranking, consulta, filtros, selección ni persistencia. Pendiente medir tiempos de interacción en navegador y comprobar CI.

Se añade al informe una estimación de recursos JS/CSS referenciados directamente por HTML de rutas representativas (no incluye imports dinámicos, precargas indirectas ni red real). Permite distinguir chunks de entrada del inventario completo. Los iconos PNG no se modifican en este lote: falta un flujo de compresión binaria verificable que conserve píxeles, dimensiones y área maskable. No reducir paquetes offline por heurística.

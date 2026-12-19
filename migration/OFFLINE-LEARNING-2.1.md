# Offline Learning 2.1

| Fase | Estado |
| --- | --- |
| 1. Inventario y motor de paquetes | CI #147 aprobado |
| 2. Gestor de descargas | CI #148 aprobado |
| 3. Experiencia offline | CI #149 aprobado |
| 4. Actualización, cancelación y almacenamiento | CI #150 aprobado |
| 5. QA CORE, Cypress y móvil | CI #151 aprobado; smoke móvil y rollback pendientes |
| 6. Documentación y release | Documentación preparada; CI final, aprobación y publicación pendientes |

Decisión: inventario posterior a build completo ES/EN; hashes SHA-256 del contenido; descarga explícita y activación por puntero tras éxito. Se conserva caché runtime v3 y datos locales. Los grupos se derivan de rutas emitidas; assets JS de todo idioma seleccionado para soportar chunks dinámicos. No se promete ahorro proporcional por bloque. La generación falla si faltan rutas CORE de algún idioma. La interfaz se incorpora en fase 2. Pendientes: validar build real, respuesta de hosting sin transformación de bytes, consistencia ante actualización/evicción, uso de espacio real y pruebas offline en navegador/móvil.

### CI #146

27 CORE aprobadas. La compilación Docusaurus terminó, pero el inventario detectó que no existía el grupo `professional`: la ruta real es `professional-english`. Se alinea generador y política con la taxonomía existente, se agrega regresión específica y se conserva el control de grupos obligatorios. Nuevo CI pendiente.

### Fase 2

CI #147: 28 CORE y Cypress aprobados; inventario 666 recursos, 37.337.646 bytes (antes de agregar la interfaz). Ruta /offline y /en/offline, accesos en navbar y footer, selección, estimación, progreso, eliminación y reemplazo confirmado. Prueba E2E de interfaz/estimación real sin descargar todo en cada regresión; descarga y modo avión se validarán en fase 5. No se agregan dependencias.

### Fase 3

CI #148 aprobado en ambos jobs. Indicador localizado, hook de conectividad compartido, fallback ES/EN, aviso y bloqueo de traducción sin conexión, audio condicionado a voces locales. No se promete disponibilidad de rutas no descargadas. Prueba Cypress de eventos de conectividad (simulados, no prueba de red real). Traducción de títulos individuales y contenido de lecciones queda pendiente por decisión del propietario; no pertenece a Offline Learning.

### Fase 4

CI #149 aprobado. ID de descarga, cancelación por AbortController antes del commit, staging abandonado, comparación de versión por hash y actualización manual con selección guardada, fecha de descarga, cuota estimada y solicitud explícita de persistencia. No se garantiza que el navegador conserve datos indefinidamente. Las pruebas reales del ciclo de descarga, cancelación y modo avión siguen pendientes.

### Fase 5

CI #150 aprobado. Nuevo escenario de integración con servidor HTTP de pruebas aislado que sirve el build real; tras descarga por UI, corta respuestas del origen y comprueba fallo de manifest no cacheado, navegación de documento a lección y flashcards, persistencia y eliminación. No modifica red del equipo ni simula solo navigator.onLine. Se mantienen pruebas de conectividad UI. Validación de cancelación/rollback y actualización real pendiente; ver checklist móvil. No afirmar éxito hasta CI.

### Fase 6 — cierre técnico

Evidencia independiente del SHA 8d7e0bed900f2decc10954938f98737336b9d4b1: CI #151 (run 50546653885), ambos jobs success; 30 CORE, 36 Cypress, 7 specs, inventario da0b6e7171e06de1e741d5c7 de 666 recursos / 37.463.151 bytes. El spec offline-pack pasó con interrupción del servidor aislado. Vercel reporta build-rate-limit; no se verificó preview. El nuevo commit de documentación requiere su propio CI. No se crea tag ni release antes de aprobación del propietario. Pendientes: modo avión y reinicio PWA en móvil, cancelación/rollback, actualización entre despliegues, descarga bilingüe offline, almacenamiento y audio local. No confundir implementación con validación.

### Pulido previo a release

CI #152 aprobado en el cierre documental. Se ocultan los prefijos en los siete índices de lecciones (sin modificar enlaces ni orden), se modernizan las etiquetas nativas del pie de documento y se normalizan contadores variables mediante claves `.one`/`.other` ES/EN, conservando los contadores ya correctos de búsqueda, favoritos y sidebar. Regla permanente en AGENTS.md; regresión Cypress de resaltados y navegación. Nuevo CI pendiente.

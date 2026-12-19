# Offline Learning 2.1

| Fase | Estado |
| --- | --- |
| 1. Inventario y motor de paquetes | Implementado, CI pendiente |
| 2. Gestor de descargas | Pendiente |
| 3. Experiencia offline | Pendiente |
| 4. Actualización, cancelación y almacenamiento | Pendiente |
| 5. QA CORE, Cypress y móvil | Pendiente |
| 6. Documentación y release | Pendiente |

Decisión: inventario posterior a build completo ES/EN; hashes SHA-256 del contenido; descarga explícita y activación por puntero tras éxito. Se conserva caché runtime v3 y datos locales. Los grupos se derivan de rutas emitidas; assets JS de todo idioma seleccionado para soportar chunks dinámicos. No se promete ahorro proporcional por bloque. La generación falla si faltan rutas CORE de algún idioma. No hay interfaz todavía. Pendientes: validar build real, respuesta de hosting sin transformación de bytes, consistencia ante actualización/evicción, uso de espacio real y pruebas offline en navegador/móvil.

### CI #146

27 CORE aprobadas. La compilación Docusaurus terminó, pero el inventario detectó que no existía el grupo `professional`: la ruta real es `professional-english`. Se alinea generador y política con la taxonomía existente, se agrega regresión específica y se conserva el control de grupos obligatorios. Nuevo CI pendiente.

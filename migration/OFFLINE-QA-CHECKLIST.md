# Validación manual de Offline Learning 2.1

Entorno: origen HTTPS de QA que sirva el build del SHA candidato, o localhost seguro en el propio dispositivo; producción solo para smoke posterior a promoción. No usar IP LAN HTTP como sustituto de HTTPS para service worker; anotar dispositivo, navegador, versión, fecha y evidencia. No usar npm start.

- [ ] Instalar PWA, abrir gestor y descargar paquete completo ES con Wi-Fi.
- [ ] Confirmar versión, tamaño estimado, finalización y paquete guardado.
- [ ] Activar modo avión, cerrar PWA completamente y reabrir.
- [ ] Abrir una lección no visitada antes de descargar y navegar entre bloques.
- [ ] Buscar un tema, usar flashcards, conjugaciones y ejercicios.
- [ ] Guardar favorito y resaltado; recargar y verificar persistencia.
- [ ] Confirmar que traductor indica falta de conexión; probar audio con voz local si existe.
- [ ] Reconectar, iniciar reemplazo y cancelar después de observar progreso; comprobar que paquete previo sigue disponible.
- [ ] Interrumpir la red durante reemplazo; verificar que el paquete anterior permanece.
- [ ] Tras una nueva compilación desplegada, comprobar aviso de actualización y actualizar con selección guardada.
- [ ] Descargar ambos idiomas y cambiar idioma sin red; abrir lecciones en los dos.
- [ ] Eliminar paquete y verificar que los datos de estudio permanecen.
- [ ] Probar en móvil modo claro/oscuro; verificar que el gestor no desborda.
- [ ] Solicitar persistencia si el navegador ofrece la API; registrar resultado sin asumir permiso.

Pendiente de ejecución en dispositivo real. La suite automatizada no sustituye estas comprobaciones.

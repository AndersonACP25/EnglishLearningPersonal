# Guía de uso de herramientas de estudio

Detalle de uso conservado del README; consultar [README vigente](../README.md) para métricas y estado de entrega.

## Mi progreso

En Herramientas → Mi progreso (`/progreso`) puedes consultar el avance general y por categoría. En cada lección elige Pendiente, En curso o Completada. Abrir una página no modifica el avance. Retomar abre la última lección marcada en curso. Solo las completadas cuentan para el porcentaje.

El navegador guarda un estado y una marca de tiempo por ID de lección en localStorage con el prefijo `elp-progress-v1:`. Las versiones ES y EN comparten los datos en el mismo origen y perfil. Volver a Pendiente elimina solo esa entrada. No hay sincronización automática, cuenta ni respaldo en el servidor. Borrar los datos del sitio elimina el avance.

### Tiempo e historial local

Mi progreso muestra el tiempo estimado de hoy, el acumulado y las cinco últimas lecciones distintas visitadas. Cada lección tiene una entrada `elp-activity-v1:` con su última visita, tiempo total y subtotal del último día local. No se guardan las teclas ni el contenido de las interacciones. El historial es independiente del estado manual.

El contador funciona en la lección visible con foco. Se pausa al salir o tras dos minutos sin interacción y se reanuda al volver, desplazarte, pulsar una tecla o tocar la pantalla. Se guarda cada 15 segundos y al salir. Un cierre inesperado puede perder el último intervalo. El historial depende de los datos conservados en este navegador.

### Rachas y meta semanal

La semana empieza el lunes según el calendario local. La meta inicial es de 60 minutos y se puede ajustar en Mi progreso. Cada día con al menos un minuto acumulado entre lecciones suma a la racha. Si ayer estudiaste, tienes hasta el final de hoy para continuarla. El mejor registro se conserva aunque se interrumpa la racha.

La meta se guarda en `elp-weekly-goal-v1`. Las entradas de actividad conservan los campos anteriores y añaden subtotales diarios por fecha local. De las entradas antiguas solo se puede recuperar el último subtotal fechado de cada lección. El tiempo total anterior se conserva completo.

### Exámenes por bloque

En **Herramientas → Exámenes por bloque** (/examenes), selecciona uno de los siete bloques. Cada intento presenta cinco preguntas en inglés con orden aleatorio y tres opciones. Al finalizar verás la puntuación, las explicaciones en el idioma de la interfaz y enlaces a las lecciones. Puedes reintentar con las mismas preguntas en otro orden. El mejor resultado de cada bloque se guarda en este navegador con la clave `elp-exam-best-v1:<bloque>`. La mejor marca se incluye en los respaldos JSON nuevos. No modifica el avance manual.

El historial local conserva los últimos diez intentos completos por bloque en `elp-exam-history-v1:<bloque>`, con fecha y puntuación, sin guardar respuestas. El último intento determina el próximo repaso. Si aciertas hasta tres preguntas, se sugiere el día siguiente. Con cuatro aciertos se esperan tres días y con cinco, siete días. Al abrir los exámenes, **Para repasar hoy** reúne los bloques pendientes. Puedes practicar antes de la fecha sugerida. El historial y las fechas de repaso permanecen en el dispositivo. Importar una marca anterior no inventa intentos.

### Exportar una lección, su categoría o el manual

En **Herramientas → Exportar lecciones** combina categorías completas y lecciones individuales. Buscar filtra la vista y conserva la selección. Marcar una categoría incluye todas sus lecciones aunque haya un filtro. El archivo sigue el orden del curso sin duplicados.

En modo lectura, abre **Más herramientas → Exportar lección** y selecciona la lección actual, su categoría o el manual completo. Elige TXT, Markdown o Imprimir / PDF. Para guardar un PDF selecciona esa opción en el diálogo del navegador. Las respuestas desplegables se omiten salvo que marques **Incluir respuestas**. La exportación se genera en el dispositivo y excluye las notas personales.

El manual sigue el orden de las lecciones en el idioma activo. Puedes cancelar la preparación. Si una página no está disponible, comprueba la conexión y vuelve a intentarlo. No se descarga un archivo parcial.

### Exportar apuntes

En Mi cuaderno, deja la búsqueda vacía para exportar todo o filtra por título o contenido. Texto plano (.txt) y Markdown (.md) descargan un archivo UTF-8 con títulos, fechas UTC y texto. Markdown conserva cada apunte en un bloque literal. Imprimir / PDF abre el diálogo del navegador para imprimir o guardar como PDF cuando el dispositivo lo permite. Estos documentos son para lectura. La restauración de datos utiliza el respaldo JSON.

### Mi cuaderno

Abre **Mis notas** en una lección para escribir un apunte de texto libre. Cada cambio con contenido se guarda en este navegador. Para eliminar la nota usa **Eliminar nota** y confirma. Vaciar el editor deja intacta la última versión guardada. En Herramientas → Mi cuaderno (`/cuaderno`) puedes buscar por título o texto y volver al editor. Las notas aparecen por fecha de edición, de más reciente a más antigua.

ES y EN comparten una nota por ID en `elp-notes-v1:` dentro del mismo perfil y origen. Si otra pestaña cambia el apunte, copia tu borrador antes de recargar. No hay sincronización automática ni respaldo externo. Al borrar los datos del sitio se pierden las notas. Evita incluir información sensible. Para acceder sin conexión, actualiza el paquete de herramientas y descarga las lecciones correspondientes.

### Sincronización manual y respaldos portátiles

En Mi progreso o Mi cuaderno abre **Sincronización manual y respaldos JSON**. Usa **Compartir respaldo** si tu navegador permite compartir archivos JSON o descarga el archivo y pásalo por un canal privado. En el otro dispositivo selecciona el archivo, revisa la lista y confirma. Los archivos contienen texto sin cifrar. Guárdalos en privado. La transferencia es manual y local. Incluye notas, estados, actividad por lección (con fechas para calcular rachas), meta semanal personalizada y mejores puntuaciones por bloque. No incluye favoritos, resaltados, flashcards, historial de intentos de exámenes ni ajustes del navegador.

El formato elp-study versión 1 acepta hasta 16 MB. La importación valida el archivo y los identificadores antes de escribir. Por defecto agrega solo registros nuevos. Compara las versiones de cada conflicto y elige cuál conservar. Para actualizar también el primer dispositivo, exporta desde el segundo e importa el resultado en el primero. Los borrados no se propagan. Si eliges reemplazar, sobrescribe los conflictos completos sin sumar tiempos y conserva los registros ausentes del archivo. Descarga primero una copia local. Si se interrumpe una escritura, el sitio intenta revertir los cambios y avisa si no pudo restaurarlos todos.

### Palabra del día

La portada ES/EN usa las 100 palabras de la lección 46, con una rotación por fecha local, ejemplos bilingües, audio mediante la voz del navegador, favoritos compartidos con Flashcards, práctica y acceso a los siete días anteriores. El contenido se incluye en la portada descargada. La reproducción sin conexión depende de las voces instaladas.



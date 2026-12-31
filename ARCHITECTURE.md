# Arquitectura técnica — ELP

## Diseño y límites

SSG con Docusaurus y React hidratado. El sitio funciona en hosting estático; no existe API propia, autenticación, base de datos, servicio de sincronización o motor de IA. Separar contenido, compilación, dominio, almacenamiento y presentación sin agregar capas innecesarias.

```mermaid
flowchart TD
  ES[docs: fuente ES] --> Build[Docusaurus build ES y EN]
  EN[i18n/en: traducciones] --> Build
  P[Plugins: búsqueda y flashcards] --> Build
  Build --> Assets[HTML CSS JS e índices]
  Assets --> Manifest[Inventario offline SHA-256]
  Assets --> Browser[Navegador React]
  Manifest --> SW[Service Worker]
  Browser --> Local[localStorage]
  Browser --> SW
  SW --> Cache[Cache Storage]
  Browser --> Speech[Web Speech API]
  Browser --> External[MyMemory y Dictionary API]
```

## Mapa de responsabilidades

| Ubicación | Responsabilidad |
| --- | --- |
| docs/ | Fuente canónica; Markdown/MDX, IDs, tags, slugs y tablas educativas. |
| i18n/en/ | Catálogos y documentos localizados; fallback de documentos no traducidos. |
| plugins/local-search/ | Índice compacto v4, catálogo ligero de lecciones, taxonomía. |
| plugins/flashcards/ | Extracción de tablas de lecciones 31 y 46. |
| src/components/SearchPage | Normalización, relevancia, filtros, paginación y carga de índice. |
| Flashcards / Exercises / Exams | Sesiones, evaluación, historial según funcionalidad y presentación. |
| Conjugation / Translator / Pronunciation / DailyWord | Herramientas lingüísticas; modelos y hooks separados. |
| Progress / Notebook / Favorites / Highlights / Backup | Datos de estudio, validación, recuperación y sincronización manual. |
| ExportPage / Notebook/ExportActions | Selección, colección secuencial de páginas y generación TXT/MD/impresión. |
| Offline / src/client/pwa.ts | UI, modelo, MessageChannel, conexión y registro del worker. |
| src/theme/ | Wrappers y extensiones de navegación/lectura de Docusaurus. |
| src/utils/ | Utilidades genéricas de arrays, texto, portapapeles y Blob. |
| src/css/ | Tokens, CSS global dividido por responsabilidad; módulos junto a componentes. |
| static/sw.js / offline-policy.js | Worker clásico, caché, selección, verificación y activación. |
| scripts/ | Validación i18n, manifest offline, mediciones, diagnósticos. |
| tests/ / e2e/ | CORE con node:test; Cypress en navegador sobre build. |

Los nombres de módulos abreviados en la tabla corresponden a src/components/. Preservar IDs y rutas públicas, no deducir permalink por prefijo numérico. Los plugins son código de compilación; las herramientas interactivas corren en el cliente. SSR no debe acceder a APIs del navegador durante renderizado.

## Persistencia

| Clave o ámbito | Contenido | Contrato |
| --- | --- | --- |
| elp-notes-v1:ID | Texto y fecha | Compartido ES/EN; conflicto antes de sobrescribir; vacío no borra. |
| elp-progress-v1:ID | active/done y fecha | Compartido ES/EN; pending elimina entrada. |
| elp-activity-v1:ID | Tiempo, última visita, subtotales diarios | Independiente del avance manual. |
| elp-weekly-goal-v1 | Meta semanal | Local al navegador. |
| elp-exam-best-v1:BLOQUE | Mejor puntuación | Respaldo portable. |
| elp-exam-history-v1:BLOQUE | Últimos diez intentos | Historial local, no incluido en respaldo. |
| elp-favorites-v1 | Lecciones y palabras | ID de lección canónico sin /en. |
| elp-flashcards-v1 | Valoraciones | IDs de tarjetas conservados. |
| elp-highlights-v1 | Rangos, texto y color por clave de lección | Separado por ruta/idioma; recuperación solo inequívoca. |

No es un inventario exhaustivo de preferencias de interfaz. Los esquemas y claves vigentes se consultan en el modelo correspondiente. No introducir migraciones destructivas sin estrategia de compatibilidad. Backup JSON v1 permite previsualizar registros conocidos, validar esquema, conservar conflictos por defecto y elegir reemplazo; intenta revertir escrituras si falla una importación. No equivale a copia total de localStorage.

## Offline

```mermaid
flowchart LR
  Build[Build bilingüe] --> Inventory[Manifest: URL grupo bytes hash]
  UI[Gestor offline] --> Worker[MessageChannel]
  Inventory --> Worker
  Worker --> Stage[Cache temporal]
  Stage --> Verify[Verificar todas las respuestas]
  Verify --> Activate[Puntero activo]
  Verify --> Abort[Eliminar staging ante fallo]
  Activate --> Active[Paquete descargado]
  Abort --> Previous[Conservar paquete previo]
```

El worker registra el paquete mediante el puntero de metadatos y activa únicamente tras completar las escrituras. Puede reutilizar respuestas del paquete previo cuando URL y hash coinciden. Para navegaciones intenta red y después paquete, runtime o fallback localizado. Recursos con huella pueden usar caché primero. Los recursos de origen externo y las consultas del traductor quedan fuera. La eliminación explícita del paquete no elimina datos de estudio ni necesariamente la caché runtime. La caché runtime no tiene política de tamaño exhaustiva; revisar crecimiento si se confirma impacto.

## Privacidad y APIs

MyMemory recibe texto explícitamente enviado, hasta 500 bytes UTF-8. El diccionario se consulta para palabras inglesas individuales; su fallo no invalida necesariamente una traducción. Hay abort y timeout de consulta, errores localizados y protección contra resultados obsoletos. No enviar secretos. Audio del navegador depende de voces instaladas o remotas. Exportación de lecciones excluye datos personales; respaldos JSON deben tratarse como texto privado.

## Calidad y flujo

CORE comprueba lógica y contratos; TypeScript valida tipos/noUnused; build comprueba enlaces, traducciones y manifest. Cypress usa build real, selectores estables y estados observables. Materializar Set/Map con Array.from para evitar el defecto observado en el build; el control AST detecta patrones directos, no todos los tipos posibles. Lighthouse y axe generan evidencias; la aceptación manual sigue siendo independiente.

GitHub Actions comparte el build de validate con Cypress y Lighthouse del mismo run. Vercel despliega main, no previews QA según configuración versionada. Consultar [contribución](CONTRIBUTING.md), [roadmap](ROADMAP.md) y [auditorías](migration/) para decisiones y resultados.

# EnglishLearningPersonal (ELP)

Biblioteca personal de inglés y plataforma web de práctica activa. Nació de un manual de 125 páginas y reúne lecciones, vocabulario, audio, ejercicios y herramientas de estudio en una aplicación estática instalable.

[Visitar sitio publicado](https://english-learning-personal.vercel.app/) · [Arquitectura](ARCHITECTURE.md) · [Roadmap](ROADMAP.md) · [Guía de contribución](CONTRIBUTING.md)

> Estado de referencia: fase 5 fusionada en qa-env; fase 6 en validación, 31/12/2026. Las capacidades de esa rama no implican que estén desplegadas en producción.

## Contenido y alcance

| Bloque | Lecciones originales | Total actual |
| --- | ---: | ---: |
| Fundamentos | 17 | 19 |
| Presente y comunicación | 10 | 12 |
| Pronunciación | 2 | 2 |
| Tiempos verbales | 3 | 16 |
| Gramática y estructuras | 7 | 8 |
| Vocabulario cotidiano | 7 | 10 |
| Inglés profesional | 3 | 3 |
| **Total** | **49** | **70** |

El catálogo incluye 82 documentos indexados, de los cuales 70 son lecciones numeradas. Español es la fuente canónica; inglés se sirve bajo /en/. Esta revisión incorpora los cinco documentos auxiliares restantes: 82 archivos localizados de los 82 documentos fuente, incluidas las 70 lecciones numeradas. CI 53034726241 aprobó el lote. La presencia de un archivo localizado no certifica su calidad lingüística. Consultar [inventario](migration/INVENTORY.md), [auditoría editorial](migration/AUDIT.md) y [seguimiento de traducción](migration/FULL-I18N-ES-EN.md). El cotejo integral con el manual privado sigue pendiente.

## Herramientas de aprendizaje

| Herramienta | Ruta ES | Funcionalidad |
| --- | --- | --- |
| Biblioteca | / | Bloques, palabra del día, accesos y guía de estudio. |
| Buscar | /buscar | Búsqueda local, tildes, relevancia, categorías, etiquetas, paginación. |
| Flashcards | /flashcards | 200 tarjetas desde las tablas originales, sesiones, repaso y favoritos. |
| Ejercicios | /ejercicios | Banco interactivo de 28 preguntas, filtros, evaluación y repaso de errores. |
| Conjugaciones | /conjugaciones | 100 verbos irregulares y 18 regulares, 12 tiempos, siete pronombres, formas y audio. |
| Traductor | /traductor | ES ↔ EN, intercambio de idiomas, IPA cuando exista, copia y audio. |
| Pronunciación | /pronunciacion-audio | Síntesis de voz, velocidad y acento según navegador. |
| Favoritos | /favoritos | Lecciones y palabras guardadas, búsqueda y filtro. |
| Mi progreso | /progreso | Estado manual, tiempo estimado, rachas, meta semanal e historial de lectura. |
| Exámenes | /examenes | Cinco preguntas por bloque, mejores marcas, historial y repaso sugerido. |
| Mi cuaderno | /cuaderno | Notas automáticas, búsqueda, exportación y respaldo JSON. |
| Exportar | /exportar | Selección de categorías/lecciones, TXT, Markdown e impresión/PDF. |
| Offline | /offline | Descargar, estimar, cancelar, actualizar y eliminar paquetes ES/EN. |
| Herramientas de lectura | En cada lección | Modo estudio, notas, resaltados y exportación de lección/categoría/manual. |
| Etiquetas, proyecto, novedades | /tags, /acerca, /novedades | Descubrimiento y evolución del proyecto. |

Las 28 preguntas interactivas no incluyen todos los ejercicios escritos de las lecciones. Se usan recuperación activa, práctica distribuida y retroalimentación; no hay evaluación semántica de todas las traducciones, medición automática de pronunciación ni certificación MCER. El repaso sugerido de exámenes no es un algoritmo adaptativo para todo el vocabulario.

## Stack y arquitectura

Docusaurus 3.10.2, React 19, TypeScript 5.9, Markdown/MDX, Infima y CSS Modules. Node.js 22 y npm para desarrollo/CI; Cypress para E2E y node:test para CORE. GitHub Actions y Vercel.

ELP genera HTML, CSS, JS e índices durante el build. React hidrata la interfaz; localStorage guarda el estudio y Cache Storage conserva recursos públicos. No hay backend propio, cuentas, base de datos ni IA generativa integrada. MyMemory y Free Dictionary API solo se consultan al traducir. Web Speech API depende del dispositivo.

La [arquitectura técnica](ARCHITECTURE.md) documenta módulos, contratos, persistencia, offline y límites.

## Empezar

Requisitos: Git, Node.js 22 y npm. No se necesitan Docker, claves ni servidor de base de datos.

```bash
git clone https://github.com/AndersonACP25/EnglishLearningPersonal.git
cd EnglishLearningPersonal
npm ci
npm run start
```

Abrir http://localhost:3000. Para hot reload EN usar npm run start -- --locale en. Para probar ambos idiomas y PWA utilizar el build, no npm start.

```bash
npm run install:all
npm run preview:local
# En otra terminal:
npm run e2e:run
```

| Comando | Propósito |
| --- | --- |
| npm run check | CORE y TypeScript en paralelo. |
| npm run validate | Check y build bilingüe con enlaces estrictos e inventario offline. |
| npm test | Pruebas CORE. |
| npm run typecheck | Tipos, variables locales y parámetros sin uso. |
| npm run check:i18n | Revisar enlaces Markdown entre fuentes y traducciones. |
| npm run build / npm run serve | Compilar / servir el sitio estático. |
| npm run e2e:open / npm run e2e:run | Cypress interactivo / headless. |
| npm run audit:app / npm run audit:e2e | Auditorías separadas de dependencias. |
| npm run perf:report | Medición del tamaño de un build existente. |
| npm run clear | Limpiar caché Docusaurus. |

Ambos lockfiles se mantienen con npm. Usar TypeScript del workspace. Más detalles en [contribución](CONTRIBUTING.md) y [Cypress](e2e/README.md).

## Datos personales y uso offline

Los datos de estudio son locales al perfil y origen. ES/EN comparten notas y progreso por ID y favoritos por ruta canónica; los resaltados son específicos de ruta e idioma. Borrar datos del sitio puede eliminarlos.

- Respaldo JSON elp-study v1: notas, progreso, actividad, meta semanal y mejores marcas de exámenes. Importación con vista previa y selección de conflictos. Máximo 16 MiB; no incluye favoritos, resaltados, valoraciones de tarjetas ni historial de intentos de exámenes. No sincroniza automáticamente ni propaga borrados.
- TXT y Markdown sirven para lectura; PDF se genera mediante el diálogo de impresión del navegador. La exportación de lecciones excluye notas personales y omite respuestas plegadas salvo petición.
- Para estudiar offline, instalar la PWA si el navegador lo permite, seleccionar idiomas/bloques en /offline y descargar antes de desconectar. Instalar no equivale a descargar el manual. Los paquetes se verifican por SHA-256 y se activan tras completar la descarga; el paquete anterior se conserva ante fallo o cancelación antes de la activación.
- El navegador puede liberar espacio. El traductor requiere Internet y el audio depende de voces disponibles. La cuota, reinicio de PWA y modo avión físico se comprueban en la [lista de aceptación offline](migration/OFFLINE-QA-CHECKLIST.md).

No introducir información privada en el traductor. Los respaldos son texto sin cifrar y deben guardarse de forma privada.

## Calidad y estado de estabilización

Referencia verificable: [CI 53042121974](https://github.com/AndersonACP25/EnglishLearningPersonal/actions/runs/53042121974), SHA 5a3be7d, fase 6.4. Auditorías de dependencias de referencia: CI 53037594421 (dry-run sin reducción); ver [seguridad](migration/SECURITY-AUDIT.md).

| Control | Resultado observado |
| --- | --- |
| CORE | 77/77 |
| Cypress | 103/103, 23 specs |
| TypeScript y build ES/EN | Correctos |
| Lighthouse | 14/14 auditorías completadas; medianas móvil ES/EN/lección 89/100/98 |
| Axe-core | 0 infracciones en seis escenarios; revisión manual incomplete pendiente |
| npm audit aplicación | 36 entradas (25 altas, 11 moderadas, 0 críticas); 15 avisos únicos; aceptación residual pendiente |
| npm audit E2E | 0 reportadas |

El aumento de 81 a 102 casos Cypress en fase 4 es +25,93% en cantidad, no cobertura de líneas. No se declara conformidad WCAG ni ausencia de vulnerabilidades. CI 53041109083 identifica elementos LCP y no reproduce los picos de 5 s; investigación de laboratorio concluida sin causa histórica confirmada. R-01 pendiente de aceptación del candidato y móvil real. No equivalen a métricas de campo. Ver [rendimiento](migration/PERFORMANCE-AUDIT.md), [accesibilidad](migration/ACCESSIBILITY-AUDIT.md), [CORE](migration/CYPRESS-COVERAGE-AUDIT.md) y [riesgos de dependencias](migration/STABILIZATION-AUDIT.md).

## Flujo de entrega

Ramas de trabajo desde qa-env → PR a qa-env → CI del último SHA → revisión del propietario. Promoción explícita qa-env → main únicamente tras aceptación de fase 6. Vercel despliega main según la configuración versionada; no se exige preview en QA.

CI realiza un build validado por ejecución y comparte el artefacto con Cypress y Lighthouse. No se desactivan enlaces rotos, tests ni comprobaciones para aprobar. Auditorías npm son informativas; no usar npm audit fix --force sin evaluación.

## Documentación

- [CHANGELOG](CHANGELOG.md) y [plan de publicación v2.1.0](migration/RELEASE-PLAN-v2.1.0.md): borrador, no publicada.
- [Regresión final y aceptación](migration/FINAL-REGRESSION.md): matriz automatizada y casos manuales pendientes.
- [Guía de uso detallada](migration/USER-GUIDE.md): progreso, notas, exportaciones y respaldos.
- [Roadmap vigente](ROADMAP.md): estado de estabilización, riesgos y condiciones de promoción.
- [Arquitectura](ARCHITECTURE.md): mapa técnico y contratos.
- [Contribución](CONTRIBUTING.md): desarrollo, pruebas y release.
- [AGENTS.md](AGENTS.md) y [skills](.agents/README.md): instrucciones versionadas para colaboradores y agentes, no procesos autónomos.
- [Auditorías y migración](migration/): evidencia histórica, no sustituye el roadmap vigente.

Repositorio público. No publicar secretos ni el manual privado. Mantener Conventional Commits en español y priorizar corrección educativa, accesibilidad, privacidad y mantenibilidad.

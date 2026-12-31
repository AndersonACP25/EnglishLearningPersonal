# Cypress — arquitectura de automatización ELP

Patrón funcional de acciones reutilizables por dominio, selectores compartidos y Custom Commands transversales. Inspirado en las prácticas oficiales de Cypress; no es App Actions interno estricto, porque se conservan las interacciones reales de UI y no se añaden hooks privados de React.

```
cypress/
  e2e/               # specs por funcionalidad, assertions de negocio
  support/
    e2e.js           # entrada de soporte
    commands.js      # flujos transversales
    selectors.js     # selectores estables
    actions/
      search.js
      practice.js
      highlights.js
```

- Arrange: visitar ruta y preparar datos aislados.
- Act: llamar acciones reutilizables, sin clases ni estado mutable compartido.
- Assert: verificar el resultado visible o persistencia dentro del spec.
- Las acciones retornan cadenas Cypress; no usar async/await sobre cy ni esperas fijas.
- Preferir atributos estables y roles; verificar textos cuando el texto sea parte del requisito.
- Mantener testIsolation, lockfile y evidencias del CI; no omitir tests para aprobar.
- Instalar con npm ci y npm ci --prefix e2e. Ejecutar npm run preview:local y en otra terminal npm run e2e:open o npm run e2e:run.

Referencias: https://docs.cypress.io/app/core-concepts/best-practices y https://docs.cypress.io/api/cypress-api/custom-commands.

## Transiciones de React (CI #143)

Los tres escenarios de flashcards fallaron por botones separados del DOM durante la transición de estado. El inicio de sesión espera hidratación y lectura de valoraciones locales; las acciones usan data-testid, vuelven a consultar el elemento antes de hacer clic y esperan la transición observable (revelar disponible, respuesta visible, respuesta cerrada). No se añaden esperas fijas, force, reintentos globales ni cambios de timeout. La causa exacta de cada separación no se ha reproducido localmente; el siguiente CI verifica el ajuste.

## Offline Learning

`support/offline-server.cjs` levanta un origen HTTP local aislado en puerto dinámico y sirve los archivos de build sin transformar. Las tareas offline:start y offline:network controlan exclusivamente ese servidor. La prueba de integración descarga desde UI, verifica que el manifiesto no se puede consultar con el servidor desconectado y navega con el navegador (no cy.visit durante la desconexión). `navigator.onLine` puede seguir siendo true: esto comprueba ausencia de respuesta del origen, no modo avión del dispositivo. Se restaura el servidor en afterEach y se cierra en after:run. No requiere servicios externos. Las pruebas manuales de móvil, cancelación y actualización se documentan aparte.

### Accesibilidad: foco y teclado

Los casos de foco/ARIA verifican el efecto de la activación por clic normal, no certifican activación por teclado. Los intentos con cy.press y type Enter en Electron fallaron en CI #53005576947 y #53006873880; no atribuir el fallo a Electron como causa confirmada. Antes de cerrar accesibilidad, comprobar con navegador real: Tab/Shift+Tab hasta revelar contenido, Enter y Espacio para alternar conservando foco; filtrar sidebar, Tab hasta Limpiar, Enter/Espacio y comprobar retorno al campo. Repetir ES/EN y temas claro/oscuro. Registrar resultados, no omitir estos criterios.

### Diagnóstico axe-core

`axe-core@4.11.1` está limitado a devDependencies de e2e y fijado en su lockfile. Los seis casos de `axe-diagnostic.cy.js` auditan WCAG 2.0/2.1/2.2 A/AA disponibles en axe en estados ES/EN y claro/oscuro. Los informes JSON se generan en `e2e/accessibility-reports/` y se conservan en el artefacto `elp-accessibility` durante 14 días. Es línea base diagnóstica: las violaciones no bloquean todavía, pero el caso falla si la auditoría no se ejecuta. No equivale a conformidad; revisar incomplete, teclado y lector de pantalla. No se incorpora axe al bundle.

A partir del quinto lote, `link-in-text-block` y `scrollable-region-focusable` son criterios de regresión obligatorios en los seis escenarios axe: el informe se guarda antes de exigir cero infracciones de estas reglas. Las otras reglas siguen en diagnóstico; incomplete requiere revisión manual.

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

# Contribución y entrega

Leer [AGENTS.md](AGENTS.md), [arquitectura](ARCHITECTURE.md), [roadmap](ROADMAP.md) y la [skill pertinente](.agents/README.md).

## Flujo

1. Actualizar qa-env, confirmar SHA y PR abierto, definir alcance y criterios de aceptación.
2. Crear rama de trabajo desde qa-env. Conservar IDs, rutas, datos locales y traducciones.
3. Implementar lote coherente; revisar diff, referencias MDX, SSR, errores, accesibilidad y privacidad.
4. Validar en entorno local cuando esté disponible; publicar commit atómico si solo se dispone de API.
5. Abrir PR a qa-env, comprobar CI del último SHA y revisar smoke pertinente. El propietario decide merge.
6. Promover qa-env a main solo con aceptación de fase 6 y autorización. Verificar despliegue después.

```bash
git checkout qa-env
git pull --ff-only
git checkout -b fix/descripcion
npm run install:all
npm run validate
npm run serve -- --host localhost --port 3000
# Otra terminal:
npm run e2e:run
```

Para cambios editoriales, ejecutar npm run check:i18n -- --plan ruta.md antes de editar, revisar enlaces entrantes y salientes y ejecutar npm run check:i18n y build después. Consultar reglas detalladas en AGENTS.md.

## Pruebas y CI

| Control | Propósito |
| --- | --- |
| node:test | Lógica CORE, parsing, persistencia, evaluación y políticas. |
| TypeScript | Tipos, locales y parámetros sin uso. |
| Build bilingüe | Enlaces estrictos, inventario offline y compilación. |
| Cypress | Flujos por riesgo, estados observables, recuperación y accesibilidad automatizada. |
| Lighthouse | Rendimiento, accesibilidad, SEO y buenas prácticas de laboratorio. |
| npm audit | Diagnóstico informativo, aplicación y E2E independientes. |

Usar IDs/data-testid y roles cuando corresponda; no sleeps fijos, force ni retries globales para ocultar fallos. Evitar alias Cypress reservados. Simular servicios externos, no introducir información privada. Validar colecciones en build real y materializar iterables con Array.from. No agregar suites redundantes ni dependencias sin justificación. No omitir tests, ni alterar umbrales o tiempos para aprobar artificialmente.

Artefactos CI: elp-build (1 día, mismo run), elp-performance, elp-lighthouse y elp-accessibility (14 días), cypress-failure-evidence (7 días). Regenerar informes caducados. Los resultados Lighthouse son diagnósticos; axe exige cero violaciones de reglas seleccionadas en seis escenarios, sin certificar WCAG.

## Commits y PR

Conventional Commits en español: docs(architecture): actualizar contratos; fix(offline): preservar paquete; test(core): cubrir recuperación. Agrupar por intención y publicar sin force push.

Descripción del PR: objetivo, archivos/módulos, decisiones, pruebas realizadas y resultados, riesgos y comprobaciones pendientes. No declarar ejecución local cuando solo se hizo revisión estática. No mezclar nuevas funcionalidades con documentación o mantenimiento no relacionado.

## Seguridad y producción

Mantener lockfiles reproducibles mediante npm. Revisar advisories transitivos, compatibilidad y regresión; no usar npm audit fix --force indiscriminadamente. La aceptación de riesgo residual requiere decisión explícita. No guardar credenciales, datos privados, respaldos de estudio ni el manual original.

Usar [roadmap](ROADMAP.md), [checklist offline](migration/OFFLINE-QA-CHECKLIST.md) y [plan de publicación y reversión](migration/RELEASE-PLAN-v2.1.0.md) para el pase. Mantener [CHANGELOG](CHANGELOG.md) en Unreleased hasta confirmar publicación; no alterar tags ni reescribir historia. Verificar CI del SHA de promoción, aceptación manual, versión desplegada y smoke en producción. No exigir previews Vercel desactivados.

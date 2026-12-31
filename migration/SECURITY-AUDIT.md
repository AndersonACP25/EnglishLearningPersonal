# Auditoría de seguridad — fase 6.3

Referencia: CI [53036578438](https://github.com/AndersonACP25/EnglishLearningPersonal/actions/runs/53036578438), SHA c34b8ae. CORE 75/75, Cypress 103/103, build y Lighthouse aprobados. npm audit app: 36 entradas, 25 altas, 11 moderadas, 0 críticas/bajas; E2E 0 reportadas. El informe contiene 15 avisos directos en tres paquetes transitivos y 33 entradas de propagación por otros paquetes; no son 36 avisos independientes.

| Raíz | Versiones instaladas | Avisos | Restricciones de consumidores |
| --- | --- | ---: | --- |
| domutils | 3.2.2 y 2.8.0 | 6 | cheerio, cheerio-select, css-select y htmlparser2 ^3; renderkid utiliza ^2 |
| parse5 | 7.3.0 (8.1.1 también instalada bajo hast-util-raw) | 1 | cheerio y adaptador ^7; rama 8.1.1 ya satisface hast-util-raw |
| html-minifier-terser | 7.2.0 y 6.1.0 | 8 | bundler Docusaurus ^7.2; html-webpack-plugin ^6.0.2 |

Avisos identificados por CI: domutils GHSA-42h4-gpjh-8xhf, GHSA-qx47-vpjg-465w, GHSA-f3vc-4w2g-4762, GHSA-5pwf-qwq7-cwxj, GHSA-pvqx-4ghw-x6gp, GHSA-67qx-9g9r-35qr; parse5 GHSA-wp8c-jm64-5g84; html-minifier-terser GHSA-rhj3-8v7v-9x9v, GHSA-8hjf-fpv2-qp3w, GHSA-64vc-xmc6-68xc, GHSA-w94h-pxwq-2r67, GHSA-8qm5-hj8f-2jcg, GHSA-fqqw-8w82-9whr, GHSA-xj2w-hgmw-33h3, GHSA-xwg2-h89f-j6f4.

## Decisión de compatibilidad

No forzar domutils 4.x ni parse5 8.x dentro de consumidores que declaran ramas anteriores. El informe actual marca fixAvailable false para domutils y html-minifier-terser y true para parse5; eso no demuestra una ruta compatible completa. Docusaurus 3.10.2 y plugins deben actualizarse coordinadamente. No editar a mano package-lock.json. El entorno remoto de edición no ofrece ejecución npm local; se incorpora dry-run de npm audit fix sin force ni scripts y npm outdated en CI, con comprobación de que manifiesto/lockfile no cambian. Revisar propuesta real antes de aplicar una actualización. El diagnóstico no instala una corrección ni declara resueltas las vulnerabilidades.

## Exposición y mitigaciones vigentes

El sitio desplegado es estático, no recibe HTML/SVG arbitrario para compilar en un backend propio. Los paquetes raíz se relacionan con procesamiento de documentos/minificación durante compilación; esto reduce exposición directa a entradas de visitantes, pero no demuestra ausencia de código vulnerable en bundles ni elimina riesgo de contenido malicioso en commits o cadena de suministro. Mantener revisión de PR y cambios de documentos/SVG, no compilar entradas no confiables en entornos privilegiados, no exponer servidor de desarrollo, no introducir credenciales, conservar lockfiles reproducibles y permisos CI contents: read. No usar audit fix --force ni desactivar build estricto. Los riesgos XSS de salida generada requieren revisión del contenido y del build; no se declara explotación ni seguridad absoluta.

## Evidencia y aceptación

CI conservará app.json, fix-plan.json, outdated.json y e2e.json en artefactos de seguridad separados, 14 días. Un nuevo resumen distingue paquetes raíz, avisos únicos y propagación; un informe inválido se anuncia como no disponible, nunca como cero. Auditorías siguen informativas. Revisar el plan compatible del próximo CI, aplicar solo cambios justificados con npm y regresión completa; si no hay solución compatible, registrar riesgo residual y solicitar aceptación explícita al propietario antes de producción. R-02 continúa abierto; no se ha otorgado aceptación ni se ha promovido main.

## Resultado del dry-run y decisión técnica

[CI 53037594421](https://github.com/AndersonACP25/EnglishLearningPersonal/actions/runs/53037594421), SHA bca9098: 76/76 CORE, 103/103 Cypress, tres jobs aprobados. Resumen de auditoría: 36 entradas app, 25 altas/11 moderadas/0 críticas, 15 avisos únicos en tres raíces; E2E cero reportadas. npm audit fix --dry-run --ignore-scripts --json: added 1 (fsevents 2.3.3, opcional), removed 0, changed 0, auditoría simulada 36 entradas sin reducción. Comprobación git diff de manifiesto y lockfile aprobada. npm outdated reportó @mdx-js/react 3.1.1 → wanted/latest 3.2.0; @types/node 22.20.8 (wanted igual, latest 26.6.12); TypeScript 5.9.3 (wanted igual, latest 7.1.2). No se observó una actualización de Docusaurus en ese informe; no demuestra inexistencia de cualquier solución manual/upstream. Ninguna actualización de esos tres paquetes desactualizados corrige los avisos raíz según el diagnóstico. No se modifica package.json ni lockfiles; no se fuerza migración mayor.

Decisión recomendada: concluir investigación técnica del lote 6.3, conservar mitigaciones de exposición y evidencia de CI, y avanzar a regresión QA sin promover producción. El propietario todavía debe decidir explícitamente si acepta temporalmente los 15 avisos residuales (36 entradas), o prefiere bloquear la promoción hasta contar con mitigación compatible. Registrar decisión y SHA candidato en fase 6.5/6.6; no interpretar aprobación de CI o continuación de QA como aceptación del riesgo. Reauditar antes de promover y cuando haya cambios upstream; cualquier nuevo aviso o aumento de severidad requiere revisión. Las medidas de exposición no son parches. No se ha demostrado ausencia de componentes vulnerables en bundles ni se ha probado una actualización alternativa fuera de rangos. R-02 permanece abierto hasta decisión de aceptación.

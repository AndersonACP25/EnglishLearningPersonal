---
tags: [ingles-profesional, qa, vocabulario]
title: "Vocabulario de QA Automation"
sidebar_position: 2
description: Inglés técnico para QA manual y automatización, pruebas de interfaz y API, defectos, CI/CD, reuniones, documentación y entrevistas.
---

import Link from '@docusaurus/Link';

<div className="elp-lesson-tags">
  <span>Inglés profesional</span><span>Teoría bilingüe</span><span>QA Manual</span><span>QA Automation</span>
</div>

En calidad de software, el inglés permite comprender requisitos, interpretar documentación, escribir casos de prueba y comunicar resultados a equipos internacionales. No necesitas utilizar frases complejas desde el comienzo: una observación precisa, una pregunta clara y una estructura gramatical correcta pueden ser más útiles que un texto extenso.

## Objetivos de aprendizaje

- Diferenciar términos esenciales de calidad, pruebas y automatización.
- Interpretar y redactar requisitos, escenarios, pasos y resultados en inglés.
- Comunicar defectos distinguiendo hechos, hipótesis, impacto y prioridad.
- Describir pruebas manuales, de interfaz, API, base de datos y automatización.
- Comprender mensajes frecuentes de ejecución, Git y CI/CD.
- Participar en reuniones y conversaciones técnicas con frases reutilizables.
- Presentar experiencia profesional y resultados sin exagerar capacidades.

## Definition — Definición

<div className="elp-definition-pair">
  <div lang="en"><strong>English</strong><p>Quality assurance (QA) includes activities intended to provide confidence that quality requirements will be fulfilled. Software testing evaluates software and related work products to discover defects, assess quality and provide information for decisions. Test automation uses software tools to perform or support testing activities.</p></div>
  <div lang="es"><strong>Español</strong><p>El aseguramiento de la calidad (QA) comprende actividades orientadas a generar confianza en el cumplimiento de los requisitos de calidad. Las pruebas de software evalúan el producto y otros elementos de trabajo para descubrir defectos, evaluar la calidad y aportar información para decisiones. La automatización utiliza herramientas para ejecutar o apoyar actividades de prueba.</p></div>
</div>

QA, testing y test automation están relacionados, pero no son sinónimos exactos. La calidad es una responsabilidad compartida del equipo, no una garantía absoluta que una sola persona o una suite de pruebas pueda ofrecer.

## Technical vocabulary — Vocabulario original

Todo el vocabulario técnico usado a lo largo del curso, reunido como referencia rápida.

| Inglés | Pronunciación aproximada | Español |
|---|---|---|
| bug | [bag] | error |
| verify | [vérifai] | verificar |
| issue | [íshu] | incidencia |
| validate | [válideit] | validar |
| test | [test] | prueba |
| execute | [éksikiut] | ejecutar |
| report | [ripórt] | reporte |
| deploy | [diplói] | desplegar |
| browser | [bráuzər] | navegador |
| debug | [diibág] | depurar |
| page | [peidj] | página |
| upload | [ap-lóud] | subir |
| button | [bátən] | botón |
| download | [dáun-loud] | descargar |
| user | [iúuzər] | usuario |
| automate | [ótəmeit] | automatizar |
| password | [pásuərd] | contraseña |
| available/unavailable | [əvéiləbəl / anəvéiləbəl] | disponible/no disponible |
| database | [déitəbeis] | base de datos |
| enabled/disabled | [inéibəld / diséibəld] | habilitado/deshabilitado |
| server | [sérvər] | servidor |
| visible/hidden | [vízəbəl / hídən] | visible/oculto |
| request/response | [rikuést / rispáns] | solicitud/respuesta |
| valid/invalid | [válid / inválid] | válido/inválido |
| framework | [fréimuerk] | framework |
| secure | [sikiúr] | seguro |
| script | [skript] | script |
| broken | [bróukən] | dañado |
| file/folder | [fail / fóuldər] | archivo/carpeta |
| correct/incorrect | [kərékt / inkərékt] | correcto/incorrecto |

## Sustantivos técnicos en contexto

- The browser is open. → El navegador está abierto.
- The test passed. → La prueba pasó.
- The bug was fixed. → El error fue corregido.

Los tres ejemplos hablan de tecnología, pero usan estructuras distintas: estado con be, pasado simple y una construcción pasiva.

:::note
La voz pasiva presenta lo que recibe la acción: The bug was fixed = be en pasado + participio. En una oración activa puedes nombrar al agente: The developer fixed the bug. → El desarrollador corrigió el error.
:::


## QA foundations — Fundamentos de calidad

| Inglés | Español | Ejemplo |
| --- | --- | --- |
| quality assurance | aseguramiento de calidad | QA activities support product quality. |
| quality control | control de calidad | Quality control includes evaluating outputs. |
| software testing | pruebas de software | We perform software testing. |
| test automation | automatización de pruebas | Test automation supports regression testing. |
| requirement | requisito | We need a clear requirement. |
| acceptance criteria | criterios de aceptación | Review the acceptance criteria. |
| specification | especificación | The behavior is described in the specification. |
| risk | riesgo | We identified a potential risk. |
| test coverage | cobertura de pruebas | We reviewed the requirement coverage. |
| testability | capacidad de ser probado | This design improves testability. |
| reliability | confiabilidad | Reliability is important for this service. |
| usability | facilidad de uso | We evaluated the usability of the form. |
| accessibility | accesibilidad | We reviewed keyboard accessibility. |
| maintainability | mantenibilidad | We aim to improve maintainability. |
| performance | rendimiento | We measured response times. |
| security | seguridad | The team reviews security requirements. |

La cobertura depende del criterio medido: requisitos, escenarios, código u otro elemento. High coverage no significa ausencia de defectos. QA puede contribuir a prevenir defectos mediante mejoras de procesos; testing ayuda a proporcionar información sobre el producto. No traduzcas automáticamente test como examen cuando hablas de software.

### Error, defect, failure e issue

| Término | Sentido frecuente | Ejemplo |
| --- | --- | --- |
| error | equivocación humana o error técnico según contexto | The developer made a mistake. |
| defect / bug | defecto en un producto de trabajo | We reported a defect in the form. |
| failure | comportamiento que no cumple lo esperado durante la ejecución | The request failed during the test. |
| issue | incidencia o asunto que requiere atención | We are investigating an issue. |
| root cause | causa raíz identificada mediante análisis | The root cause has not been confirmed. |
| symptom | manifestación observable | The blank page is the observed symptom. |

En terminología formal de pruebas, error puede referirse específicamente a una acción humana equivocada, mientras defect identifica un problema en un producto de trabajo y failure, un comportamiento observable incorrecto. En conversaciones técnicas, error también puede designar un mensaje de error. Issue no siempre implica un defecto: puede ser una pregunta, una tarea o un problema de entorno.

### Verify, validate, check y test

| Verbo | Uso frecuente | Ejemplo |
| --- | --- | --- |
| verify | verificar una condición o requisito | Verify that the total matches the order. |
| validate | validar datos, condiciones o adecuación a una necesidad | Validate the input against the agreed rules. |
| check | comprobar o revisar | Check the response status. |
| test | realizar pruebas | Test the login workflow. |
| confirm | confirmar con evidencia o aclaración | Confirm the expected behavior with the team. |
| reproduce | reproducir una incidencia | Reproduce the issue in the test environment. |
| investigate | investigar | Investigate the unexpected result. |

En algunos marcos, verification comprueba conformidad con requisitos especificados y validation comprueba adecuación al uso previsto. En conversaciones y APIs, validate también se emplea para la comprobación de datos. Aprende la distinción del contexto y no atribuyas definiciones normativas a un equipo sin confirmarlas.

## Requirements and test design — Requisitos y diseño

| Inglés | Español |
| --- | --- |
| user story | historia de usuario |
| business rule | regla de negocio |
| functional requirement | requisito funcional |
| non-functional requirement | requisito no funcional |
| acceptance criteria | criterios de aceptación |
| test scenario | escenario de prueba |
| test case | caso de prueba |
| test suite | conjunto de pruebas |
| test plan | plan de pruebas |
| test data | datos de prueba |
| precondition | precondición |
| test step | paso de prueba |
| expected result | resultado esperado |
| actual result | resultado real |
| postcondition | poscondición |
| traceability | trazabilidad |
| boundary value | valor límite |
| equivalence partition | partición de equivalencia |
| positive scenario | escenario positivo |
| negative scenario | escenario negativo |

Test scenario suele describir una situación que debe evaluarse; test case puede especificar condiciones, entradas, acciones y resultados esperados. Los niveles de detalle y los nombres varían por equipo.

### Preguntas para aclarar requisitos

| Inglés | Español |
| --- | --- |
| What is the expected behavior? | ¿Cuál es el comportamiento esperado? |
| Is this field required? | ¿Este campo es obligatorio? |
| Which values are allowed? | ¿Qué valores están permitidos? |
| What is the maximum length? | ¿Cuál es la longitud máxima? |
| What happens if the value is missing? | ¿Qué ocurre si falta el valor? |
| Should the user be able to edit the record? | ¿El usuario debería poder editar el registro? |
| Does this rule apply to all roles? | ¿Esta regla aplica a todos los roles? |
| Could you confirm whether the date is inclusive? | ¿Podrías confirmar si la fecha está incluida? |
| Are there any exceptions to this rule? | ¿Hay excepciones a esta regla? |
| How should the system handle duplicate records? | ¿Cómo debe manejar el sistema los registros duplicados? |

Must, should y may pueden expresar obligación, recomendación y posibilidad o permiso. Su significado normativo depende de la convención acordada. Una pregunta de QA no establece por sí sola un nuevo requisito.

### Ejemplo ficticio: historia de usuario y aceptación

<div className="learning-example">

**User story:** As a registered user, I want to reset my password so that I can recover access to my account.

**Acceptance criterion:** Given a registered account, when the user submits a valid password reset request, then the system displays the configured confirmation message.

</div>

Traducción: Como usuario registrado, quiero restablecer mi contraseña para recuperar el acceso a mi cuenta. Dada una cuenta registrada, cuando el usuario envía una solicitud válida de restablecimiento, el sistema muestra el mensaje de confirmación configurado.

Given describe contexto, When una acción o evento, Then un resultado esperado. Los requisitos reales deben especificar el comportamiento para cuentas inexistentes, límites, seguridad y mensajes, cuando corresponda. El ejemplo no prescribe una implementación concreta ni sustituye una revisión de seguridad.

## Manual testing — Ejecución manual

| Inglés | Español | Ejemplo |
| --- | --- | --- |
| execute a test case | ejecutar un caso de prueba | I executed the test case yesterday. |
| run a test suite | ejecutar una suite | We ran the smoke suite. |
| pass | pasar, superar la prueba | The test passed. |
| fail | fallar | The test failed. |
| blocked | bloqueado | The test is blocked by an environment issue. |
| not executed | no ejecutado | Three scenarios were not executed. |
| retest | volver a probar, confirmar una corrección | We need to retest the fix. |
| evidence | evidencia | Attach the relevant evidence. |
| screenshot | captura de pantalla | I captured a screenshot. |
| logs | registros | Review the application logs. |
| environment | entorno | The issue occurs in the QA environment. |
| test run | ejecución de pruebas | The test run is complete. |
| build | compilación o versión construida | Test the latest approved build. |
| release | versión o publicación | The release is planned for Friday. |

Los estados de una herramienta pueden tener definiciones específicas. Blocked no significa automáticamente failed. Si no se ejecutó un caso, no se debe incluir como passed. Un resultado exitoso describe las condiciones evaluadas, no todo el comportamiento posible del sistema.

### Types of testing — Tipos y enfoques

| Inglés | Español | Enfoque habitual |
| --- | --- | --- |
| smoke testing | pruebas de humo | Comprobar funciones esenciales antes de una evaluación más amplia. |
| regression testing | pruebas de regresión | Detectar efectos adversos de cambios. |
| confirmation testing / retesting | pruebas de confirmación | Evaluar si una corrección resolvió el defecto específico. |
| exploratory testing | pruebas exploratorias | Aprender, diseñar y ejecutar pruebas de manera integrada. |
| functional testing | pruebas funcionales | Evaluar qué hace el sistema. |
| non-functional testing | pruebas no funcionales | Evaluar características como rendimiento o usabilidad. |
| integration testing | pruebas de integración | Evaluar interacciones entre componentes o sistemas. |
| end-to-end testing | pruebas de extremo a extremo | Evaluar un flujo a través de las partes pertinentes del sistema. |
| unit testing | pruebas unitarias | Evaluar unidades de código u otros componentes pequeños. |
| acceptance testing | pruebas de aceptación | Evaluar criterios para aceptar el producto en su contexto. |

Smoke y regression no son necesariamente niveles de prueba. Pueden ejecutarse a diferentes niveles. Manual y automated describen modalidades de ejecución o apoyo, no objetivos excluyentes. Una prueba manual también puede utilizar herramientas.

### Caso de prueba bilingüe

| Campo | Ejemplo en inglés |
| --- | --- |
| Title | Display validation for an empty required field |
| Preconditions | The user can access the test form. |
| Test data | Leave the required name field empty. |
| Step A | Open the form. |
| Step B | Leave the name field empty. |
| Step C | Click Save. |
| Expected result | The form displays the required-field message and does not save the record. |
| Actual result | Record the observed message and whether the record was saved. |

Traducción: El objetivo ficticio es comprobar que se muestra una validación al dejar vacío un campo obligatorio. Los pasos son abrir el formulario, dejar vacío el campo y pulsar Guardar. El resultado esperado es que aparezca el mensaje y no se guarde el registro, suponiendo que ese comportamiento esté especificado.

Los pasos suelen redactarse en imperativo. El resultado esperado puede redactarse en presente simple, y el real en pasado o presente, según la convención del equipo.

## Defect reporting — Reporte de defectos

| Inglés | Español |
| --- | --- |
| defect title | título del defecto |
| description | descripción |
| steps to reproduce | pasos para reproducir |
| expected behavior | comportamiento esperado |
| actual behavior | comportamiento observado |
| reproducibility | reproducibilidad |
| severity | severidad |
| priority | prioridad |
| impact | impacto |
| affected version | versión afectada |
| workaround | solución temporal |
| attachment | archivo adjunto |
| defect status | estado del defecto |
| unresolved | sin resolver |
| reopened | reabierto |
| duplicate | duplicado |
| fixed | corregido |
| cannot reproduce | no se pudo reproducir |

Severity suele indicar impacto y priority urgencia u orden de atención, pero las escalas son propias de cada organización. Cannot reproduce no demuestra que el defecto no exista. Fixed puede indicar que se implementó una corrección, sin que necesariamente se haya confirmado su resultado mediante pruebas.

### Reporte ficticio

<div className="learning-example">

**Title:** Required-field message is not displayed when saving an empty form.

**Environment:** Authorized QA environment, configured test build.

**Steps to reproduce:** Open the form. Leave the required name field empty. Click Save.

**Expected result:** The application displays the configured validation message and prevents saving.

**Actual result:** The form remains open, but no validation message appears.

**Reproducibility:** Observed in three of three attempts under the same test conditions.

**Evidence:** Attach the relevant screenshot and logs, if available.

**Impact:** The user receives no visible explanation of why the form cannot be saved.

</div>

Traducción: El formulario permanece abierto al intentar guardar sin completar el nombre obligatorio, pero no aparece el mensaje esperado. Se observa el comportamiento en tres intentos ficticios. El impacto descrito es la ausencia de una explicación visible.

No afirmes que el registro se guardó si no lo verificaste. No establezcas una causa raíz solamente por observar la interfaz. Los valores de reproducibilidad son inventados para practicar el formato.

### Frases para discutir incidencias

| Inglés | Español |
| --- | --- |
| I reproduced the issue in the QA environment. | Reproduje la incidencia en QA. |
| The issue occurs intermittently. | La incidencia ocurre de manera intermitente. |
| I could not reproduce it with the same test data. | No pude reproducirla con los mismos datos. |
| The behavior differs from the acceptance criteria. | El comportamiento difiere de los criterios de aceptación. |
| The fix has been deployed to the test environment. | La corrección se desplegó en el entorno de pruebas. |
| I still need to confirm the fix. | Todavía necesito confirmar la corrección. |
| The root cause has not been identified. | No se ha identificado la causa raíz. |
| The issue might be related to the configuration. | La incidencia podría estar relacionada con la configuración. |

## UI testing — Interfaz de usuario

| Inglés | Español | Ejemplo |
| --- | --- | --- |
| button | botón | Click the Save button. |
| text field / input | campo de texto | Enter a value in the text field. |
| dropdown | desplegable | Open the dropdown. |
| checkbox | casilla de verificación | Select the checkbox. |
| radio button | botón de opción | Choose a radio button. |
| modal / dialog | ventana modal o diálogo | The confirmation dialog opens. |
| table | tabla | Verify the table contents. |
| row / column | fila / columna | Select the first row. |
| pagination | paginación | Go to the next page. |
| sorting | ordenamiento | Sort the table by name. |
| filter | filtro | Apply the status filter. |
| tooltip | información emergente | Read the tooltip. |
| error message | mensaje de error | Check the error message. |
| loading indicator | indicador de carga | Wait for the loading indicator to disappear. |
| empty state | estado vacío | The empty state displays a message. |
| enabled / disabled | habilitado / deshabilitado | The button is disabled. |
| visible / hidden | visible / oculto | The modal is visible. |
| required / optional | obligatorio / opcional | The field is required. |
| read-only | solo lectura | The field is read-only. |

Disabled, hidden y read-only no son equivalentes. Un control puede ser visible y estar deshabilitado. Un campo de solo lectura puede mostrar contenido sin permitir su modificación. Las condiciones exactas dependen del elemento y de los requisitos.

### Action verbs — Verbos de interacción

| Inglés | Español |
| --- | --- |
| click the button | hacer clic en el botón |
| fill in the field | completar el campo |
| select an option | seleccionar una opción |
| clear the field | limpiar el campo |
| submit the form | enviar el formulario |
| refresh the page | recargar la página |
| navigate to the page | navegar a la página |
| scroll down | desplazarse hacia abajo |
| hover over the icon | situar el cursor sobre el icono |
| upload a file | subir un archivo |
| download the report | descargar el reporte |
| close the dialog | cerrar el diálogo |

Click on the button también es válido. Enter text in a field y fill in a field son expresiones comunes. No confundas select (seleccionar) con selected (seleccionado).

## Test automation — Automatización de pruebas

| Inglés | Español | Ejemplo |
| --- | --- | --- |
| automation framework | framework de automatización | We maintain an automation framework. |
| test script | script de prueba | Update the test script. |
| locator | localizador | Use a reliable locator. |
| assertion | aserción | Add an assertion for the expected message. |
| test fixture | fixture o preparación reutilizable | The fixture creates the test context. |
| setup | preparación | The setup runs before the test. |
| teardown | limpieza posterior | The teardown removes test data when required. |
| test runner | ejecutor de pruebas | The test runner generates a report. |
| timeout | tiempo de espera máximo | The operation exceeded the timeout. |
| retry | reintento | Review the retry result. |
| flaky test | prueba intermitente o inestable | We investigated a flaky test. |
| false positive | resultado que indica incorrectamente la condición positiva definida | Confirm the meaning used in the report. |
| false negative | resultado que omite incorrectamente la condición positiva definida | Review the test oracle. |
| test oracle | fuente para determinar el resultado esperado | The requirement serves as a test oracle. |
| headless mode | modo sin interfaz gráfica visible | The suite runs in headless mode. |
| browser context | contexto del navegador | Create an isolated browser context. |
| test isolation | aislamiento de pruebas | Test isolation reduces unwanted dependencies. |
| page object | objeto que representa una página o parte de ella | Refactor reusable interactions into page objects. |
| test report | informe de pruebas | Review the test report. |
| trace | traza | Inspect the trace to understand the failure. |

La terminología puede variar por herramienta. En particular, false positive y false negative dependen de qué condición se considera positiva. Para evitar ambigüedad, comunica directamente si la prueba falló sin que existiera el defecto esperado o pasó sin detectar un problema existente.

### Playwright y TypeScript: leer instrucciones

Los siguientes fragmentos son ejemplos ilustrativos de lenguaje técnico para un proyecto que utiliza Playwright Test. Los nombres accesibles y el entorno son ficticios; no se han ejecutado contra una aplicación real.

```ts
import { test, expect } from '@playwright/test';

test('shows validation for an empty name', async ({ page }) => {
  await page.goto('/form');
  await page.getByRole('button', { name: 'Save' }).click();
  await expect(page.getByText('Name is required')).toBeVisible();
});
```

| Fragmento | Cómo explicarlo en inglés |
| --- | --- |
| page.goto | Navigate to the form page. |
| getByRole | Locate the button by its role and accessible name. |
| click | Click the Save button. |
| expect | Assert that the expected message is visible. |

El ejemplo presupone una base URL configurada y un formulario con el comportamiento indicado. La aserción comprueba visibilidad del mensaje, pero por sí sola no demuestra que el registro no haya sido guardado. Una prueba completa debe cubrir las condiciones necesarias según los requisitos.

### Conversación sobre una prueba inestable

<div className="learning-example">

**QA:** The automated test failed on the first attempt, but passed on retry.

**Developer:** Do we know why it failed?

**QA:** Not yet. I'll review the trace and check whether the test data was ready.

**Developer:** Could the locator be unstable?

**QA:** That's possible, but I need more evidence before confirming the cause.

</div>

Traducción: QA explica que la prueba falló en el primer intento y pasó al reintentar. Todavía no conoce la causa y revisará la traza y los datos. El desarrollador plantea una hipótesis sobre el localizador y QA indica que necesita más evidencia.

Un reintento exitoso no convierte automáticamente el primer fallo en irrelevante. Investiga si existe un problema de producto, datos, entorno o automatización.

## API and database testing — API y datos

| Inglés | Español |
| --- | --- |
| API endpoint | punto de acceso de la API |
| HTTP method | método HTTP |
| request | solicitud |
| response | respuesta |
| request body | cuerpo de la solicitud |
| response body | cuerpo de la respuesta |
| header | encabezado |
| status code | código de estado |
| query parameter | parámetro de consulta |
| authentication | autenticación |
| authorization | autorización |
| access token | token de acceso |
| payload | datos enviados o recibidos, según contexto |
| response schema | esquema de respuesta |
| database | base de datos |
| query | consulta |
| record | registro |
| column | columna |
| transaction | transacción |
| data integrity | integridad de datos |

Authentication comprueba identidad; authorization determina permisos. Un token es un dato potencialmente sensible: no lo compartas en reportes ni ejemplos públicos. Utiliza únicamente entornos y datos autorizados.

### Frases para interpretar respuestas

| Inglés | Español |
| --- | --- |
| Send a GET request to the configured endpoint. | Envía una solicitud GET al endpoint configurado. |
| Check the response status code. | Comprueba el código de estado. |
| Validate the response body against the expected schema. | Valida el cuerpo frente al esquema esperado. |
| The response contains an unexpected value. | La respuesta contiene un valor inesperado. |
| The request returned HTTP 200. | La solicitud devolvió HTTP 200. |
| The request was rejected due to missing authentication. | La solicitud fue rechazada por falta de autenticación. |
| The record is present in the test database. | El registro está presente en la base de datos de pruebas. |
| Compare the stored value with the expected value. | Compara el valor almacenado con el esperado. |

HTTP 200 indica éxito según la semántica HTTP de esa respuesta, pero no garantiza que los datos o el resultado de negocio sean correctos. Verifica el contrato de la API y las condiciones reales. Un 4xx o 5xx debe interpretarse junto con el contexto, el cuerpo y los requisitos.

### Ejemplo ficticio de consulta de lectura

```sql
SELECT id, status
FROM test_orders
WHERE id = 100;
```

Read the status of the test record. Traducción: Lee el estado del registro de prueba. La tabla y el identificador son ficticios. No se ha consultado ninguna base de datos real. En el trabajo, utiliza los permisos aprobados y evita incluir datos personales en evidencias.

## Git and CI/CD — Control de versiones e integración

| Inglés | Español |
| --- | --- |
| repository | repositorio |
| branch | rama |
| commit | commit, registro de cambio |
| pull request | solicitud de integración de cambios |
| merge | fusionar |
| merge conflict | conflicto de fusión |
| code review | revisión de código |
| pipeline | flujo automatizado de trabajo |
| workflow | flujo de trabajo |
| job | trabajo de ejecución |
| build | compilación o construcción |
| artifact | artefacto generado |
| continuous integration | integración continua |
| continuous delivery | entrega continua |
| continuous deployment | despliegue continuo |
| deployment | despliegue |
| rollback | reversión a una versión anterior |
| test environment | entorno de pruebas |
| staging environment | entorno previo a producción |
| production environment | entorno de producción |

Continuous delivery y continuous deployment no son idénticos: en entrega continua puede existir una aprobación manual antes del despliegue a producción; en despliegue continuo, los cambios que satisfacen las condiciones acordadas se despliegan automáticamente. Las implementaciones dependen del equipo.

### Estados y comunicación del CI

| Inglés | Español |
| --- | --- |
| The workflow is queued. | El flujo está en cola. |
| The build is in progress. | La compilación está en ejecución. |
| The CI checks passed. | Las verificaciones de CI pasaron. |
| The job failed during the test step. | El trabajo falló durante el paso de pruebas. |
| The run was canceled. | La ejecución fue cancelada. |
| The pull request is ready for review. | El PR está listo para revisión. |
| The changes were merged into the main branch. | Los cambios se fusionaron en la rama principal. |
| The deployment has not been verified. | No se ha verificado el despliegue. |

Un CI exitoso no demuestra automáticamente que se realizó un despliegue ni que todas las funcionalidades están correctas. Describe qué comprobaciones pasaron y cuáles todavía están pendientes.

## Metrics and test reports — Métricas e informes

| Inglés | Español |
| --- | --- |
| executed tests | pruebas ejecutadas |
| passed tests | pruebas exitosas |
| failed tests | pruebas fallidas |
| blocked tests | pruebas bloqueadas |
| pass rate | tasa de aprobación de pruebas |
| execution time | tiempo de ejecución |
| requirement coverage | cobertura de requisitos |
| regression duration | duración de la regresión |
| automation coverage | cobertura de automatización |
| defect trend | tendencia de defectos |

Ejemplo ficticio: una ejecución contiene 100 casos planificados, 90 ejecutados, 85 exitosos, 5 fallidos y 10 no ejecutados. Si se define la tasa de aprobación como exitosos entre ejecutados, es 85/90, aproximadamente 94.4%. Si se utiliza otro denominador, el resultado cambia. Documenta siempre la definición y el alcance.

| Inglés | Español |
| --- | --- |
| We executed 90 of 100 planned tests. | Ejecutamos 90 de 100 pruebas planificadas. |
| Eighty-five tests passed and five failed. | Ochenta y cinco pruebas pasaron y cinco fallaron. |
| Ten tests have not been executed yet. | Diez pruebas todavía no se han ejecutado. |
| The pass rate among executed tests was approximately 94.4 percent. | La tasa de aprobación entre pruebas ejecutadas fue aproximadamente 94.4 %. |
| These results apply to the tested scope. | Estos resultados corresponden al alcance evaluado. |

No utilices una métrica aislada como garantía de calidad. Una reducción de duración necesita una base de comparación y condiciones suficientemente comparables. Los ejemplos no representan resultados reales del estudiante.

## Professional communication — Reuniones y colaboración

### Daily stand-up

<div className="learning-example">

**Yesterday:** I executed the smoke tests and reported a validation issue.

**Today:** I'm going to review the acceptance criteria and update the automated scenarios.

**Blocker:** I'm waiting for access to the test environment. Could someone confirm when it will be available?

</div>

Traducción: Ayer ejecuté las pruebas de humo y reporté una incidencia de validación. Hoy revisaré los criterios y actualizaré los escenarios automatizados. Estoy esperando acceso al entorno; solicito confirmar su disponibilidad.

Yesterday favorece el pasado simple, Today permite expresar actividad actual o planes y Blocker comunica una dependencia sin atribuir responsabilidades innecesariamente. No todas las reuniones diarias usan este formato exacto.

### Reuniones de requisitos y revisión técnica

| Inglés | Español |
| --- | --- |
| Could we clarify the expected behavior? | ¿Podríamos aclarar el comportamiento esperado? |
| I have a question about this acceptance criterion. | Tengo una pregunta sobre este criterio de aceptación. |
| I found an edge case that we haven't discussed. | Encontré un caso límite que no hemos discutido. |
| Could you walk me through the workflow? | ¿Podrías explicarme el flujo paso a paso? |
| I agree with that approach. | Estoy de acuerdo con ese enfoque. |
| I see your point, but I have a concern. | Entiendo tu punto, pero tengo una inquietud. |
| We should document the agreed behavior. | Deberíamos documentar el comportamiento acordado. |
| Let me confirm the result before closing the issue. | Permíteme confirmar el resultado antes de cerrar la incidencia. |
| I'll share an update after the execution. | Compartiré una actualización después de la ejecución. |

### Solicitud de revisión de un PR

<div className="learning-example">

Hi team,

I've updated the automated tests for the form validation scenarios. The changes include reusable locators and clearer assertions. The available CI checks passed.

Could you review the pull request and let me know if any additional scenarios are required?

Thanks.

</div>

Traducción: Se informa de una actualización ficticia de pruebas automatizadas, localizadores reutilizables y aserciones más claras. Se comunica que las verificaciones disponibles pasaron y se solicita revisión. Utiliza pasado o presente perfecto según el contexto, y no declares un CI exitoso sin comprobarlo.

## Grammar for QA — Gramática en contexto profesional

### Presente, pasado y futuro

| Tiempo o estructura | Ejemplo | Español |
| --- | --- | --- |
| present simple | The system displays a message. | El sistema muestra un mensaje. |
| present continuous | I'm running the regression tests. | Estoy ejecutando las pruebas de regresión. |
| past simple | The test failed yesterday. | La prueba falló ayer. |
| present perfect | We've completed the smoke tests. | Hemos completado las pruebas de humo. |
| future with will | I'll retest the fix tomorrow. | Volveré a probar la corrección mañana. |
| going to | We're going to update the test suite. | Vamos a actualizar la suite. |

No utilices present perfect con yesterday como marcador de un tiempo pasado terminado en el modelo estándar. Repasa las lecciones de <Link to="/verb-tenses">tiempos verbales</Link>.

### Active and passive voice — Voz activa y pasiva

| Activa | Pasiva |
| --- | --- |
| The developer fixed the bug. | The bug was fixed. |
| The system validates the input. | The input is validated. |
| The team has deployed the build. | The build has been deployed. |
| The tester will execute the suite. | The suite will be executed. |

La pasiva utiliza be y un participio pasado. Permite destacar el elemento que recibe la acción. No se debe interpretar que The bug was fixed implica que QA confirmó la corrección.

### Observation, expectation and hypothesis

| Categoría | Ejemplo | Español |
| --- | --- | --- |
| Observación | The application returned an empty response. | La aplicación devolvió una respuesta vacía. |
| Requisito | The response must contain the required fields. | La respuesta debe contener los campos requeridos. |
| Hipótesis | The issue might be related to the database. | La incidencia podría estar relacionada con la base de datos. |
| Recomendación | We should review the server logs. | Deberíamos revisar los registros del servidor. |
| Pregunta | Could you confirm whether the record exists? | ¿Podrías confirmar si existe el registro? |

Distingue must de might. Must en un requisito expresa obligación según la convención acordada; might expresa posibilidad. No utilices una hipótesis como causa confirmada.

## Job interviews — Entrevistas de trabajo

| Pregunta | Respuesta modelo breve |
| --- | --- |
| Could you tell me about yourself? | I'm a QA engineer with experience in manual and automated testing. |
| What tools have you used? | I've worked with test management tools, API clients and browser automation frameworks. |
| How do you design test cases? | I review the requirements, identify risks and define expected results. |
| How do you handle a failed automated test? | I review the evidence and investigate the cause before changing the test. |
| How do you report a defect? | I document the steps, expected and actual results, and relevant evidence. |
| How do you prioritize testing? | I consider business impact, risk and the agreed release scope. |

Estas respuestas son modelos editables, no afirmaciones verificadas sobre tu experiencia. Sustituye herramientas, responsabilidades y métricas por datos reales. Si estás aprendiendo una tecnología, puedes decir I'm currently learning it en lugar de afirmar experiencia que todavía no tienes.

### Estructura para explicar una experiencia

- Situation: Describe brevemente el contexto.
- Task: Explica tu responsabilidad.
- Action: Describe las acciones que realizaste.
- Result: Explica el resultado verificable y sus límites.

<div className="learning-example">

**Situation:** Our team had a repetitive regression workflow.

**Task:** I was responsible for automating selected critical scenarios.

**Action:** I created reusable test components and organized the execution by priority.

**Result:** The team was able to execute the selected scenarios more efficiently.

</div>

El relato es ficticio. Si mencionas un porcentaje de reducción o una cantidad de casos automatizados, utiliza resultados comprobables y explica el alcance de la comparación.

## Pronunciation — Pronunciación técnica

| Inglés | IPA orientativo | Observación |
| --- | --- | --- |
| quality | /ˈkwɑləti/ (US) | Acento inicial. |
| assurance | /əˈʃʊrəns/ | Admite variantes de vocal. |
| issue | /ˈɪʃuː/ | También existen variantes con /s/. |
| requirement | /rɪˈkwaɪərmənt/ | Acento en quire. |
| verify | /ˈvɛrəfaɪ/ | Acento inicial. |
| validate | /ˈvælədeɪt/ | Acento inicial. |
| execute | /ˈɛksəkjuːt/ | Sonido /ks/. |
| automation | /ˌɔtəˈmeɪʃən/ (modelo US) | Acento principal en ma. |
| assertion | /əˈsɜrʃən/ (US) | Acento en ser. |
| database | /ˈdeɪtəbeɪs/ | Data admite variantes regionales. |
| request | /rɪˈkwɛst/ | Grupo final /st/. |
| response | /rɪˈspɑns/ (US) | Acento final. |
| deploy | /dɪˈplɔɪ/ | Acento final. |
| regression | /rɪˈɡrɛʃən/ | Acento en gre. |
| evidence | /ˈɛvədəns/ | Normalmente incontable. |
| environment | /ɪnˈvaɪrənmənt/ | Acento en vi. |

QA suele pronunciarse letra por letra: Q-A. API, CI, UI y SQL también pueden pronunciarse por letras; SQL admite además la pronunciación sequel. Escucha modelos en el [laboratorio de pronunciación](../practice/pronunciacion.mdx). Las transcripciones son orientativas y no sustituyen la práctica oral.

## Common mistakes — Errores frecuentes

| Error o confusión | Alternativa | Motivo |
| --- | --- | --- |
| The test is pass. | The test passed. / The test has passed. | Verbo y tiempo adecuados. |
| The test was fail. | The test failed. | Pasado simple. |
| I executed the tests yesterday and I have found a bug yesterday. | I executed the tests and found a bug yesterday. | Tiempo pasado terminado. |
| We need more evidences. | We need more evidence. | Evidence suele ser incontable. |
| I made a test case. (modelo profesional habitual) | I wrote a test case. | Colocación. |
| I did a bug report. | I wrote a bug report. | Colocación. |
| The system don't validate the field. | The system doesn't validate the field. | Tercera persona. |
| Does the system validates the input? | Does the system validate the input? | Forma base después de does. |
| The button is enable. | The button is enabled. | Estado con participio/adjetivo. |
| The message is not showed. | The message is not shown. | Participio irregular. |
| Click in the button. | Click the button. / Click on the button. | Colocación. |
| We are agree. | We agree. | Agree es verbo. |
| I have a doubt about the requirement. | I have a question about the requirement. | Solicitud de aclaración más natural. |
| Can you explain me the workflow? | Can you explain the workflow to me? | Destinatario con to. |
| We have to investigate about the issue. | We have to investigate the issue. | Objeto directo. |
| I assisted the meeting. (asistí) | I attended the meeting. | Falso amigo. |
| The bug was fixed, so everything works. | The fix was deployed; the relevant tests still need to be executed. | Evitar conclusiones no sustentadas. |
| The API returned 200, so the feature is correct. | The API returned 200; we still need to verify the expected data. | Separar estado y resultado de negocio. |

Las alternativas corresponden a los sentidos indicados. En un reporte técnico, el contexto y la precisión de la observación son tan importantes como la gramática.

## Practice — Práctica ampliada

1. Explica la diferencia entre QA, testing y test automation.
2. Traduce requirement, acceptance criteria y test coverage.
3. Distingue defect, failure e issue.
4. Traduce: ¿Cuál es el comportamiento esperado?
5. Traduce: ¿Este campo es obligatorio?
6. Traduce: ¿Qué ocurre si falta el valor?
7. Traduce precondition, test data y expected result.
8. Escribe un paso de prueba para abrir un formulario.
9. Escribe un paso para dejar vacío un campo.
10. Traduce: La aplicación muestra un mensaje de validación.
11. Traduce: La prueba pasó.
12. Traduce: La prueba falló ayer.
13. Traduce: La prueba está bloqueada.
14. Distingue regression testing y confirmation testing.
15. Traduce pasos para reproducir y resultado real.
16. Traduce: No pude reproducir la incidencia.
17. Traduce: Necesitamos más evidencia.
18. Traduce: La causa raíz no ha sido confirmada.
19. Distingue severity y priority.
20. Traduce: El botón está deshabilitado.
21. Traduce: Selecciona una opción del desplegable.
22. Traduce: Revisa el contenido de la tabla.
23. Traduce locator, assertion y test runner.
24. Traduce: La prueba pasó en el reintento.
25. Explica por qué un reintento exitoso no identifica la causa del fallo.
26. Traduce request, response y status code.
27. Distingue authentication y authorization.
28. Traduce: La respuesta contiene un valor inesperado.
29. Traduce: Compara el valor almacenado con el esperado.
30. Traduce branch, pull request y merge conflict.
31. Traduce: Las verificaciones de CI pasaron.
32. Traduce: El despliegue no ha sido verificado.
33. Transforma The developer fixed the bug a voz pasiva.
34. Traduce: La incidencia podría estar relacionada con la configuración.
35. Corrige: Does the system validates the input?
36. Corrige: I assisted the meeting yesterday.
37. Redacta un reporte ficticio con título, pasos, esperado, observado y evidencia.
38. Redacta una actualización diaria de tres partes: ayer, hoy y bloqueo.
39. Explica en tres frases un ejemplo ficticio de automatización, sin atribuirte métricas reales.
40. Redacta una respuesta de entrevista sobre cómo investigas una prueba fallida.

<details>
<summary>Mostrar respuestas</summary>

1. QA aporta confianza en la calidad; testing evalúa el producto y proporciona información; test automation utiliza herramientas para ejecutar o apoyar actividades de pruebas.
2. Requisito, criterios de aceptación y cobertura de pruebas.
3. Defect: defecto; failure: comportamiento que incumple lo esperado; issue: incidencia o asunto.
4. What is the expected behavior?
5. Is this field required?
6. What happens if the value is missing?
7. Precondición, datos de prueba, resultado esperado.
8. Open the form.
9. Leave the field empty.
10. The application displays a validation message.
11. The test passed.
12. The test failed yesterday.
13. The test is blocked.
14. Regresión busca efectos adversos de cambios; confirmación evalúa una corrección concreta.
15. Steps to reproduce, actual result.
16. I could not reproduce the issue.
17. We need more evidence.
18. The root cause has not been confirmed.
19. Severity suele describir impacto; priority, orden o urgencia de atención según el equipo.
20. The button is disabled.
21. Select an option from the dropdown.
22. Check the table contents.
23. Localizador, aserción, ejecutor de pruebas.
24. The test passed on retry.
25. El resultado puede cambiar por producto, automatización, datos o entorno. Se necesita evidencia para identificar la causa.
26. Solicitud, respuesta y código de estado.
27. Authentication comprueba identidad; authorization determina permisos.
28. The response contains an unexpected value.
29. Compare the stored value with the expected value.
30. Rama, solicitud de integración de cambios, conflicto de fusión.
31. The CI checks passed.
32. The deployment has not been verified.
33. The bug was fixed by the developer. / The bug was fixed.
34. The issue might be related to the configuration.
35. Does the system validate the input?
36. I attended the meeting yesterday.
37. Ejemplo: Missing validation message. Open the form, leave the required field empty and click Save. Expected: A validation message appears. Observed: No message appears. Evidence: Relevant screenshot, if available.
38. Ejemplo: Yesterday, I ran the smoke suite. Today, I'll review the failed tests. I'm waiting for access to the QA environment.
39. Ejemplo ficticio: The team had a repetitive workflow. We automated selected scenarios and created reusable locators. The automated suite supports the regression process.
40. Ejemplo: First, I review the test report and evidence. Then, I check the data and environment. I investigate the cause before changing the test or reporting a defect.

</details>

## Reto oral y escrito — QA communication challenge

Prepara un escenario ficticio de validación de formulario o API. Redacta un caso de prueba, un posible reporte de defecto y una actualización de reunión diaria. Incluye una pregunta indirecta, una hipótesis con might, una obligación con must según el requisito inventado y una descripción en voz pasiva. Después explica oralmente cómo investigarías una prueba fallida y practica cinco preguntas de entrevista.

No compartas datos internos, credenciales, clientes reales ni evidencias confidenciales en herramientas de aprendizaje. Utiliza ejemplos anonimizados o inventados.

## Key takeaways — Resumen

- Aprende vocabulario técnico mediante acciones y frases completas.
- Diferencia objetivos de prueba, modalidades de ejecución y estados.
- Comunica condiciones, resultados y alcance; evita causas no confirmadas.
- Los pasos suelen utilizar imperativos y los resultados describen comportamientos.
- En UI y API, una verificación aislada no demuestra el cumplimiento de todos los requisitos.
- Un CI exitoso, una corrección y un despliegue son estados diferentes.
- Practica reuniones, reportes y entrevistas con experiencias y métricas verificables.
- Prioriza claridad, precisión y comunicación colaborativa.

## Temas relacionados

- <Link to="/present-communication/imperativo">20 · Imperativo</Link>
- <Link to="/pronunciation/pronunciacion-linking">28 · Pronunciación y linking</Link>
- <Link to="/verb-tenses/mapa-tiempos">Mapa de tiempos verbales</Link>
- <Link to="/grammar/connectors">34 · Conectores</Link>
- <Link to="/grammar/sentence-patterns">35 · Sentence patterns</Link>
- <Link to="/grammar/wh-questions">36 · WH Questions</Link>
- <Link to="/grammar/modal-verbs">37 · Modal verbs</Link>
- <Link to="/grammar/terminaciones">39 · Terminaciones</Link>
- <Link to="/vocabulary/46-100-palabras">46 · 100 palabras</Link>
- [48 · Survival phrases](./48-survival-phrases.md)
- <Link to="/vocabulary/jobs-occupations">69 · Jobs and Occupations</Link>

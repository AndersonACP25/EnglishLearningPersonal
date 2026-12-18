# EnglishLearning

Base inicial de documentación educativa con Docusaurus 3 y TypeScript.

## Inicio local
Requiere Node.js 20+ (recomendado 22) y npm.

```bash
npm install
npm run start
```

Abrir http://localhost:3000. Conservar y versionar package-lock.json generado por npm install para que CI funcione.

## Validación

```bash
npm run typecheck
npm run build
npm run serve
```

## Estructura
- docs/: contenido modular.
- src/css/: estilos globales.
- templates/: plantilla de lecciones.
- AGENTS.md: reglas de trabajo para agentes.
- .github/workflows/ci.yml: validación automática (requiere lockfile).

## Estado
Fase 1: scaffold preparado manualmente; instalación y compilación pendientes por falta de acceso al registro npm en el entorno de creación. No se ha migrado el Word ni publicado el sitio. La URL example.com es provisional. Antes de desplegar, decidir si el sitio será público o protegido.

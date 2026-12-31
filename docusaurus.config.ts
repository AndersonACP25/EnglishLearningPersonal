import type {Config} from '@docusaurus/types';
import type {Options, ThemeConfig} from '@docusaurus/preset-classic';
const config: Config = {
  title: 'EnglishLearningPersonal',
  tagline: 'Tu espacio personal para aprender inglés',
  url: 'https://english-learning-personal.vercel.app',
  favicon: 'img/elp-logo.svg',
  baseUrl: '/',
  clientModules: ['./src/client/pwa.ts'],
  headTags: [
    {tagName: 'link', attributes: {rel: 'manifest', href: '/manifest.webmanifest'}},
    {tagName: 'link', attributes: {rel: 'apple-touch-icon', href: '/img/apple-touch-icon.png'}},
    {tagName: 'meta', attributes: {name: 'theme-color', content: '#073b70'}},
  ],
  plugins: ['./plugins/local-search', './plugins/flashcards'],
  onBrokenLinks: 'throw',
  i18n: {defaultLocale: 'es', locales: ['es', 'en'], localeConfigs: {es: {label: 'Español'}, en: {label: 'English'}}},
  presets: [['classic', {docs: {routeBasePath: '/', sidebarPath: './sidebars.ts', showLastUpdateTime: true}, blog: {routeBasePath: 'novedades', blogTitle: 'Novedades de ELP', blogDescription: 'Evolución de EnglishLearningPersonal: nuevas lecciones, herramientas y mejoras.', postsPerPage: 5, blogSidebarTitle: 'Publicaciones recientes', blogSidebarCount: 5, showReadingTime: true, feedOptions: {type: ['rss', 'atom']}}, sitemap: {changefreq: 'weekly', priority: 0.5}, theme: {customCss: './src/css/custom.css'}} satisfies Options]],
  themeConfig: {metadata: [{name: 'keywords', content: 'aprender inglés, gramática inglesa, vocabulario, conjugaciones, pronunciación, ejercicios de inglés'}], image: 'img/elp-social.svg', navbar: {title: 'EnglishLearning', logo: {alt: 'Escudo de EnglishLearningPersonal', src: 'img/elp-logo.svg'}, items: [{type: 'docSidebar', sidebarId: 'learningSidebar', position: 'left', label: 'Lecciones'}, {type: 'dropdown', label: 'Herramientas', position: 'left', items: [{to: '/progreso', label: 'Mi progreso'}, {to: '/cuaderno', label: 'Mi cuaderno'}, {to: '/exportar', label: 'Exportar lecciones'}, {to: '/traductor', label: 'Traductor'}, {to: '/pronunciacion-audio', label: 'Pronunciación'}, {to: '/conjugaciones', label: 'Conjugaciones'}, {to: '/flashcards', label: 'Flashcards'}, {to: '/ejercicios', label: 'Ejercicios'}, {to: '/examenes', label: 'Exámenes por bloque'}, {to: '/offline', label: 'Contenido offline'}]}, {to: '/tags', label: 'Etiquetas', position: 'left'}, {type: 'dropdown', label: 'Proyecto', position: 'left', items: [{to: '/acerca', label: 'Acerca del proyecto'}, {to: '/novedades', label: 'Novedades'}]}, {to: '/favoritos', label: 'Favoritos', position: 'right'}, {to: '/buscar', label: 'Buscar', position: 'right'}, {type: 'localeDropdown', position: 'right'}]}, colorMode: {respectPrefersColorScheme: true}, footer: {style: 'dark', logo: {alt: 'ELP', src: 'img/elp-logo.svg', width: 56, height: 56}, links: [{title: 'Aprende', items: [{label: 'Inicio', to: '/'}, {label: 'Guía de estudio', to: '/study-guide'}, {label: 'Buscar lecciones', to: '/buscar'}, {label: 'Etiquetas', to: '/tags'}, {label: 'Recursos', to: '/resources'}]}, {title: 'Practica', items: [{label: 'Traductor', to: '/traductor'}, {label: 'Pronunciación', to: '/pronunciacion-audio'}, {label: 'Conjugaciones', to: '/conjugaciones'}, {label: 'Flashcards', to: '/flashcards'}, {label: 'Ejercicios', to: '/ejercicios'}, {label: 'Contenido offline', to: '/offline'}]}, {title: 'Proyecto y biblioteca', items: [{label: 'Favoritos', to: '/favoritos'}, {label: 'Acerca del proyecto', to: '/acerca'}, {label: 'Novedades', to: '/novedades'}, {label: 'Proyecto en GitHub', href: 'https://github.com/AndersonACP25/EnglishLearningPersonal'}]}], copyright: '© 2026 EnglishLearningPersonal · Creado por Anderson Castillo · Aprende a tu ritmo.'}} satisfies ThemeConfig,
};
export default config;

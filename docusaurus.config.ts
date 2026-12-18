import type {Config} from '@docusaurus/types';
import type {Options, ThemeConfig} from '@docusaurus/preset-classic';
const config: Config = {
  title: 'EnglishLearning',
  tagline: 'Tu espacio personal para aprender inglés',
  url: 'https://example.com', // Sustituir por la URL real antes del despliegue.
  baseUrl: '/',
  onBrokenLinks: 'throw',
  i18n: {defaultLocale: 'es', locales: ['es']},
  presets: [['classic', {docs: {routeBasePath: '/', sidebarPath: './sidebars.ts'}, blog: false, theme: {customCss: './src/css/custom.css'}} satisfies Options]],
  themeConfig: {navbar: {title: 'EnglishLearning', items: [{type: 'docSidebar', sidebarId: 'learningSidebar', position: 'left', label: 'Lecciones'}]}, colorMode: {respectPrefersColorScheme: true}, footer: {style: 'dark', copyright: 'EnglishLearning · Aprendizaje personal'}} satisfies ThemeConfig,
};
export default config;

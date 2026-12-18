import type {Config} from '@docusaurus/types';
import type {Options, ThemeConfig} from '@docusaurus/preset-classic';
const config: Config = {
  title: 'EnglishLearningPersonal',
  tagline: 'Tu espacio personal para aprender inglés',
  url: 'https://english-learning-personal.vercel.app',
  favicon: 'img/elp-logo.svg',
  baseUrl: '/',
  onBrokenLinks: 'throw',
  i18n: {defaultLocale: 'es', locales: ['es']},
  presets: [['classic', {docs: {routeBasePath: '/', sidebarPath: './sidebars.ts'}, blog: false, theme: {customCss: './src/css/custom.css'}} satisfies Options]],
  themeConfig: {image: 'img/elp-social.svg', navbar: {title: 'EnglishLearning', logo: {alt: 'Escudo de EnglishLearningPersonal', src: 'img/elp-logo.svg'}, items: [{type: 'docSidebar', sidebarId: 'learningSidebar', position: 'left', label: 'Lecciones'}]}, colorMode: {respectPrefersColorScheme: true}, footer: {style: 'dark', copyright: 'EnglishLearningPersonal · Aprendizaje personal'}} satisfies ThemeConfig,
};
export default config;

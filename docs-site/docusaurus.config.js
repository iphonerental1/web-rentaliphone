// @ts-check
import {themes as prismThemes} from 'prism-react-renderer';

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: 'Web Rental iPhone',
  tagline: 'Dokumentasi & Panduan DevOps Monorepo',
  favicon: 'img/favicon.ico',

  url: 'http://localhost:3000',
  baseUrl: '/',

  onBrokenLinks: 'warn',
  onBrokenMarkdownLinks: 'warn',

  i18n: {
    defaultLocale: 'id',
    locales: ['id'],
  },

  presets: [
    [
      'classic',
      /** @type {import('@docusaurus/preset-classic').Options} */
      ({
        docs: {
          sidebarPath: './sidebars.js',
        },
        blog: {
          showReadingTime: true,
        },
        theme: {
          customCss: './src/css/custom.css',
        },
      }),
    ],
  ],

  themeConfig:
    /** @type {import('@docusaurus/preset-classic').ThemeConfig} */
    ({
      colorMode: {
        defaultMode: 'dark',
        respectPrefersColorScheme: true,
      },
navbar: {
        title: 'Web Rental iPhone',
        logo: {
          alt: 'Logo Web Rental iPhone',
          src: 'img/logo.svg',
          width: 24,
          height: 24,
        },
        items: [
          {
            type: 'docSidebar',
            sidebarId: 'tutorialSidebar',
            position: 'left',
            label: 'Tutorial',
          },
          {
            to: '/blog',
            label: 'Blog',
            position: 'left',
          },
          {
            href: 'https://github.com', // Ganti dengan URL repo GitHub proyekmu
            label: 'GitHub',
            position: 'right',
          },
        ],
      },
      footer: {
        style: 'dark',
        links: [
          {
            title: 'Dokumentasi Tim',
            items: [
              { label: 'Pengantar & Arsitektur', to: '/docs/intro' },
              { label: 'Panduan Deployment', to: '/docs/deployment' },
            ],
          },
          {
            title: 'Divisi Engineering',
            items: [
              { label: 'UI/UX & Frontend', to: '/docs/ui-ux/design-system' },
              { label: 'Backend & Database', to: '/docs/backend/design-system' },
              { label: 'QA / Tester', to: '/docs/tester/design-system' },
            ],
          },
        ],
        copyright: `Copyright © ${new Date().getFullYear()} Web Rental iPhone — Tim DevOps & Engineering.`,
      },
      prism: {
        theme: prismThemes.github,
        darkTheme: prismThemes.dracula,
      },
    }),
};

export default config;
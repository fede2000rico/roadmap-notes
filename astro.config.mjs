// @ts-check
import starlight from '@astrojs/starlight';
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
  site: 'https://fede2000rico.github.io',
  base: '/roadmap-notes',
  integrations: [
    starlight({
      title: 'Data & Systems Upskilling',
      description:
        'Knowledge base e roadmap di upskilling da Data Engineer industriale verso Software Engineer III (L4) e sistemi distribuiti.',
      customCss: ['./src/styles/custom.css'],
      social: [
        {
          icon: 'github',
          label: 'GitHub',
          href: 'https://github.com/fede2000rico/roadmap-notes',
        },
      ],
      head: [
        {
          tag: 'script',
          content: `(() => {
            if (!localStorage.getItem('starlight-theme')) {
              localStorage.setItem('starlight-theme', 'dark');
              document.documentElement.dataset.theme = 'dark';
            }
          })();`,
        },
      ],
      sidebar: [
        {
          label: 'Panoramica',
          items: [
            { label: 'Chi sono & Roadmap', slug: 'index' },
            { label: 'Lista Argomenti & Topic', slug: 'topics' },
          ],
        },
        {
          label: 'Percorso di Studio',
          items: [
            {
              label: 'IBM Data Engineer & Fondamenta',
              slug: 'roadmap/ibm-and-foundations',
              badge: { text: 'Priorità', variant: 'tip' },
            },
            {
              label: 'DSA, Concorrenza & DDIA',
              slug: 'roadmap/dsa-and-systems',
            },
            {
              label: 'Macro-Progetti Portfolio',
              slug: 'roadmap/macro-projects',
            },
          ],
        },
        {
          label: 'DSA & Algoritmi',
          items: [{ autogenerate: { directory: 'dsa' } }],
        },
        {
          label: 'DDIA & Sistemi Distribuiti',
          items: [{ autogenerate: { directory: 'ddia' } }],
        },
        {
          label: 'Casi Studio (Deep Dive)',
          items: [{ autogenerate: { directory: 'system-design' } }],
        },
        {
          label: 'Macro-Progetti & RFC',
          items: [{ autogenerate: { directory: 'projects' } }],
        },
      ],
    }),
  ],
});

// @ts-check
import starlight from '@astrojs/starlight';
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
  site: 'https://fede2000rico.github.io',
  base: '/roadmap-notes',
  integrations: [
    starlight({
      title: 'Zurich SWE & ML Infra Roadmap',
      description:
        '16-week career roadmap & technical knowledge base targeting Google SWE III (L4) and Apple Search/ML Infrastructure in Zurich.',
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
          label: 'Start Here',
          items: [
            { label: 'Overview', slug: 'index' },
            { label: 'Weekly Routine', slug: 'routine' },
          ],
        },
        {
          label: '16-Week Roadmap',
          items: [{ autogenerate: { directory: 'roadmap' } }],
        },
        {
          label: 'DSA & Algorithms',
          items: [{ autogenerate: { directory: 'dsa' } }],
        },
        {
          label: 'DDIA Summaries',
          items: [{ autogenerate: { directory: 'ddia' } }],
        },
        {
          label: 'System Design',
          items: [{ autogenerate: { directory: 'system-design' } }],
        },
        {
          label: 'Projects & RFCs',
          items: [{ autogenerate: { directory: 'projects' } }],
        },
      ],
    }),
  ],
});

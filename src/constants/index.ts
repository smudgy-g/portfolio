import Github from '../assets/github.svg';
import Linkedin from '../assets/linkedin.svg';
export const links = [
    { label: 'CV', to: '/cv' },
    { label: 'projects', to: '/projects' },
    { label: 'books', to: '/books' },
    { label: 'about', to: '/' },
];

export const socials = [
    {
        label: 'GitHub',
        to: 'https://github.com/smudgy-g',
        target: '_blank',
        icon: Github,
    },
    {
        label: 'LinkedIn',
        to: 'https://www.linkedin.com/in/adam-james-griffiths/',
        target: '_blank',
        icon: Linkedin,
    },
];

export const skills = {
    'Ways of working': 'Technical leadership, System design, End-to-end product ownership, Working with founders and non-technical stakeholders, Remote and distributed teams, Incident response',
    'Languages and frontend': 'TypeScript, JavaScript, Vue 3, Nuxt 4, React, Next.js, SvelteKit, Tailwind CSS, Nuxt UI, Storybook, i18n, HTML/CSS, Python',
    'Backend and data': 'Node.js, SQL (PostgreSQL), Supabase (Postgres, Auth, RLS, edge functions), PostGIS, Deno, Flask, Koa, REST API design, Database design and migrations',
    'Testing, quality and delivery': 'Vitest, Playwright, Lighthouse, ESLint/Prettier, Sentry, GitHub Actions CI/CD, Vercel, Docker, Linux (bwrap sandboxing, network namespaces), pnpm, git worktrees',
    'AI engineering': 'Agentic coding workflows, Multi-agent review pipelines, Mastra, LLM-assisted lead qualification',
    Integrations: 'Twilio, Resend, PostHog, HubSpot, sevDesk, Agicap, Google/Meta/TikTok conversion APIs',
    'Web, security and compliance': 'Technical SEO (structured data, sitemaps, Search Console), Web security (CSRF, input validation, bot protection), GDPR-compliant analytics and consent',
};

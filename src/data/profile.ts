/**
 * ─────────────────────────────────────────────────────────────
 *  ALL SITE CONTENT LIVES HERE.
 *  Skill levels (1..5) are estimates — adjust them to how you feel about each one.
 * ─────────────────────────────────────────────────────────────
 */

export const profile = {
  name: 'Lfps',
  fullName: 'Luiz Felipe', // shown in the footer / meta author
  handle: 'lfps',
  githubUser: 'LuizFps120hz',
  role: 'Software Development Student',
  location: 'Brazil',
  tagline: 'I build practical software — from desktop apps in Rust to full-stack web — and learn by shipping.',
  typedRoles: ['software development student', 'rust + tauri desktop apps', 'full-stack & mobile', 'linux & self-hosting tinkerer', '3d modeling hobbyist'],
  status: 'Open to remote internships & entry-level roles',
  education: 'Systems Analysis & Development @ Facimp Wyden',
  about: [
    "Hey, I'm Luiz — a Systems Analysis and Development student at Facimp Wyden who learns best by building. I like taking things apart to understand how software and computer systems really work, then putting them back together a little better.",
    'Lately that means a cross-platform desktop launcher in Rust + Tauri, full-stack web and mobile apps with Next.js, Supabase and Expo, Discord bots in TypeScript, and 3D models in Blender and Blockbench. Debian is my daily driver, and I keep a small home lab with Docker, Nginx and Tailscale.',
    "I work hands-on with AI coding agents every day, and right now I'm leveling up in backend, databases, automation and cloud. I'm looking for remote internships and entry-level roles where I can keep learning on real projects — and contribute from day one.",
  ],
  interests: ['Linux & Cybersecurity', 'Backend & Web', 'Desktop apps', 'Automation & AI agents', 'Self-hosting', '3D modeling'],
  motto: 'Hands-on experience is the fastest way to become a better developer.',
};

export type Contact = { label: string; value: string; href: string; icon: 'mail' | 'github' | 'linkedin' | 'discord' | 'x' };

export const contacts: Contact[] = [
  { label: 'github', value: '@LuizFps120hz', href: 'https://github.com/LuizFps120hz', icon: 'github' },
  // Add more when ready, e.g.:
  // { label: 'email', value: 'you@example.com', href: 'mailto:you@example.com', icon: 'mail' },
  // { label: 'linkedin', value: 'in/your-profile', href: 'https://www.linkedin.com/in/your-profile', icon: 'linkedin' },
];

export const skills: { group: string; cmd: string; items: { name: string; level: number }[] }[] = [
  {
    group: 'languages',
    cmd: 'ls ~/skills/languages',
    items: [
      { name: 'Python', level: 3 },
      { name: 'TypeScript', level: 3 },
      { name: 'JavaScript', level: 3 },
      { name: 'Rust', level: 2 },
      { name: 'PHP', level: 2 },
    ],
  },
  {
    group: 'web & mobile',
    cmd: 'ls ~/skills/web',
    items: [
      { name: 'HTML / CSS', level: 3 },
      { name: 'Tailwind CSS', level: 3 },
      { name: 'React', level: 3 },
      { name: 'Next.js', level: 2 },
      { name: 'Astro', level: 2 },
      { name: 'Expo / React Native', level: 2 },
    ],
  },
  {
    group: 'backend & data',
    cmd: 'ls ~/skills/backend',
    items: [
      { name: 'Node.js', level: 3 },
      { name: 'Express.js', level: 2 },
      { name: 'FastAPI / Flask', level: 2 },
      { name: 'PostgreSQL', level: 2 },
      { name: 'Supabase', level: 2 },
      { name: 'MongoDB', level: 2 },
    ],
  },
  {
    group: 'desktop & bots',
    cmd: 'ls ~/skills/desktop',
    items: [
      { name: 'Tauri', level: 2 },
      { name: 'Discord.js', level: 3 },
      { name: 'OAuth / auth flows', level: 2 },
      { name: 'Auto-update & releases', level: 2 },
    ],
  },
  {
    group: 'infra & ci',
    cmd: 'ls ~/skills/infra',
    items: [
      { name: 'Linux / Debian', level: 4 },
      { name: 'Git', level: 3 },
      { name: 'Docker', level: 3 },
      { name: 'GitHub Actions', level: 3 },
      { name: 'Vercel', level: 3 },
      { name: 'Nginx / Tailscale', level: 3 },
    ],
  },
  {
    group: '3d & tooling',
    cmd: 'ls ~/skills/creative',
    items: [
      { name: 'Blender', level: 2 },
      { name: 'Blockbench', level: 3 },
      { name: 'Minecraft modding', level: 3 },
      { name: 'AI agents / MCP', level: 3 },
    ],
  },
];

/** Extra words that scroll in the tech ticker. */
export const ticker = [
  'Python', 'TypeScript', 'Rust', 'Tauri', 'React', 'Next.js', 'Astro', 'Expo', 'Tailwind', 'Node.js', 'FastAPI',
  'PostgreSQL', 'Supabase', 'Debian', 'Docker', 'Nginx', 'Tailscale', 'GitHub Actions', 'Vercel', 'Blender', 'Blockbench', 'MCP',
];

export type Job = { hash: string; date: string; title: string; org: string; desc: string; tags: string[] };

export const experience: Job[] = [
  {
    hash: 'a1f3c9e',
    date: 'in progress',
    title: 'Systems Analysis & Development',
    org: 'Facimp Wyden',
    desc: 'Undergraduate degree covering programming, software engineering, databases and the fundamentals of computing — the theory behind everything I build on the side.',
    tags: ['university', 'software-dev', 'databases'],
  },
  {
    hash: '7b2e0d4',
    date: 'ongoing',
    title: 'Independent Software Projects',
    org: 'Personal',
    desc: 'A desktop launcher shipped as a public beta with signed auto-updates, full-stack web and mobile apps, Discord bots and game tooling. Each project is an excuse to learn a new tool and solve a real problem.',
    tags: ['rust', 'full-stack', 'side-projects'],
  },
  {
    hash: 'c45d8a1',
    date: 'ongoing',
    title: 'Home Lab & Self-hosting',
    org: 'Personal infrastructure',
    desc: 'Running web services and apps across multiple machines at home with Docker, Nginx as a reverse proxy and Tailscale for private access.',
    tags: ['docker', 'nginx', 'networking'],
  },
  {
    hash: '0e9f6b2',
    date: 'side quest',
    title: 'Game Server Administration',
    org: 'Minecraft communities',
    desc: 'Configured and managed Minecraft servers and modpacks — quests, custom menus and 3D models included. My first taste of hosting, performance tuning and keeping things online.',
    tags: ['servers', 'modding', '3d'],
  },
];

export type Project = {
  name: string;
  desc: string;
  tags: string[];
  repo?: string;
  demo?: string;
  stars?: number;
  language?: string;
  featured?: boolean;
  status?: 'in progress' | 'planned' | 'concept' | 'ongoing';
};

/**
 * Hand-picked projects. Public GitHub repos are merged in automatically at build time
 * (see src/lib/github.ts); entries here win when names match.
 */
export const projects: Project[] = [
  {
    name: 'ametista-launcher',
    desc: 'Lightweight launcher for Minecraft: Java Edition with official Microsoft sign-in, curated modpacks and auto-updates. Public beta for Linux and Windows.',
    tags: ['Rust', 'Tauri', 'Desktop'],
    repo: 'https://github.com/LuizFps120hz/ametista-launcher',
    demo: 'https://luizfps120hz.github.io/ametista-launcher/',
    featured: true,
  },
  {
    name: 'wynnbuilder',
    desc: 'Gear optimizer for Wynncraft: searches item combinations, validates skill points and ranks the best builds. Runs entirely in the browser.',
    tags: ['JavaScript', 'Algorithms', 'Game tooling'],
    repo: 'https://github.com/LuizFps120hz/wynnbuilder',
    demo: 'https://luizfps120hz.github.io/wynnbuilder/',
    featured: true,
  },
  {
    name: 'ametista-packs',
    desc: 'Public modpack catalog the Ametista launcher reads from — versioned, curated packs published through the GitHub API.',
    tags: ['JSON', 'Modpacks', 'GitHub API'],
    repo: 'https://github.com/LuizFps120hz/ametista-packs',
  },
  {
    name: 'home-lab',
    desc: 'Self-hosting web services across multiple machines — containers with Docker, Nginx as reverse proxy and private access over Tailscale.',
    tags: ['Docker', 'Nginx', 'Tailscale'],
    status: 'ongoing',
  },
  {
    name: 'portfolio',
    desc: 'This site. Astro + Tailwind, terminal aesthetic, strict CSP and zero trackers — deployed with GitHub Actions.',
    tags: ['Astro', 'Tailwind', 'TypeScript'],
    repo: 'https://github.com/LuizFps120hz/LuizFps120hz.github.io',
    demo: 'https://luizfps120hz.github.io',
  },
];

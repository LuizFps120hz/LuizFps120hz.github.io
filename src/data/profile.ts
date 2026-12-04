/**
 * All site content lives here. Public information only.
 */

export const profile = {
  name: 'Luiz Felipe',
  role: 'Software developer',
  githubUser: 'LuizFps120hz',
  github: 'https://github.com/LuizFps120hz',
  tagline: 'I build software and see it through to release.',
  description:
    'Software developer and Systems Analysis & Development student in Brazil. Desktop apps in Rust, full-stack web, and a habit of shipping.',
  statement:
    "I like taking an idea all the way to something people can install. Right now that's a desktop launcher written in Rust, with signed builds for Linux and Windows that update themselves.",
  now: 'Studying Systems Analysis & Development at Facimp Wyden, and looking for a remote internship or entry-level role.',
};

export type Project = {
  name: string;
  summary: string;
  body: string;
  stack: string;
  status: string;
  image?: { src: string; alt: string; width: number; height: number };
  links: { label: string; href: string }[];
};

export const featured: Project[] = [
  {
    name: 'Ametista',
    summary: 'A Minecraft launcher you install once and stop thinking about.',
    body: "Sign-in goes through Microsoft's official OAuth flow, modpacks come from a curated catalog, and every release is signed so the app updates itself. I wrote the Rust core, the Tauri desktop app and the release pipeline for Linux and Windows.",
    stack: 'Rust, Tauri 2, JavaScript',
    status: 'Public beta',
    image: { src: '/work/ametista.webp', alt: 'Ametista launcher showing a modpack ready to play', width: 959, height: 601 },
    links: [
      { label: 'Download', href: 'https://luizfps120hz.github.io/ametista-launcher/' },
      { label: 'Source', href: 'https://github.com/LuizFps120hz/ametista-launcher' },
    ],
  },
  {
    name: 'Wynnbuilder',
    summary: 'Finds the best gear for a Wynncraft build.',
    body: 'Pick a class, a level and the items you want to keep. The optimizer searches thousands of combinations, checks skill-point requirements and equip order, and ranks what is left. All of it runs in the browser.',
    stack: 'JavaScript, no framework',
    status: 'Open source',
    image: { src: '/work/wynnbuilder.webp', alt: 'Wynnbuilder form for choosing class and gear', width: 1280, height: 800 },
    links: [{ label: 'Source', href: 'https://github.com/LuizFps120hz/wynnbuilder' }],
  },
];

export const more: { name: string; text: string; href: string }[] = [
  { name: 'ametista-packs', text: 'The versioned modpack catalog the launcher reads from.', href: 'https://github.com/LuizFps120hz/ametista-packs' },
  { name: 'This site', text: 'Astro, Three.js and GSAP. Strict content security policy, no trackers.', href: 'https://github.com/LuizFps120hz/LuizFps120hz.github.io' },
];

export const stack: { area: string; items: string }[] = [
  { area: 'Languages', items: 'TypeScript, Python, Rust' },
  { area: 'Web', items: 'React, Next.js, Astro, Tailwind' },
  { area: 'Server', items: 'Node.js, FastAPI, PostgreSQL, Supabase' },
  { area: 'Desktop', items: 'Tauri, OAuth, signed auto-updates' },
  { area: 'Shipping', items: 'Debian, Docker, GitHub Actions, Vercel' },
  { area: '3D', items: 'Blender, Three.js' },
];

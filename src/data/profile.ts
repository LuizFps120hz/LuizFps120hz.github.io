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

/**
 * Contact channels. Leave a value empty to hide it; GitHub is always shown.
 */
export const contacts = {
  email: '', // public address, e.g. hello@example.com
  linkedin: 'https://www.linkedin.com/in/luizfelipe404/', // full profile URL
  discord: 'lfps120hz', // username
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
    name: 'Salon booking',
    summary: 'Bookings and bookkeeping for a small salon, on the phone.',
    body: 'A web app that installs on the phone and replaces the paper notebook: the day\'s appointments, payments, expenses, recurring bills with reminders, and a monthly summary. Accounts and data are protected with row-level security.',
    stack: 'Next.js, TypeScript, Supabase, Vercel',
    status: 'Private',
    links: [],
  },
  {
    name: 'Android app',
    summary: 'A private mobile app that keeps two phones in sync.',
    body: 'Shared calendar, lists and notes that update in real time on both devices. It has home-screen widgets, background notifications and its own in-app updater, so a new version installs without a store.',
    stack: 'React Native, Expo, TypeScript, Supabase',
    status: 'Private',
    links: [],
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

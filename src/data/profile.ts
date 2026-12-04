/**
 * Todo o conteúdo do site fica aqui. Só informação pública.
 */

export const profile = {
  name: 'Luiz Felipe',
  role: 'Desenvolvedor de software',
  githubUser: 'LuizFps120hz',
  github: 'https://github.com/LuizFps120hz',
  tagline: 'Crio software e levo até o lançamento.',
  description:
    'Desenvolvedor de software e estudante de Análise e Desenvolvimento de Sistemas. Apps desktop em Rust, web full-stack e o hábito de colocar as coisas no ar.',
  statement:
    'Gosto de levar uma ideia até virar algo que as pessoas instalam. Hoje isso é um launcher desktop feito em Rust, com versões assinadas para Linux e Windows que se atualizam sozinhas.',
  now: 'Estudo Análise e Desenvolvimento de Sistemas na Facimp Wyden e procuro estágio remoto ou uma primeira vaga como desenvolvedor.',
};

/**
 * Canais de contato. Deixe vazio para esconder; o GitHub sempre aparece.
 */
export const contacts = {
  email: '', // endereço público, ex.: oi@exemplo.com
  linkedin: 'https://www.linkedin.com/in/luizfelipe404/', // URL completa do perfil
  discord: 'lfps120hz', // nome de usuário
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
    summary: 'Um launcher de Minecraft que você instala uma vez e esquece.',
    body: 'O login passa pelo OAuth oficial da Microsoft, os modpacks vêm de um catálogo curado e cada versão sai assinada, então o app se atualiza sozinho. Escrevi o núcleo em Rust, o app desktop em Tauri e todo o processo de lançamento para Linux e Windows.',
    stack: 'Rust, Tauri 2, JavaScript',
    status: 'Beta público',
    image: { src: '/work/ametista.webp', alt: 'Launcher Ametista com um modpack pronto para jogar', width: 959, height: 601 },
    links: [
      { label: 'Baixar', href: 'https://luizfps120hz.github.io/ametista-launcher/' },
      { label: 'Código', href: 'https://github.com/LuizFps120hz/ametista-launcher' },
    ],
  },
  {
    name: 'Agenda de salão',
    summary: 'Agenda e finanças de um salão pequeno, direto no celular.',
    body: 'Um app web que instala no celular e aposenta o caderno: agenda do dia, pagamentos, gastos, contas fixas com lembrete e o resumo do mês. Contas e dados ficam protegidos por regras de acesso no próprio banco.',
    stack: 'Next.js, TypeScript, Supabase, Vercel',
    status: 'Privado',
    links: [],
  },
  {
    name: 'App Android',
    summary: 'Um app privado que mantém dois celulares em sincronia.',
    body: 'Agenda, listas e recados compartilhados que mudam na hora nos dois aparelhos. Tem widgets na tela inicial, notificações em segundo plano e um atualizador próprio, então a versão nova chega sem passar por loja.',
    stack: 'React Native, Expo, TypeScript, Supabase',
    status: 'Privado',
    links: [],
  },
];

export const more: { name: string; text: string; href: string }[] = [
  { name: 'ametista-packs', text: 'O catálogo versionado de modpacks que o launcher consulta.', href: 'https://github.com/LuizFps120hz/ametista-packs' },
  { name: 'Este site', text: 'Astro, Three.js e GSAP. Política de segurança de conteúdo rígida e nenhum rastreador.', href: 'https://github.com/LuizFps120hz/LuizFps120hz.github.io' },
];

export const stack: { area: string; items: string }[] = [
  { area: 'Linguagens', items: 'TypeScript, Python, Rust' },
  { area: 'Web', items: 'React, Next.js, Astro, Tailwind' },
  { area: 'Servidor', items: 'Node.js, FastAPI, PostgreSQL, Supabase' },
  { area: 'Desktop', items: 'Tauri, OAuth, atualização automática assinada' },
  { area: 'Infra e deploy', items: 'Debian, Docker, GitHub Actions, Vercel' },
  { area: '3D', items: 'Blender, Three.js' },
];

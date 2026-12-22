export type FilterType = 'all' | 'platforms' | 'software' | 'websites';

export type ProjectKey = 'rhinos' | 'tradefighters' | 'filipbonat' | 'teamtrainer' | 'restaurantedel' | 'azmoldovan' | 'l2pcontrol' | 'schrattererdbau';

export interface ProjectMeta {
  id: number;
  key: ProjectKey;
  /** Card colour, taken from the project itself */
  color: string;
  /** Second gradient stop */
  colorTo: string;
  /** Card text colour, when white would not be readable */
  darkText?: boolean;
  stack: string[];
  category: FilterType;
  url?: string;
  isLive: boolean;
  gallery: string[];
  /** Part of the screenshot kept in view on narrow cards; centred by default */
  focus?: string;
}

const buildGallery = (folder: string, count: number, startIndex = 1): string[] =>
  Array.from({ length: count }, (_, i) =>
    `/images/${folder}/${String(i + startIndex).padStart(2, '0')}.png`
  );

const rhinosGallery = buildGallery('Rhinos-training', 21);
const teamTrainerGallery = buildGallery('Team-Trainer', 16);
const azMoldovanGallery = buildGallery('Az-Moldovan', 3);
const edelRestaurantGallery = buildGallery('Edel-Restaurant', 9);
const filipBonatGallery = buildGallery('Filip-Bonat', 7);
const l2pControlGallery = buildGallery('L2P-Controll', 6);
const schratterGallery = buildGallery('Schratter', 10);
const tradefightersGallery = buildGallery('Tfc.gg', 17);

export const projectsMeta: ProjectMeta[] = [
  {
    id: 1,
    key: 'rhinos',
    color: '#14502f',
    colorTo: '#2f7d36',
    stack: ['React', 'TypeScript', 'Vite', 'MUI', 'Node.js', 'Express', 'Prisma', 'PostgreSQL'],
    category: 'platforms',
    url: 'https://rhinos-training.at',
    isLive: true,
    gallery: rhinosGallery,
  },
  {
    id: 3,
    key: 'tradefighters',
    color: '#0b5570',
    colorTo: '#0a2748',
    stack: ['Next.js', 'React', 'TypeScript', 'NestJS', 'Prisma', 'Solana', 'Anchor', 'WebSockets'],
    category: 'platforms',
    url: 'https://tradefighters.xyz',
    isLive: true,
    gallery: tradefightersGallery,
  },
  {
    id: 4,
    key: 'filipbonat',
    color: '#1c6b41',
    colorTo: '#358a48',
    stack: ['React', 'TypeScript', 'Vite', 'Bootstrap', 'SCSS', 'AOS'],
    category: 'websites',
    url: 'https://filip-bonat-deploy.vercel.app',
    isLive: true,
    gallery: filipBonatGallery,
  },
  {
    id: 5,
    key: 'teamtrainer',
    color: '#5a35cc',
    colorTo: '#7d4ee6',
    stack: ['React', 'TypeScript', 'Vite', 'MUI', 'Express', 'Prisma', 'PWA', 'Cloudinary'],
    category: 'software',
    isLive: false,
    gallery: teamTrainerGallery,
    focus: '25% 0',
  },
  {
    id: 6,
    key: 'restaurantedel',
    color: '#0f463f',
    colorTo: '#2f6847',
    stack: ['HTML', 'CSS', 'JavaScript', 'Bootstrap'],
    category: 'websites',
    url: 'https://restaurant-edel.at',
    isLive: true,
    gallery: edelRestaurantGallery,
  },
  {
    id: 7,
    key: 'azmoldovan',
    color: '#bd571f',
    colorTo: '#84371a',
    stack: ['WordPress', 'PHP', 'CSS', 'JavaScript'],
    category: 'websites',
    url: 'https://az-moldovan.at',
    isLive: true,
    gallery: azMoldovanGallery,
  },
  {
    id: 8,
    key: 'l2pcontrol',
    color: '#c42c42',
    colorTo: '#5e1029',
    stack: ['React', 'FastAPI', 'PostgreSQL', 'WebSocket', 'Python', 'TanStack Query', 'Tailwind CSS'],
    category: 'software',
    url: 'https://l2p-control-zehr.vercel.app',
    isLive: true,
    gallery: l2pControlGallery,
    focus: '22% 0',
  },
  {
    id: 9,
    key: 'schrattererdbau',
    color: '#fcc033',
    colorTo: '#eda112',
    darkText: true,
    stack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'React', 'Vercel'],
    category: 'websites',
    url: 'https://www.schratter-erdbau.at',
    isLive: true,
    gallery: schratterGallery,
  },
];

export const projectGradient = ({ color, colorTo }: ProjectMeta) =>
  `linear-gradient(140deg, ${color} 30%, ${colorTo})`;

const FILTER_EVENT = 'work-filter';

/** Sets the filter of the Work section from elsewhere on the page. */
export function filterWork(filter: FilterType) {
  window.dispatchEvent(new CustomEvent(FILTER_EVENT, { detail: filter }));
}

export function onFilterWork(listener: (filter: FilterType) => void) {
  const handle = (e: Event) => listener((e as CustomEvent<FilterType>).detail);
  window.addEventListener(FILTER_EVENT, handle);
  return () => window.removeEventListener(FILTER_EVENT, handle);
}

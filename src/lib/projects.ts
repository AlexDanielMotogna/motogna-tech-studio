export type FilterType = 'all' | 'platforms' | 'software' | 'websites';

export type ProjectKey = 'rhinos' | 'ecohousing' | 'tradefighters' | 'filipbonat' | 'teamtrainer' | 'restaurantedel' | 'azmoldovan' | 'l2pcontrol' | 'schrattererdbau';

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
  gallery?: string[];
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
    color: '#14572f',
    colorTo: '#3f8a1f',
    stack: ['React', 'TypeScript', 'Vite', 'MUI', 'Node.js', 'Express', 'Prisma', 'PostgreSQL'],
    category: 'platforms',
    url: 'https://rhinos-training.at',
    isLive: true,
    gallery: rhinosGallery,
  },
  {
    id: 2,
    key: 'ecohousing',
    color: '#3045ff',
    colorTo: '#101532',
    stack: ['React', 'TypeScript', 'Vite', 'MUI', 'Firebase', 'Thirdweb', 'Chart.js', 'Bootstrap'],
    category: 'platforms',
    url: 'https://www.ecohousing-uruguay.com',
    isLive: true,
  },
  {
    id: 3,
    key: 'tradefighters',
    color: '#0d6b68',
    colorTo: '#1b3fa8',
    stack: ['Next.js', 'React', 'TypeScript', 'NestJS', 'Prisma', 'Solana', 'Anchor', 'WebSockets'],
    category: 'platforms',
    url: 'https://tradefighters.xyz',
    isLive: true,
    gallery: tradefightersGallery,
  },
  {
    id: 4,
    key: 'filipbonat',
    color: '#2fce7c',
    colorTo: '#8be35a',
    darkText: true,
    stack: ['React', 'TypeScript', 'Vite', 'Bootstrap', 'SCSS', 'AOS'],
    category: 'websites',
    url: 'https://filip-bonat-deploy.vercel.app',
    isLive: true,
    gallery: filipBonatGallery,
  },
  {
    id: 5,
    key: 'teamtrainer',
    color: '#6b45f5',
    colorTo: '#c13bd0',
    stack: ['React', 'TypeScript', 'Vite', 'MUI', 'Express', 'Prisma', 'PWA', 'Cloudinary'],
    category: 'software',
    isLive: false,
    gallery: teamTrainerGallery,
  },
  {
    id: 6,
    key: 'restaurantedel',
    color: '#0f4a40',
    colorTo: '#8a6a1f',
    stack: ['HTML', 'CSS', 'JavaScript', 'Bootstrap'],
    category: 'websites',
    url: 'https://restaurant-edel.at',
    isLive: true,
    gallery: edelRestaurantGallery,
  },
  {
    id: 7,
    key: 'azmoldovan',
    color: '#b85c1e',
    colorTo: '#8e2348',
    stack: ['WordPress', 'PHP', 'CSS', 'JavaScript'],
    category: 'websites',
    url: 'https://az-moldovan.at',
    isLive: true,
    gallery: azMoldovanGallery,
  },
  {
    id: 8,
    key: 'l2pcontrol',
    color: '#c21f30',
    colorTo: '#5a1a86',
    stack: ['React', 'FastAPI', 'PostgreSQL', 'WebSocket', 'Python', 'TanStack Query', 'Tailwind CSS'],
    category: 'software',
    url: 'https://l2p-control-zehr.vercel.app',
    isLive: true,
    gallery: l2pControlGallery,
  },
  {
    id: 9,
    key: 'schrattererdbau',
    color: '#f6b21b',
    colorTo: '#ff8a3d',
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

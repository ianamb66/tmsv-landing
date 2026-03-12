import type { LucideIcon } from 'lucide-react';
import {
  Activity,
  Award,
  Baby,
  Briefcase,
  Coffee,
  Dumbbell,
  Flag,
  Map as MapIcon,
  Mic,
  Monitor,
  Shield,
  Shirt,
  Smartphone,
  Target,
  Ticket,
  Users,
} from 'lucide-react';

import { IMAGES } from './images';

export type InventoryItem = {
  id: string;
  title: string;
  category: string;
  icon: LucideIcon;
  imgSrc: string;
  description: string;
  specs: string[];
  renders: { title: string; img: string }[];
};

export type Experience = {
  id: string;
  title: string;
  icon: LucideIcon;
  img: string;
  whyIsGood: string;
  sectors: string[];
  levels: string[];
};

export type Level = {
  id: string;
  name: string;
  tag?: string;
  price: string;
  coverage: string;
  states: string;
  summary: string;
  borderColor: string;
  iconColor: string;
  icon: LucideIcon;
  benefits: string[];
};

export const HERO = {
  badge1: 'Plataforma Comercial 2026',
  badge2: 'Cruz Roja Mexicana',
  titleTop: 'Todo México',
  titleAccent: 'Salvando Vidas 2026',
  subtitle:
    'La plataforma nacional de patrocinio con mayor alcance simultáneo en México. Una oportunidad única para conectar tu marca con miles de familias, corredores y comunidades en todo el país.',
  heroImg: IMAGES.hero,
};

export const inventoryData: InventoryItem[] = [
  {
    id: 'playera',
    title: 'Playera Oficial y de Niño',
    category: 'Activo Físico',
    icon: Shirt,
    imgSrc: IMAGES.inventory.playera,
    description:
      'La prenda más codiciada del evento. Los corredores la usan no solo el día de la carrera, sino durante sus entrenamientos todo el año, convirtiéndola en un espectacular andante de altísima durabilidad y exposición continua en parques y gimnasios.',
    specs: [
      'Presencia en espalda',
      'Línea de logo según nivel (1 a 4)',
      'Impresión en serigrafía o sublimado',
      'Distribución de +60,000 unidades',
    ],
    renders: [
      { title: 'Render Frente (Diseño Oficial)', img: IMAGES.inventoryRenders.playera_frente },
      { title: 'Render Espalda (Colocación de Logos)', img: IMAGES.inventoryRenders.playera_espalda },
    ],
  },
  {
    id: 'kitbag',
    title: 'Kit Bag de Corredor',
    category: 'Activo Físico',
    icon: Briefcase,
    imgSrc: IMAGES.inventory.kitbag,
    description:
      'La bolsa ecológica que todo participante recibe en la entrega de kits. Al ser reutilizable, se convierte en un artículo de uso diario para ir al supermercado, cargar zapatos o artículos personales, garantizando miles de impresiones post-evento.',
    specs: [
      'Material ecológico reciclable',
      'Logos impresos a 1 tinta (según diseño)',
      'Entregado en la Expo Deportiva',
      'Alta tasa de reutilización (85%)',
    ],
    renders: [
      { title: 'Mockup Kit Bag - Cara Principal', img: IMAGES.inventoryRenders.kitbag_cara },
      { title: 'Mockup Kit Bag - Área de Patrocinadores', img: IMAGES.inventoryRenders.kitbag_patro },
    ],
  },
  {
    id: 'arco',
    title: 'Arco Salida / Meta y Vallas',
    category: 'Activo Físico',
    icon: Flag,
    imgSrc: IMAGES.inventory.arco,
    description:
      'El punto más fotografiado de cualquier carrera. Tu marca aparecerá en el momento cúspide del esfuerzo de cada participante, asegurando presencia en casi el 100% de las fotografías de llegada a meta y coberturas de prensa.',
    specs: [
      'Arco monumental de 10x4 metros',
      'Presencia en faldones laterales',
      'Vallas de contención en los últimos 200m',
      'Zona de máxima aglomeración y cámaras',
    ],
    renders: [
      { title: 'Render Arco Monumental', img: IMAGES.inventoryRenders.arco_render },
      { title: 'Distribución Vallas Perimetrales', img: IMAGES.inventoryRenders.arco_vallas },
    ],
  },
  {
    id: 'digital',
    title: 'Galería y Diploma Digital',
    category: 'Activo Digital',
    icon: Smartphone,
    imgSrc: IMAGES.inventory.digital,
    description:
      'El activo con mayor factor de viralización. Los corredores buscan ansiosamente su tiempo y sus fotos para compartirlas en redes sociales (Instagram/Facebook), llevando el logotipo de tu marca a las audiencias extendidas de cada participante.',
    specs: [
      'Logo en marco de las fotografías',
      'Logo en diploma digital descargable',
      'CTA (Botón) clickable hacia tu sitio',
      'CTR superior al 12%',
    ],
    renders: [
      { title: 'Placeholder Diploma Digital', img: IMAGES.inventoryRenders.diploma },
      { title: 'Marco Fotográfico RRSS', img: IMAGES.inventoryRenders.marco_rrss },
    ],
  },
  {
    id: 'lounge',
    title: 'Zonas de Activación y Lounge',
    category: 'Experiencia',
    icon: Activity,
    imgSrc: IMAGES.inventory.lounge,
    description:
      'El terreno perfecto para el marketing experiencial. Espacios asignados en la zona de recuperación donde tu marca puede interactuar directamente, dar muestras gratis (sampling), crear foto-oportunidades y captar leads en persona.',
    specs: [
      'Espacios de 3x3m a 6x6m',
      'Posibilidad de montar stands personalizados',
      'Interacción con 60,000+ asistentes',
      'Alto impacto experiencial',
    ],
    renders: [
      { title: 'Render Carpa Recovery Zone', img: IMAGES.inventoryRenders.recovery_carpa },
      { title: 'Layout de Activación (Stand)', img: IMAGES.inventoryRenders.recovery_layout },
    ],
  },
  {
    id: 'prensa',
    title: 'Conferencia de Prensa Oficial',
    category: 'Medios y RP',
    icon: Mic,
    imgSrc: IMAGES.inventory.prensa,
    description:
      'Visibilidad corporativa ante medios de comunicación nacionales, autoridades y líderes de opinión. Garantiza la presencia de tu marca en periódicos, noticieros de TV y portales de noticias deportivas y sociales.',
    specs: [
      'Logo en el Back de Prensa (Step & Repeat)',
      'Menciones durante el discurso (Nivel Presenting)',
      'Derecho a entregar vocería o materiales de prensa',
      'Impacto en Earned Media',
    ],
    renders: [
      { title: 'Mockup Back de Prensa', img: IMAGES.inventoryRenders.prensa_back },
      { title: 'Podium Institucional', img: IMAGES.inventoryRenders.prensa_podium },
    ],
  },
];

export const experiencesData: Experience[] = [
  {
    id: 'warmup',
    title: 'Warm Up Zone',
    icon: Activity,
    img: IMAGES.experiences.warmup,
    whyIsGood:
      'Es el primer punto de contacto físico con los más de 60,000 corredores. Tu marca será vista como la "preparación" y el impulso de energía clave antes del gran reto, generando alta asociación con rendimiento y vitalidad.',
    sectors: ['Nutrición Deportiva', 'Bebidas Energéticas', 'Fitness', 'Salud y Bienestar', 'Aseguradoras'],
    levels: ['presenting', 'aaa'],
  },
  {
    id: 'recovery',
    title: 'Recovery Lounge',
    icon: Coffee,
    img: IMAGES.experiences.recovery,
    whyIsGood:
      'El momento de mayor gratitud emocional. Tras cruzar la meta, los corredores buscan descanso e hidratación. Tu marca se posiciona como "el salvador" y la recompensa, permitiendo sampling de productos en un estado de alta receptividad.',
    sectors: ['FMCG (Snacks/Bebidas)', 'Farmacéuticas', 'Fisioterapia', 'Higiene Personal'],
    levels: ['presenting', 'aaa'],
  },
  {
    id: 'kids',
    title: 'Kids Race',
    icon: Baby,
    img: IMAGES.experiences.kids,
    whyIsGood:
      'El evento más familiar y emotivo del fin de semana. Genera una asociación directa de tu marca con los valores de la familia, la salud infantil y la diversión, logrando lealtad a largo plazo de los padres de familia.',
    sectors: ['Alimentación Infantil', 'Juguetes/Entretenimiento', 'Banca Familiar', 'Educación'],
    levels: ['presenting', 'aaa', 'aa'],
  },
  {
    id: 'training',
    title: 'Entrenamientos Oficiales',
    icon: Dumbbell,
    img: IMAGES.experiences.training,
    whyIsGood:
      'Multiplica la exposición semanas antes del evento. Permite interacción uno a uno en parques y pistas con la comunidad de corredores, ideal para pruebas de producto (shoes, wearables, hidratación).',
    sectors: ['Ropa y Calzado', 'Tecnología/Wearables', 'Retail Deportivo', 'Gimnasios'],
    levels: ['presenting', 'aaa', 'aa', 'regional'],
  },
  {
    id: 'hospitality',
    title: 'Hospitality Lounge',
    icon: Briefcase,
    img: IMAGES.experiences.hospitality,
    whyIsGood:
      'Un activo puramente B2B. Un espacio VIP para atender a tus mejores clientes, directivos o aliados comerciales con catering y comodidades premium, cerrando negocios en un ambiente aspiracional.',
    sectors: ['Automotriz', 'Banca Premium / Wealth Management', 'Inmobiliario', 'Tecnología B2B'],
    levels: ['presenting', 'aaa', 'aa'],
  },
  {
    id: 'startbox',
    title: 'VIP Start Box',
    icon: Ticket,
    img: IMAGES.experiences.startbox,
    whyIsGood:
      'Ultra-exclusividad. Tus invitados salen en la primera fila, frente a todas las cámaras y medios de comunicación. Brinda estatus absoluto y asegura que el logo de tu marca esté en todas las fotos institucionales de la salida.',
    sectors: ['Marcas de Lujo', 'Telecomunicaciones', 'Banca Institucional', 'Aerolíneas'],
    levels: ['presenting'],
  },
  {
    id: 'landing',
    title: 'Landing Co-Branded',
    icon: Monitor,
    img: IMAGES.experiences.landing,
    whyIsGood:
      'Tráfico digital puro. Todos los participantes interactúan con la plataforma web. Un espacio exclusivo asegura derivación de miles de clics calificados hacia tu e-commerce o portal corporativo.',
    sectors: ['E-commerce', 'Servicios Digitales', 'Streaming', 'Agencias de Viajes'],
    levels: ['presenting', 'aaa'],
  },
  {
    id: 'optin',
    title: 'Opt-in Base de Datos',
    icon: Users,
    img: IMAGES.experiences.optin,
    whyIsGood:
      'Lead generation directo. Recibe el contacto (según normativas de privacidad) de los corredores interesados en tus servicios, permitiendo campañas de email marketing o telemarketing post-evento con un ROI exacto.',
    sectors: ['Seguros', 'Servicios Financieros', 'Telecomunicaciones', 'Retail'],
    levels: ['presenting', 'aaa'],
  },
];

export const levelsData: Level[] = [
  {
    id: 'presenting',
    name: 'Presenting',
    tag: 'Exclusivo',
    price: '7 a 8 MDP',
    coverage: 'Nacional',
    states: '32 Estados',
    summary: 'Máxima visibilidad, exclusividad de sector y activos premium garantizados.',
    borderColor: 'border-red-600',
    iconColor: 'text-red-600',
    icon: Target,
    benefits: [
      'Exclusividad total de sector comercial.',
      'Máxima visibilidad en materiales físicos (Línea 1).',
      'Activos digitales exclusivos (Diploma, Galería).',
      'Acceso a VIP Start Box y Naming de Activaciones.',
      'Reporte RSE Premium auditado y 100 cortesías.',
    ],
  },
  {
    id: 'aaa',
    name: 'AAA',
    price: '2 MDP',
    coverage: 'Nacional',
    states: '32 Estados',
    summary: 'Alta presencia nacional y acceso a selección de activos premium.',
    borderColor: 'border-red-500',
    iconColor: 'text-red-500',
    icon: Award,
    benefits: [
      'Exclusividad de categoría de producto.',
      'Presencia nacional destacada (Línea 2).',
      'Acceso preferencial a activaciones premium.',
      'Hospitalidad compartida de alto nivel.',
      'Reporte RSE cuantificable y 50 cortesías.',
    ],
  },
  {
    id: 'aa',
    name: 'AA',
    price: '1 MDP',
    coverage: 'Nacional',
    states: '32 Estados',
    summary: 'Presencia sólida institucional y activación táctica en ruta.',
    borderColor: 'border-gray-800',
    iconColor: 'text-gray-800',
    icon: Shield,
    benefits: [
      'Presencia nacional visible y sólida.',
      'Logotipo en materiales físicos clave (Línea 3).',
      'Permiso para activaciones tácticas en ruta.',
      'Reconocimiento institucional nacional y 20 cortesías.',
    ],
  },
  {
    id: 'regional',
    name: 'Regional',
    price: '800k',
    coverage: 'Local',
    states: '5 Estados',
    summary: 'Asociación local de alto impacto con una causa de alcance nacional.',
    borderColor: 'border-gray-300',
    iconColor: 'text-gray-500',
    icon: MapIcon,
    benefits: [
      'Presencia local de alta relevancia comercial.',
      'Visibilidad garantizada en 5 estados a elección.',
      'Asociación de marca con causa nacional.',
      'Reporte de impacto local y 10 cortesías.',
    ],
  },
];

export const comparativeData = [
  { beneficio: 'Inversión', presenting: '10 MDP', aaa: '4 MDP', aa: '2 MDP', regional: '1 MDP' },
  { beneficio: 'Alcance', presenting: 'Nacional', aaa: 'Nacional', aa: 'Nacional', regional: 'Local' },
  { beneficio: 'Exclusividad de sector', presenting: 'Total', aaa: 'Sí', aa: 'Parcial', regional: 'No' },
  { beneficio: 'Estados patrocinados', presenting: '32', aaa: '32', aa: '32', regional: '5' },
  { beneficio: 'Camiseta espalda', presenting: 'Sí línea 1', aaa: 'Sí línea 2', aa: 'Sí 3 líneas', regional: 'Sí 4 líneas' },
  {
    beneficio: 'Camiseta infantil espalda',
    presenting: 'Sí línea 1',
    aaa: 'Sí línea 2',
    aa: 'Sí 3 líneas',
    regional: 'Sí 4 líneas',
  },
  { beneficio: 'Número de corredor', presenting: '✓', aaa: '✗', aa: '✗', regional: '✗' },
  { beneficio: 'Arco de salida meta', presenting: '✓', aaa: '✓', aa: '✓', regional: '✓' },
  { beneficio: 'Línea de salida meta', presenting: '✓', aaa: '✓', aa: '✗', regional: '✗' },
  { beneficio: 'Vallas', presenting: '✓', aaa: '✓', aa: '✓', regional: '✓' },
  { beneficio: 'Bolsa de entrega del kit', presenting: '✓', aaa: '✓', aa: '✗', regional: '✗' },
  { beneficio: 'Señalización nacional', presenting: '✓', aaa: '✗', aa: '✗', regional: '✗' },
  { beneficio: 'Material impreso', presenting: '✓', aaa: '✓', aa: '✓', regional: '✓' },
  { beneficio: 'Material digital', presenting: '✓', aaa: '✓', aa: '✓', regional: '✓' },
  { beneficio: 'Parte posterior del premio', presenting: '✓', aaa: '✓', aa: '✓', regional: '✓' },
  { beneficio: 'Fondo conferencia de prensa', presenting: '✓', aaa: '✓', aa: '✓', regional: '✓' },
  { beneficio: 'Reconocimiento en revista', presenting: '1 página', aaa: '1 página', aa: 'Media página', regional: 'General' },
  { beneficio: 'Reconocimiento en sitio web', presenting: '1er nivel', aaa: '2do nivel', aa: '3er nivel', regional: 'General' },
  { beneficio: 'Mailing dedicado', presenting: '✓', aaa: '✗', aa: '✗', regional: '✗' },
  { beneficio: 'Lineamientos de TV y prensa', presenting: '✓', aaa: '✗', aa: '✗', regional: '✗' },
  { beneficio: 'Warm Up Zone', presenting: 'Exclusivo', aaa: 'Opcional', aa: 'No', regional: 'No' },
  { beneficio: 'Recovery Lounge', presenting: 'Exclusivo', aaa: 'Opcional', aa: 'No', regional: 'No' },
  { beneficio: 'Kids Race', presenting: 'Exclusivo', aaa: 'Opcional', aa: 'Opcional', regional: 'No' },
  {
    beneficio: 'Entrenamientos',
    presenting: 'Sí nacional',
    aaa: 'Sí regional',
    aa: 'Sí local',
    regional: 'Opcional local',
  },
  { beneficio: 'Diploma digital y galería', presenting: 'Exclusivo', aaa: '✗', aa: '✗', regional: '✗' },
];

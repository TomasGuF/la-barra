export type MenuPillar = 'barra' | 'picar' | 'cocina' | 'sinalcohol';

export type MenuCategory =
  | 'mojitos'
  | 'spritz'
  | 'destilados'
  | 'cervezas'
  | 'tablas'
  | 'chorrillanas'
  | 'cocina'
  | 'sinalcohol'
  | 'postres';

export interface MenuItem {
  id: string;
  name: string;
  category: MenuCategory;
  description: string;
  price: number;
  image?: string;
  servings: number;
  isVegetarian: boolean;
  isShareable?: boolean;
  isUpsell?: boolean;
  badge?: 'VEGGIE' | 'CASA' | 'POPULAR';
}

export interface CategoryMeta {
  id: MenuCategory;
  pillar: MenuPillar;
  label: string;
  shortNote: string;
}

export interface MenuPillarMeta {
  id: MenuPillar;
  label: string;
  subtitle: string;
  categories: MenuCategory[];
}

export interface FeaturedFamily {
  id: string;
  tag: string;
  shortLabel: string;
  title: string;
  description: string;
  targetCategory: MenuCategory;
  fromPrice: number;
  plateImage: string;
  linkLabel: string;
  guestName: string;
  guestInitials: string;
  guestDate: string;
  guestRating: 5;
  guestComment: string;
}

export interface GallerySlide {
  id: string;
  menuItemId: string;
  category: MenuCategory;
  title: string;
  ingredients: string;
  image: string;
  price: number;
}

export const MENU_PILLARS: MenuPillarMeta[] = [
  {
    id: 'barra',
    label: 'Barra',
    subtitle: 'Mojitos, Spritz, Destilados & Schop',
    categories: ['mojitos', 'spritz', 'destilados', 'cervezas'],
  },
  {
    id: 'picar',
    label: 'Para Compartir',
    subtitle: 'Chorrillanas, Tablas & Quesadillas',
    categories: ['chorrillanas', 'tablas'],
  },
  {
    id: 'cocina',
    label: 'Cocina & Almuerzos',
    subtitle: 'Platos chilenos, Burgers & Sándwiches',
    categories: ['cocina'],
  },
  {
    id: 'sinalcohol',
    label: 'Sin Alcohol & Postres',
    subtitle: 'Mocktails, Jugos & Postres',
    categories: ['sinalcohol', 'postres'],
  },
];

export const MENU_CATEGORIES: CategoryMeta[] = [
  {
    id: 'mojitos',
    pillar: 'barra',
    label: 'Mojitos',
    shortNote: 'Precios verificados de barra · clásicos, sabores y formato XL',
  },
  {
    id: 'spritz',
    pillar: 'barra',
    label: 'Spritz & Coctelería',
    shortNote: 'Aperol, Ramazzotti, St. Germain, Pisco Sour Peruano y Margaritas',
  },
  {
    id: 'destilados',
    pillar: 'barra',
    label: 'Gin, Pisco & Whisky',
    shortNote: 'Destilados servidos con bebida 220 cc o tónica botánica',
  },
  {
    id: 'cervezas',
    pillar: 'barra',
    label: 'Schop & Cervezas',
    shortNote: 'Schops Kunstmann, Kross, Austral, Royal, Corona y agregados',
  },
  {
    id: 'chorrillanas',
    pillar: 'picar',
    label: 'Chorrillanas',
    shortNote: 'Uno de los platos más pedidos de La Barra para compartir',
  },
  {
    id: 'tablas',
    pillar: 'picar',
    label: 'Tablas & Quesadillas',
    shortNote: 'Para el centro de la mesa acompañando la barra',
  },
  {
    id: 'cocina',
    pillar: 'cocina',
    label: 'Cocina & Almuerzos',
    shortNote: 'Clásicos de cocina chilena, lomo a lo pobre, reineta y sándwiches',
  },
  {
    id: 'sinalcohol',
    pillar: 'sinalcohol',
    label: 'Mocktails & Jugos',
    shortNote: 'Coctelería sin alcohol y jugos naturales',
  },
  {
    id: 'postres',
    pillar: 'sinalcohol',
    label: 'Postres',
    shortNote: 'Leche asada, torta de chocolate y dulces de la casa',
  },
];

export function getPillarForCategory(category: MenuCategory): MenuPillar {
  const found = MENU_CATEGORIES.find((c) => c.id === category);
  return found ? found.pillar : 'barra';
}

/**
 * Carta basada en los platos destacados y precios reales de barra verificados en Google Maps ("La Barra Limache").
 */
export const MENU_ITEMS: MenuItem[] = [
  // MOJITOS (precios verificados Google Maps)
  {
    id: 'mojito-la-barra',
    name: 'Mojito La Barra',
    category: 'mojitos',
    description:
      'Nuestra versión signature con base de whisky, pulpa de mango, menta fresca, limón y hielo frappé.',
    price: 7000,
    image: '/images/menu/bar-mocktail-pina.jpg',
    servings: 0,
    isVegetarian: true,
    isUpsell: true,
    badge: 'CASA',
  },
  {
    id: 'mojito-sabores',
    name: 'Mojito de Sabores',
    category: 'mojitos',
    description:
      'Frambuesa, maracuyá, frutilla, mango, piña, papaya, chirimoya, arándano o frutos rojos. Agregado de pulpa $800.',
    price: 6000,
    image: '/images/menu/bar-mojito-tiki.jpg',
    servings: 0,
    isVegetarian: true,
    isUpsell: true,
    badge: 'POPULAR',
  },
  {
    id: 'mojito-cubano',
    name: 'Mojito Cubano',
    category: 'mojitos',
    description:
      'Ron blanco, hojas frescas de menta, jugo de limón sutil, azúcar y soda helada. Disponible en formato XL ($10.000).',
    price: 6000,
    image: '/images/menu/bar-mocktail-pina.jpg',
    servings: 0,
    isVegetarian: true,
  },
  {
    id: 'mojito-cubano-xl',
    name: 'Mojito Cubano XL',
    category: 'mojitos',
    description:
      'Formato XL del clásico cubano preparado al momento para alargar la noche.',
    price: 10000,
    image: '/images/menu/bar-mojito-tiki.jpg',
    servings: 0,
    isVegetarian: true,
  },
  {
    id: 'mojito-honey',
    name: 'Mojito Honey',
    category: 'mojitos',
    description:
      'Mojito con toque de miel y whisky Jack Daniel’s Honey. También disponible en formato XL ($12.000).',
    price: 6000,
    servings: 0,
    isVegetarian: true,
  },
  {
    id: 'mojito-jager',
    name: 'Mojito Jäger / Cerveza',
    category: 'mojitos',
    description:
      'Preparación refrescante con golpe de Jägermeister o cerveza helada y menta machacada.',
    price: 7000,
    servings: 0,
    isVegetarian: true,
  },

  // SPRITZ & COCTELERÍA (precios verificados Google Maps)
  {
    id: 'spritz-aperol',
    name: 'Aperol Spritz',
    category: 'spritz',
    description:
      'Aperol italiano, espumante brut bien frío, golpe de soda y rodaja fresca de naranja.',
    price: 7000,
    image: '/images/menu/bar-spritz.jpg',
    servings: 0,
    isVegetarian: true,
    isUpsell: true,
    badge: 'POPULAR',
  },
  {
    id: 'spritz-ramazzotti',
    name: 'Ramazzotti Spritz / Violetto',
    category: 'spritz',
    description:
      'Ramazzotti Rosato o Violetto con espumante brut, hielo cristalino y toque cítrico.',
    price: 7000,
    image: '/images/menu/bar-spritz.jpg',
    servings: 0,
    isVegetarian: true,
  },
  {
    id: 'spritz-st-germain',
    name: 'St. Germain Spritz',
    category: 'spritz',
    description:
      'Licor francés de flor de saúco, espumante seco, soda y twist de limón.',
    price: 8000,
    image: '/images/menu/bar-spritz.jpg',
    servings: 0,
    isVegetarian: true,
    badge: 'CASA',
  },
  {
    id: 'pisco-sour-peruano',
    name: 'Pisco Sour Peruano',
    category: 'spritz',
    description:
      'Clásico sour de la casa con limón sutil recién exprimido, espuma aterciopelada y gotas de Angostura.',
    price: 6000,
    image: '/images/menu/bar-pisco-sour.jpg',
    servings: 0,
    isVegetarian: true,
    badge: 'POPULAR',
  },
  {
    id: 'tequila-margarita',
    name: 'Tequila Margarita',
    category: 'spritz',
    description:
      'Tequila, triple sec y jugo de limón natural servido en copa escarchada en sal.',
    price: 6000,
    image: '/images/menu/bar-margarita.jpg',
    servings: 0,
    isVegetarian: true,
  },

  // GIN, PISCO & WHISKY (precios verificados Google Maps)
  {
    id: 'gin-hendricks',
    name: 'Hendrick’s Gin',
    category: 'destilados',
    description:
      'Copa balón con tónica y botánicos a elección: romero, pimienta, pepino o limón.',
    price: 8000,
    servings: 0,
    isVegetarian: true,
    badge: 'CASA',
  },
  {
    id: 'gin-tanqueray-bombay',
    name: 'Tanqueray / Bombay Sapphire',
    category: 'destilados',
    description:
      'Disponible en Tanqueray clásico, Royale, Sevilla o Bombay con bebida 220 cc o agua tónica.',
    price: 7000,
    servings: 0,
    isVegetarian: true,
  },
  {
    id: 'gin-beefeater',
    name: 'Beefeater / Beefeater Pink',
    category: 'destilados',
    description:
      'Gin London Dry clásico o Pink servido bien frío con bebida 220 cc.',
    price: 6000,
    servings: 0,
    isVegetarian: true,
  },
  {
    id: 'pisco-mistral-35',
    name: 'Mistral 35° + Bebida 220 cc',
    category: 'destilados',
    description:
      'Combinado clásico chileno. También disponible Alto del Carmen 35° ($4.000), Mistral 40° o Nobel ($6.000) y Horcón Quemado ($6.000).',
    price: 5000,
    servings: 0,
    isVegetarian: true,
  },
  {
    id: 'whisky-jack-daniels',
    name: 'Jack Daniel’s + Bebida 220 cc',
    category: 'destilados',
    description:
      'A elección entre N°7, Honey, Fire o Apple. También Johnnie Walker Black Label o Chivas Regal ($8.000).',
    price: 7000,
    servings: 0,
    isVegetarian: true,
  },
  {
    id: 'fernet-branca',
    name: 'Fernet Branca',
    category: 'destilados',
    description:
      'Servido con abundante hielo y bebida cola. También Campari ($5.000) o Shot Jägermeister ($4.000).',
    price: 6000,
    servings: 0,
    isVegetarian: true,
  },

  // SCHOP & CERVEZAS (precios verificados Google Maps)
  {
    id: 'schop-kunstmann',
    name: 'Schop Kunstmann Torobayo',
    category: 'cervezas',
    description:
      'Pale Ale artesanal bien helada. Agregado chelado $800 · Agregado michelado $990.',
    price: 5000,
    image: '/images/menu/bar-schop.jpg',
    servings: 0,
    isVegetarian: true,
    isUpsell: true,
    badge: 'POPULAR',
  },
  {
    id: 'schop-kross-austral',
    name: 'Schop Kross Golden / Austral Calafate',
    category: 'cervezas',
    description:
      'Variedades artesanales nacionales servidas directo del barril. Kross 5 disponible a $6.000.',
    price: 5000,
    image: '/images/menu/bar-schop.jpg',
    servings: 0,
    isVegetarian: true,
  },
  {
    id: 'schop-royal-corona',
    name: 'Schop Royal / Corona / Budweiser',
    category: 'cervezas',
    description:
      'Schops ligeros bien fríos y Stella Artois ($4.000). Botella 330 cc desde $3.000.',
    price: 4000,
    image: '/images/menu/bar-schop.jpg',
    servings: 0,
    isVegetarian: true,
  },
  {
    id: 'espumante-valdivieso',
    name: 'Espumante Valdivieso / Undurraga (750 cc)',
    category: 'cervezas',
    description:
      'Botella helada para celebrar en mesa. También Riccadonna ($21.000) y vinos Misiones de Rengo / Casillero del Diablo desde $12.000.',
    price: 15000,
    servings: 0,
    isVegetarian: true,
    isShareable: true,
  },

  // CHORRILLANAS (plato estrella verificado en Google Maps y reseñas)
  {
    id: 'chorrillana-la-barra',
    name: 'Chorrillana La Barra',
    category: 'chorrillanas',
    description:
      'Clásico más pedido de la casa: abundante cama de papas fritas doradas, carne salteada, cebolla caramelizada y huevos fritos para compartir.',
    price: 14900,
    image: '/images/menu/comida-chorrillana.jpg',
    servings: 2.5,
    isVegetarian: false,
    isShareable: true,
    badge: 'POPULAR',
  },
  {
    id: 'chorrillana-individual',
    name: 'Chorrillana Individual',
    category: 'chorrillanas',
    description:
      'La misma receta tradicional de La Barra en formato personal recién salida de cocina.',
    price: 9900,
    image: '/images/menu/comida-chorrillana.jpg',
    servings: 1,
    isVegetarian: false,
  },

  // TABLAS & QUESADILLAS (destacados en reseñas y highlights de @labarralimache)
  {
    id: 'tabla-la-barra',
    name: 'Tabla para Compartir La Barra',
    category: 'tablas',
    description:
      'Selección generosa de brochetas de vacuno, quesos, aceitunas, papas y chips de pita con salsas de la casa al centro de la mesa.',
    price: 19900,
    image: '/images/menu/comida-tabla.jpg',
    servings: 3,
    isVegetarian: false,
    isShareable: true,
    badge: 'POPULAR',
  },
  {
    id: 'tabla-veggie',
    name: 'Tabla Veggie',
    category: 'tablas',
    description:
      'Quesos, aceitunas, empanaditas de queso, champiñones salteados, papas doradas, pebre y guacamole.',
    price: 15900,
    image: '/images/menu/comida-tabla.jpg',
    servings: 2.5,
    isVegetarian: true,
    isShareable: true,
    badge: 'VEGGIE',
  },
  {
    id: 'quesadillas-casa',
    name: 'Quesadillas',
    category: 'tablas',
    description:
      'Tortillas doradas a la plancha con queso fundido y relleno a elección, acompañadas de salsa fresca y guacamole.',
    price: 8900,
    servings: 1.5,
    isVegetarian: true,
    isUpsell: true,
  },

  // COCINA & ALMUERZOS (platos reales verificados en Google Maps "Destacadas")
  {
    id: 'cocina-lomo-pobre',
    name: 'Lomo a lo Pobre',
    category: 'cocina',
    description:
      'Corte de vacuno a la plancha acompañado de papas fritas caseras, cebolla caramelizada y huevo frito.',
    price: 13900,
    image: '/images/menu/comida-lomo-pobre.jpg',
    servings: 1,
    isVegetarian: false,
    badge: 'POPULAR',
  },
  {
    id: 'cocina-reineta',
    name: 'Reineta a la Plancha',
    category: 'cocina',
    description:
      'Filete de reineta fresca acompañado de papas doradas y salsa cremosa. Clásico de nuestros almuerzos de lunes a sábado.',
    price: 12900,
    image: '/images/menu/comida-reineta.jpg',
    servings: 1,
    isVegetarian: false,
  },
  {
    id: 'cocina-chupe-gratinado',
    name: 'Chupe / Queso Fundido Gratinado',
    category: 'cocina',
    description:
      'Paila de greda horneada al momento con queso gratinado, acompañada de triángulos de pan pita tostado y salsa de la casa.',
    price: 11900,
    image: '/images/menu/comida-chupe.jpg',
    servings: 2,
    isVegetarian: true,
    isShareable: true,
    badge: 'CASA',
  },
  {
    id: 'cocina-pollo-chuleta',
    name: 'Pollo Asado o Chuleta con Puré',
    category: 'cocina',
    description:
      'Menú de almuerzo casero con puré de papas cremoso, ensalada surtida o consomé de verduras (disponible 12:30–16:00).',
    price: 9500,
    servings: 1,
    isVegetarian: false,
  },
  {
    id: 'cocina-burger-casa',
    name: 'Burger La Barra',
    category: 'cocina',
    description:
      'Hamburguesa artesanal en pan con sésamo, queso fundido, tomate fresco y papas fritas crujientes.',
    price: 10500,
    image: '/images/menu/comida-burger.jpg',
    servings: 1,
    isVegetarian: false,
  },
  {
    id: 'cocina-sandwich-mechada',
    name: 'Sándwich Mechada Italiana',
    category: 'cocina',
    description:
      'Carne mechada jugosa en pan tibio con palta hass, tomate y mayonesa de la casa, con papas fritas.',
    price: 9800,
    servings: 1,
    isVegetarian: false,
  },

  // MOCKTAILS & SIN ALCOHOL (precios verificados Google Maps)
  {
    id: 'mocktail-pasion',
    name: 'Pasión La Barra (Sin Alcohol)',
    category: 'sinalcohol',
    description:
      'Mocktail frutal de la casa preparado con pulpa de maracuyá y cítricos bien helados.',
    price: 5000,
    image: '/images/menu/bar-pisco-sour.jpg',
    servings: 0,
    isVegetarian: true,
    badge: 'CASA',
  },
  {
    id: 'mocktail-pina-colada',
    name: 'Piña Colada / Coco-Loco / Caipiriña (Sin Alcohol)',
    category: 'sinalcohol',
    description:
      'Coctelería sin alcohol preparada al momento en barra.',
    price: 5000,
    image: '/images/menu/bar-mocktail-pina.jpg',
    servings: 0,
    isVegetarian: true,
  },
  {
    id: 'jugo-mango',
    name: 'Jugo Natural de Mango',
    category: 'sinalcohol',
    description:
      'Jugo natural de fruta servido bien frío. Consulta por sabores disponibles del día.',
    price: 3800,
    servings: 0,
    isVegetarian: true,
  },

  // POSTRES (verificados en Google Maps "Destacadas")
  {
    id: 'postre-torta-chocolate',
    name: 'Torta de Chocolate',
    category: 'postres',
    description:
      'Porción generosa de torta húmeda de chocolate de la casa.',
    price: 4900,
    servings: 1,
    isVegetarian: true,
  },
  {
    id: 'postre-leche-asada',
    name: 'Leche Asada Casera',
    category: 'postres',
    description:
      'Clásico postre chileno horneado con caramelo suave.',
    price: 4200,
    servings: 1,
    isVegetarian: true,
  },
];

/**
 * Reseñas 100% REALES y textuales de 5 estrellas extraídas directamente de Google Maps ("La Barra Limache").
 */
export const FEATURED_FAMILIES: FeaturedFamily[] = [
  {
    id: 'featured-barra',
    tag: 'Mojitos & Coctelería',
    shortLabel: 'Barra',
    title: 'Mojitos, spritz y barra hasta las 02:30',
    description:
      'Mojito La Barra, sabores de frambuesa y maracuyá, Aperol y Ramazzotti Spritz, Hendrick’s Gin y schops artesanales.',
    targetCategory: 'mojitos',
    fromPrice: 4000,
    plateImage: '/images/menu/bar-schop.jpg',
    linkLabel: 'Ver barra y precios',
    guestName: 'Ximena contreras',
    guestInitials: 'XC',
    guestDate: 'Reseña verificada en Google Maps',
    guestRating: 5,
    guestComment:
      'Buen local para disfrutar de buena música, lugar comedor por donde se le miré y exquisitos tragos y tablas...',
  },
  {
    id: 'featured-chorrillana',
    tag: 'Chorrillanas & Tablas',
    shortLabel: 'Chorrillana',
    title: 'Chorrillanas y tablas al centro de la mesa',
    description:
      'Nuestra chorrillana clásica, tablas para compartir y quesadillas recién salidas de cocina para acompañar la noche.',
    targetCategory: 'chorrillanas',
    fromPrice: 8900,
    plateImage: '/images/menu/comida-chorrillana.jpg',
    linkLabel: 'Ver para compartir',
    guestName: 'Mariella D_d_la T',
    guestInitials: 'MD',
    guestDate: 'Reseña verificada en Google Maps',
    guestRating: 5,
    guestComment:
      'Rica la chorrillana que pedimos, un ambiente grato y el servicio fue rápido',
  },
  {
    id: 'featured-cocina',
    tag: 'Almuerzos & Cocina',
    shortLabel: 'Cocina',
    title: 'Almuerzos de lunes a sábado y cocina de noche',
    description:
      'Lomo a lo pobre, reineta, chupe gratinado y menú casero de 12:30 a 16:00, además de burgers y sándwiches por la tarde.',
    targetCategory: 'cocina',
    fromPrice: 9500,
    plateImage: '/images/menu/comida-burger.jpg',
    linkLabel: 'Ver cocina y almuerzos',
    guestName: 'Vicente Ziel',
    guestInitials: 'VZ',
    guestDate: 'Reseña en Google · Hace 10 meses',
    guestRating: 5,
    guestComment:
      'Muy atento el personal y amable, la comida exquisita totalmente recomendado. Bueno bonito y barato',
  },
  {
    id: 'featured-noches',
    tag: 'Noches & Eventos',
    shortLabel: 'Eventos',
    title: 'Buena música, animación y terraza en Limache',
    description:
      'Jueves de Despechadas en Terapia, noches temáticas con DJ en terraza, concursos y mesas en salón o patio trasero.',
    targetCategory: 'spritz',
    fromPrice: 6000,
    plateImage: '/images/terraza-noche.jpg',
    linkLabel: 'Ver coctelería de noche',
    guestName: 'Pau',
    guestInitials: 'PA',
    guestDate: 'Reseña en Google · Hace 4 meses',
    guestRating: 5,
    guestComment:
      'Buen local, atención excelente y buenos animadores. Ambiente muy entretenido y buena música.',
  },
];

export const GALLERY_SLIDES: GallerySlide[] = [
  {
    id: 'gal-1',
    menuItemId: 'schop-kunstmann',
    category: 'cervezas',
    title: 'Schop Kunstmann Torobayo',
    ingredients:
      'Directo del barril junto a Kross Golden, Austral Calafate, Royal y Corona. Chelado o michelado opcional.',
    image: '/images/menu/bar-schop.jpg',
    price: 5000,
  },
  {
    id: 'gal-2',
    menuItemId: 'chorrillana-la-barra',
    category: 'chorrillanas',
    title: 'Chorrillana La Barra',
    ingredients:
      'El plato más popular del local: papas fritas caseras, vacuno salteado, cebolla caramelizada y huevos fritos.',
    image: '/images/menu/comida-chorrillana.jpg',
    price: 14900,
  },
  {
    id: 'gal-3',
    menuItemId: 'spritz-aperol',
    category: 'spritz',
    title: 'Aperol Spritz',
    ingredients:
      'Aperol italiano, espumante brut bien frío, golpe de soda y rodaja fresca de naranja.',
    image: '/images/menu/bar-spritz.jpg',
    price: 7000,
  },
  {
    id: 'gal-4',
    menuItemId: 'tabla-la-barra',
    category: 'tablas',
    title: 'Tabla para Compartir',
    ingredients:
      'Brochetas de vacuno, quesos, aceitunas, chips de pita y salsas frescas al centro de la mesa.',
    image: '/images/menu/comida-tabla.jpg',
    price: 19900,
  },
  {
    id: 'gal-5',
    menuItemId: 'cocina-burger-casa',
    category: 'cocina',
    title: 'Burger La Barra',
    ingredients:
      'Hamburguesa artesanal en pan con sésamo, queso fundido, tomate fresco y papas fritas crujientes.',
    image: '/images/menu/comida-burger.jpg',
    price: 10500,
  },
  {
    id: 'gal-6',
    menuItemId: 'pisco-sour-peruano',
    category: 'spritz',
    title: 'Pisco Sour Peruano',
    ingredients:
      'Preparado al momento con limón sutil, espuma aterciopelada y amargo de Angostura.',
    image: '/images/menu/bar-pisco-sour.jpg',
    price: 6000,
  },
  {
    id: 'gal-7',
    menuItemId: 'cocina-lomo-pobre',
    category: 'cocina',
    title: 'Lomo a lo Pobre',
    ingredients:
      'Corte de vacuno a la plancha acompañado de papas fritas caseras, cebolla caramelizada y huevo frito.',
    image: '/images/menu/comida-lomo-pobre.jpg',
    price: 13900,
  },
  {
    id: 'gal-8',
    menuItemId: 'cocina-reineta',
    category: 'cocina',
    title: 'Reineta a la Plancha',
    ingredients:
      'Filete de reineta fresca acompañado de papas doradas y salsa cremosa. Clásico de cocina chilena.',
    image: '/images/menu/comida-reineta.jpg',
    price: 12900,
  },
];

export interface NightEvent {
  id: string;
  dateBadge: string;
  dayLabel: string;
  time: string;
  title: string;
  caption: string;
  /** Ruta drop-in en public/videos/ — al subir el .mp4 se reproduce automáticamente al scrollear */
  videoSrc: string;
  posterImage: string;
  instagramUrl: string;
  embedUrl: string;
  defaultReservationTime: string;
}

/**
 * Programación nocturna 100% evergreen de La Barra Limache (sin fechas que caduquen).
 * Cada noche integra reproducción automática silenciosa al scrollear cuando se cargan
 * reel-01.mp4, reel-02.mp4 y reel-03.mp4 en public/videos/.
 */
export const NIGHT_EVENTS: NightEvent[] = [
  {
    id: 'jueves-despechadas',
    dateBadge: 'JUEVES',
    dayLabel: 'Jueves en La Barra',
    time: '18:00 – 01:00',
    title: 'Despechadas & Shows en Vivo',
    caption: 'Animación en vivo, concursos en mesa y barra de mojitos y spritz.',
    videoSrc: '/videos/reel-01.mp4',
    posterImage: '/images/evento-jueves.jpg',
    instagramUrl: 'https://www.instagram.com/labarralimache/reel/DgllBjFiaIf/',
    embedUrl: 'https://www.instagram.com/reel/DgllBjFiaIf/embed/',
    defaultReservationTime: '20:30',
  },
  {
    id: 'viernes-tematico',
    dateBadge: 'VIERNES',
    dayLabel: 'Viernes en La Barra',
    time: '18:00 – 02:30',
    title: 'Noches Temáticas & 90s–2000s',
    caption: 'Música bailable, barra activa hasta las 02:30 y mesas para grupos.',
    videoSrc: '/videos/reel-02.mp4',
    posterImage: '/images/evento-viernes.jpg',
    instagramUrl: 'https://www.instagram.com/labarralimache/reel/DgGL0lpiBwc/',
    embedUrl: 'https://www.instagram.com/reel/DgGL0lpiBwc/embed/',
    defaultReservationTime: '21:30',
  },
  {
    id: 'sabado-dj-terraza',
    dateBadge: 'SÁBADOS',
    dayLabel: 'Sábados en La Barra',
    time: '18:00 – 02:30',
    title: 'DJ Terraza & Barra Extendida',
    caption: 'Salón, terraza trasera, ruleta de tragos y fiesta hasta el cierre.',
    videoSrc: '/videos/reel-03.mp4',
    posterImage: '/images/evento-sabado.jpg',
    instagramUrl: 'https://www.instagram.com/labarralimache/reel/DeNnwX3CK97/',
    embedUrl: 'https://www.instagram.com/reel/DeNnwX3CK97/embed/',
    defaultReservationTime: '21:30',
  },
];

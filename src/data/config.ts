export interface ShiftWindow {
  open: string; // "HH:MM"
  close: string; // "HH:MM" (supports "25:00" = 01:00 AM, "26:30" = 02:30 AM)
  label?: string;
}

export interface DaySchedule {
  dayIndex: number; // 0 = Domingo ... 6 = Sábado
  dayName: string;
  shortName: string;
  closed?: boolean;
  shifts?: ShiftWindow[];
  display: string;
  note?: string;
}

export interface StoreStatus {
  isOpen: boolean;
  headline: string;
  detail: string;
  todayIndex: number;
}

/**
 * Datos verificados directamente desde Google Maps ("La Barra Limache")
 * y el perfil oficial de Instagram (@labarralimache).
 */
export const SITE_CONFIG = {
  brandName: 'La Barra',
  tagline: 'Restobar · Coctelería · Eventos',
  foundedYear: '2014',
  eyebrowLocation: 'COLÓN 320 · LIMACHE · DESDE 2014',
  address: 'Colón 320, Limache, Región de Valparaíso',
  shortAddress: 'Colón 320, Limache',
  city: 'Limache',
  region: 'Región de Valparaíso, Chile',
  coordinates: {
    lat: -32.9873,
    lng: -71.272,
  },
  phoneDisplay: '+56 9 6116 6043',
  phoneHref: 'tel:+56961166043',
  whatsappNumber: '56961166043',
  instagramHandle: '@labarralimache',
  instagramUrl: 'https://www.instagram.com/labarralimache/',
  googleRating: '4.5',
  googleReviewsCount: '876',
  googleMapsUrl:
    'https://www.google.com/maps/search/?api=1&query=La+Barra+Limache,+Colon,+Limache,+Valparaiso,+Chile',
  googleMapsEmbedUrl:
    'https://maps.google.com/maps?q=-32.9873,-71.2720&hl=es&z=16&output=embed',
  hero: {
    title: 'Coctelería, cocina para compartir y noches en vivo en Limache.',
    subtitle:
      'Desde 2014 en calle Colón 320: almuerzos caseros, barra de coctelería, terraza y noches de eventos.',
    tags: ['Almuerzos', 'Barra', 'Terraza', 'Eventos'],
  },
  serviceNotes: {
    highlights: 'Consumo en salón · Terraza trasera · Reservas por WhatsApp · Estacionamiento gratuito',
  },
  menuClosing: {
    note: 'Valores de barra basados en nuestra carta vigente en Limache. Los platos de almuerzo y cocina del día pueden variar según disponibilidad en local.',
  },
  // Horarios verificados en bio oficial @labarralimache y Google Maps:
  // Almuerzos Lun–Sáb 12:30–16:00 · Restobar & Barra Mié–Jue 18:00–01:00 · Vie–Sáb 18:00–02:30 · Dom Cerrado
  schedule: [
    {
      dayIndex: 1,
      dayName: 'Lunes',
      shortName: 'Lun',
      shifts: [{ open: '12:30', close: '16:00', label: 'Almuerzos' }],
      display: '12:30 – 16:00',
      note: 'Almuerzos',
    },
    {
      dayIndex: 2,
      dayName: 'Martes',
      shortName: 'Mar',
      shifts: [{ open: '12:30', close: '16:00', label: 'Almuerzos' }],
      display: '12:30 – 16:00',
      note: 'Almuerzos',
    },
    {
      dayIndex: 3,
      dayName: 'Miércoles',
      shortName: 'Mié',
      shifts: [
        { open: '12:30', close: '16:00', label: 'Almuerzos' },
        { open: '18:00', close: '25:00', label: 'Barra' },
      ],
      display: '12:30–16:00 · 18:00–01:00',
      note: 'Almuerzo y barra',
    },
    {
      dayIndex: 4,
      dayName: 'Jueves',
      shortName: 'Jue',
      shifts: [
        { open: '12:30', close: '16:00', label: 'Almuerzos' },
        { open: '18:00', close: '25:00', label: 'Noche de eventos' },
      ],
      display: '12:30–16:00 · 18:00–01:00',
      note: 'Eventos de jueves',
    },
    {
      dayIndex: 5,
      dayName: 'Viernes',
      shortName: 'Vie',
      shifts: [
        { open: '12:30', close: '16:00', label: 'Almuerzos' },
        { open: '18:00', close: '26:30', label: 'Barra & Fiesta' },
      ],
      display: '12:30–16:00 · 18:00–02:30',
      note: 'Barra & DJ',
    },
    {
      dayIndex: 6,
      dayName: 'Sábado',
      shortName: 'Sáb',
      shifts: [
        { open: '12:30', close: '16:00', label: 'Almuerzos' },
        { open: '18:00', close: '26:30', label: 'Barra & Fiesta' },
      ],
      display: '12:30–16:00 · 18:00–02:30',
      note: 'Noche en vivo',
    },
    {
      dayIndex: 0,
      dayName: 'Domingo',
      shortName: 'Dom',
      closed: true,
      display: 'Cerrado',
    },
  ] as DaySchedule[],
} as const;

function parseTimeToMinutes(hhmm: string): number {
  const [h, m] = hhmm.split(':').map(Number);
  return h * 60 + m;
}

function formatCloseLabel(hhmm: string): string {
  const [h, m] = hhmm.split(':').map(Number);
  const normalizedH = h >= 24 ? h - 24 : h;
  return `${String(normalizedH).padStart(2, '0')}:${String(m).padStart(2, '0')}`;
}

function getChileDateParts(date: Date): { dayIndex: number; minutes: number } {
  try {
    const formatter = new Intl.DateTimeFormat('en-US', {
      timeZone: 'America/Santiago',
      weekday: 'short',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    });
    const parts = formatter.formatToParts(date);
    const weekdayStr = parts.find((p) => p.type === 'weekday')?.value ?? 'Mon';
    const hour = Number(parts.find((p) => p.type === 'hour')?.value ?? date.getHours());
    const minute = Number(parts.find((p) => p.type === 'minute')?.value ?? date.getMinutes());
    const map: Record<string, number> = {
      Sun: 0,
      Mon: 1,
      Tue: 2,
      Wed: 3,
      Thu: 4,
      Fri: 5,
      Sat: 6,
    };
    return {
      dayIndex: map[weekdayStr] ?? date.getDay(),
      minutes: (hour === 24 ? 0 : hour) * 60 + minute,
    };
  } catch {
    return {
      dayIndex: date.getDay(),
      minutes: date.getHours() * 60 + date.getMinutes(),
    };
  }
}

export function getStoreStatus(now: Date = new Date()): StoreStatus {
  const { dayIndex, minutes } = getChileDateParts(now);
  const byDay = new Map(SITE_CONFIG.schedule.map((d) => [d.dayIndex, d]));

  // Check yesterday's overnight shift (e.g. 00:45 AM from Friday/Saturday closing at 02:30)
  const prevDayIndex = (dayIndex + 6) % 7;
  const prevDay = byDay.get(prevDayIndex);
  if (prevDay && !prevDay.closed && prevDay.shifts) {
    for (const shift of prevDay.shifts) {
      const closeMin = parseTimeToMinutes(shift.close);
      if (closeMin > 1440 && minutes < closeMin - 1440) {
        return {
          isOpen: true,
          headline: `Abierto ahora · Cerramos a las ${formatCloseLabel(shift.close)}`,
          detail: `Jornada nocturna · ${prevDay.dayName}`,
          todayIndex: prevDayIndex,
        };
      }
    }
  }

  const today = byDay.get(dayIndex);
  if (today && !today.closed && today.shifts) {
    for (const shift of today.shifts) {
      const openMin = parseTimeToMinutes(shift.open);
      const closeMin = parseTimeToMinutes(shift.close);
      if (minutes >= openMin && minutes < closeMin) {
        return {
          isOpen: true,
          headline: `Abierto ahora · Cerramos a las ${formatCloseLabel(shift.close)}`,
          detail: `Hoy ${today.display}`,
          todayIndex: dayIndex,
        };
      }
    }

    const nextShiftToday = today.shifts.find((s) => minutes < parseTimeToMinutes(s.open));
    if (nextShiftToday) {
      return {
        isOpen: false,
        headline: `Cerrado · Abrimos hoy a las ${nextShiftToday.open}`,
        detail: `Hoy ${today.display}`,
        todayIndex: dayIndex,
      };
    }
  }

  for (let offset = 1; offset <= 7; offset++) {
    const nextIdx = (dayIndex + offset) % 7;
    const nextDay = byDay.get(nextIdx);
    const firstShift = nextDay?.shifts?.[0];
    if (nextDay && !nextDay.closed && firstShift) {
      const when = offset === 1 ? 'mañana' : `el ${nextDay.dayName.toLowerCase()}`;
      return {
        isOpen: false,
        headline: `Cerrado · Abrimos ${when} a las ${firstShift.open}`,
        detail: `${nextDay.dayName} ${nextDay.display}`,
        todayIndex: dayIndex,
      };
    }
  }

  return {
    isOpen: false,
    headline: 'Cerrado',
    detail: 'Consulta nuestros horarios',
    todayIndex: dayIndex,
  };
}

export function formatCLP(amount: number): string {
  return '$' + Math.round(amount).toLocaleString('es-CL');
}

import { SITE_CONFIG } from '../data/config';

export type TableZone = 'Salón' | 'Terraza' | 'Barra';

export interface ReservationForm {
  customerName: string;
  customerPhone: string;
  guests: string;
  dayOrEvent: string;
  time: string;
  zone: TableZone;
  notes: string;
}

export function buildWhatsAppReservationUrl(form: ReservationForm): string {
  const lines: string[] = [];
  lines.push(`Hola *La Barra Limache*, quiero reservar una mesa:`);
  lines.push('');
  lines.push('*Datos de la reserva*');
  lines.push(`Nombre: ${form.customerName.trim()}`);
  lines.push(
    `Teléfono: +56 9 ${form.customerPhone.trim().replace(/^\+?56\s*9\s*/, '')}`
  );
  lines.push(`Personas: ${form.guests}`);
  lines.push(`Fecha / Evento: ${form.dayOrEvent}`);
  lines.push(`Hora de llegada: ${form.time} hrs`);
  lines.push(`Sector preferido: ${form.zone}`);
  if (form.notes.trim()) {
    lines.push(`Comentarios: ${form.notes.trim()}`);
  }

  return `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(lines.join('\n'))}`;
}

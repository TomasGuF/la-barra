import {
  CalendarCheck,
  Clock,
  MessageSquare,
  Music2,
  Phone,
  User,
  Users,
  X,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { WhatsAppIcon } from '@/components/ui/brand-icons';
import { Button } from '@/components/ui/button';
import { SITE_CONFIG } from '@/data/config';
import { NIGHT_EVENTS } from '@/data/events';
import { cn } from '@/lib/utils';
import {
  buildWhatsAppReservationUrl,
  type ReservationForm,
  type TableZone,
} from '@/utils/whatsapp';

export interface ReservationPrefill {
  key: number;
  dayOrEvent?: string;
  time?: string;
  guests?: string;
  notes?: string;
}

interface CartDrawerProps {
  isOpen: boolean;
  prefill?: ReservationPrefill | null;
  onClose: () => void;
}

const RESERVATION_TIME_SLOTS = [
  '13:00',
  '14:00',
  '19:00',
  '19:30',
  '20:00',
  '20:30',
  '21:00',
  '21:30',
  '22:00',
  '22:30',
  '23:00',
];

const GUEST_OPTIONS = ['2 personas', '4 personas', '6 personas', '8+ personas'];
const ZONE_OPTIONS: TableZone[] = ['Salón', 'Terraza', 'Barra'];

const RESERVATION_EVENT_OPTIONS = [
  ...NIGHT_EVENTS.map((ev) => `${ev.dayLabel} · ${ev.title}`),
  'Lunes a Sábado · Almuerzo (12:30–16:00)',
  'Otra fecha / Reserva general',
];

export function CartDrawer({ isOpen, prefill, onClose }: CartDrawerProps) {
  const [reservationForm, setReservationForm] = useState<ReservationForm>({
    customerName: '',
    customerPhone: '',
    guests: '4 personas',
    dayOrEvent: RESERVATION_EVENT_OPTIONS[0] ?? 'Otra fecha / Reserva general',
    time: '21:30',
    zone: 'Salón',
    notes: '',
  });

  const [lastPrefillKey, setLastPrefillKey] = useState<number | null>(null);
  const [reservationError, setReservationError] = useState<string | null>(null);

  if (prefill && prefill.key !== lastPrefillKey) {
    setLastPrefillKey(prefill.key);
    setReservationForm((prev) => ({
      ...prev,
      dayOrEvent: prefill.dayOrEvent ?? prev.dayOrEvent,
      time: prefill.time ?? prev.time,
      guests: prefill.guests ?? prev.guests,
      notes: prefill.notes ?? prev.notes,
    }));
  }

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmitReservation = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reservationForm.customerName.trim()) {
      setReservationError('Ingresa tu nombre para anotar la reserva.');
      return;
    }
    if (reservationForm.customerPhone.replace(/\D/g, '').length < 7) {
      setReservationError('Ingresa un teléfono de contacto válido (+56 9 ...).');
      return;
    }

    setReservationError(null);
    const url = buildWhatsAppReservationUrl(reservationForm);
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#090806]/80 no-print"
      role="dialog"
      aria-modal="true"
      aria-label="Reservar mesa"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <aside className="flex h-full w-full max-w-md flex-col bg-[#11100E] text-[#F4F2EC]">
        <div className="border-b border-[#211E19] px-6 py-5">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3.5">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#F2C81B]/16 text-[#F2C81B]">
                <CalendarCheck className="h-5 w-5" strokeWidth={1.5} />
              </div>
              <div>
                <h2 className="font-display text-lg font-bold leading-tight text-[#F4F2EC]">
                  Reservar mesa
                </h2>
                <p className="mt-0.5 text-[11px] uppercase tracking-[0.16em] text-[#A19C92]">
                  WhatsApp oficial · {SITE_CONFIG.phoneDisplay}
                </p>
              </div>
            </div>

            <Button
              variant="iconDark"
              size="icon-sm"
              onClick={onClose}
              aria-label="Cerrar panel"
            >
              <X className="h-4 w-4" strokeWidth={1.6} />
            </Button>
          </div>
        </div>

        {/* Scrollable body */}
        <div className="flex-1 overflow-y-auto px-6 py-6 [color-scheme:dark]">
          <form
            id="whatsapp-reservation-form"
            onSubmit={handleSubmitReservation}
            className="space-y-5"
          >
            <div className="rounded-2xl bg-[#181613] p-4">
              <p className="eyebrow text-[#F2C81B]">COLÓN 320 · LIMACHE</p>
              <p className="mt-1.5 text-xs leading-relaxed text-[#A19C92]">
                Reserva para almuerzos, noches de jueves o fiestas de fin de semana. Confirmamos disponibilidad directo por WhatsApp.
              </p>
            </div>

            <div className="space-y-3">
              <div>
                <label htmlFor="res-name" className="block text-xs font-medium text-[#A19C92]">
                  Nombre
                </label>
                <div className="relative mt-1.5">
                  <User
                    className="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-[#F2C81B]"
                    strokeWidth={1.5}
                  />
                  <input
                    id="res-name"
                    type="text"
                    required
                    value={reservationForm.customerName}
                    onChange={(e) =>
                      setReservationForm({ ...reservationForm, customerName: e.target.value })
                    }
                    placeholder="Nombre para la mesa"
                    className="h-11 w-full rounded-full bg-[#191713] pr-4 pl-11 text-sm text-[#F4F2EC] placeholder:text-[#A19C92]/60 transition-colors duration-200 focus:bg-[#221F1A]"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="res-phone" className="block text-xs font-medium text-[#A19C92]">
                  Teléfono
                </label>
                <div className="mt-1.5 flex h-11 items-stretch overflow-hidden rounded-full bg-[#191713] transition-colors duration-200 focus-within:bg-[#221F1A]">
                  <span className="flex shrink-0 items-center gap-1.5 whitespace-nowrap bg-[#221F1A] px-4 text-xs font-semibold tabular-nums text-[#F4F2EC]">
                    <Phone className="h-3.5 w-3.5 text-[#F2C81B]" strokeWidth={1.5} />
                    <span>+56 9</span>
                  </span>
                  <input
                    id="res-phone"
                    type="tel"
                    required
                    value={reservationForm.customerPhone}
                    onChange={(e) =>
                      setReservationForm({ ...reservationForm, customerPhone: e.target.value })
                    }
                    placeholder="8765 4321"
                    className="w-full bg-transparent px-4 text-sm tabular-nums text-[#F4F2EC] placeholder:text-[#A19C92]/60"
                  />
                </div>
              </div>
            </div>

            <div>
              <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#A19C92]">
                <Users className="h-3.5 w-3.5 text-[#F2C81B]" strokeWidth={1.5} />
                <span>¿Cuántos vienen?</span>
              </span>
              <div className="mt-2 grid grid-cols-2 gap-2">
                {GUEST_OPTIONS.map((opt) => {
                  const selected = reservationForm.guests === opt;
                  return (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => setReservationForm({ ...reservationForm, guests: opt })}
                      className={cn(
                        'h-10 cursor-pointer rounded-full px-3 text-xs font-medium transition-colors duration-200',
                        selected
                          ? 'bg-[#F2C81B] font-semibold text-[#11100E]'
                          : 'bg-[#191713] text-[#A19C92] hover:bg-[#221F1A] hover:text-[#F4F2EC]'
                      )}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <label
                htmlFor="res-event"
                className="inline-flex items-center gap-1.5 text-xs font-medium text-[#A19C92]"
              >
                <Music2 className="h-3.5 w-3.5 text-[#F2C81B]" strokeWidth={1.5} />
                <span>Fecha o evento</span>
              </label>
              <select
                id="res-event"
                value={reservationForm.dayOrEvent}
                onChange={(e) =>
                  setReservationForm({ ...reservationForm, dayOrEvent: e.target.value })
                }
                className="mt-1.5 h-11 w-full rounded-full bg-[#191713] px-4 text-sm text-[#F4F2EC]"
              >
                {RESERVATION_EVENT_OPTIONS.map((option) => (
                  <option key={option} value={option} className="bg-[#11100E] text-[#F4F2EC]">
                    {option}
                  </option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="res-time"
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-[#A19C92]"
                >
                  <Clock className="h-3.5 w-3.5 text-[#F2C81B]" strokeWidth={1.5} />
                  <span>Hora de llegada</span>
                </label>
                <select
                  id="res-time"
                  value={reservationForm.time}
                  onChange={(e) =>
                    setReservationForm({ ...reservationForm, time: e.target.value })
                  }
                  className="mt-1.5 h-11 w-full rounded-full bg-[#191713] px-4 text-sm tabular-nums text-[#F4F2EC]"
                >
                  {RESERVATION_TIME_SLOTS.map((slot) => (
                    <option key={slot} value={slot} className="bg-[#11100E] text-[#F4F2EC]">
                      {slot} hrs
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <span className="block text-xs font-medium text-[#A19C92]">Sector preferido</span>
                <div className="mt-1.5 grid grid-cols-3 gap-1.5">
                  {ZONE_OPTIONS.map((zone) => {
                    const selected = reservationForm.zone === zone;
                    return (
                      <button
                        key={zone}
                        type="button"
                        onClick={() => setReservationForm({ ...reservationForm, zone })}
                        className={cn(
                          'h-11 cursor-pointer rounded-full text-xs font-medium transition-colors duration-200',
                          selected
                            ? 'bg-[#F2C81B] font-semibold text-[#11100E]'
                            : 'bg-[#191713] text-[#A19C92] hover:bg-[#221F1A] hover:text-[#F4F2EC]'
                        )}
                      >
                        {zone}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            <div>
              <label
                htmlFor="res-notes"
                className="inline-flex items-center gap-1.5 text-xs font-medium text-[#A19C92]"
              >
                <MessageSquare className="h-3.5 w-3.5 text-[#F2C81B]" strokeWidth={1.5} />
                <span>Comentarios o celebración (opcional)</span>
              </label>
              <textarea
                id="res-notes"
                rows={3}
                value={reservationForm.notes}
                onChange={(e) =>
                  setReservationForm({ ...reservationForm, notes: e.target.value })
                }
                placeholder="Ej. cumpleaños, terraza trasera, mesa amplia"
                className="mt-1.5 w-full resize-none rounded-2xl bg-[#191713] px-4 py-3 text-sm text-[#F4F2EC] placeholder:text-[#A19C92]/60 transition-colors duration-200 focus:bg-[#221F1A]"
              />
            </div>

            {reservationError ? (
              <p className="rounded-2xl bg-[#2A1E1B] px-4 py-2.5 text-xs text-[#F4F2EC]">
                {reservationError}
              </p>
            ) : null}
          </form>
        </div>

        {/* Sticky footer CTA */}
        <div className="border-t border-[#211E19] bg-[#0C0B09] px-6 py-5">
          <p className="text-center text-xs text-[#A19C92]">
            Confirmación directa con nuestro equipo en Colón 320, Limache
          </p>
          <Button
            type="submit"
            form="whatsapp-reservation-form"
            variant="primary"
            size="lg"
            className="mt-3 w-full"
          >
            <WhatsAppIcon className="h-4 w-4" />
            <span>Confirmar reserva por WhatsApp</span>
          </Button>
        </div>
      </aside>
    </div>
  );
}

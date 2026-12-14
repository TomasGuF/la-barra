import {
  ArrowUpRight,
  CalendarCheck,
  CalendarClock,
  Clock,
  MapPin,
  Phone,
} from 'lucide-react';
import { SectionEyebrow } from '@/components/ui/badge';
import {
  GoogleMapsIcon,
  InstagramIcon,
  WhatsAppIcon,
} from '@/components/ui/brand-icons';
import { Button, ButtonLink } from '@/components/ui/button';
import { SITE_CONFIG, type StoreStatus } from '@/data/config';
import { cn } from '@/lib/utils';

interface HoursLocationSectionProps {
  storeStatus: StoreStatus;
  onOpenReservation: () => void;
}

export function HoursLocationSection({
  storeStatus,
  onOpenReservation,
}: HoursLocationSectionProps) {
  const whatsappHref = `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(
    'Hola La Barra Limache, quiero consultar disponibilidad de mesas o próximos eventos.'
  )}`;

  return (
    <section
      id="horarios"
      className="scroll-mt-20 bg-[#0B0A08] py-20 text-[#F4F2EC] lg:py-28 no-print"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Clean nocturnal header paired with live status pill */}
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-xl">
            <SectionEyebrow>HORARIOS Y UBICACIÓN</SectionEyebrow>
            <h2 className="mt-3 font-display text-3xl font-bold text-[#F4F2EC] sm:text-4xl">
              Encuéntranos en calle Colón 320.
            </h2>
          </div>

          <div
            className={cn(
              'inline-flex w-fit items-center gap-2 rounded-full px-4 py-2 text-xs font-medium',
              storeStatus.isOpen
                ? 'bg-[#F2C81B]/16 text-[#F9DE59]'
                : 'bg-[#191714] text-[#A19C92]'
            )}
          >
            <Clock
              className={cn(
                'h-3.5 w-3.5',
                storeStatus.isOpen ? 'text-[#F2C81B]' : 'text-[#A19C92]'
              )}
              strokeWidth={1.6}
            />
            <span>{storeStatus.headline}</span>
          </div>
        </div>

        {/* Balanced 12-column nocturnal editorial layout */}
        <div className="mt-10 grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left column: Dark Schedule Card + Contact & Actions Card */}
          <div className="flex flex-col gap-5 lg:col-span-5">
            <div className="rounded-3xl bg-[#151411] p-6">
              <div className="flex items-center gap-3 border-b border-[#23201B] pb-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#1E1C17] text-[#F2C81B]">
                  <CalendarClock className="h-4 w-4" strokeWidth={1.6} />
                </div>
                <div>
                  <h3 className="font-display text-base font-semibold text-[#F4F2EC]">
                    Horarios de atención
                  </h3>
                  <p className="text-xs text-[#A19C92]">
                    Almuerzos, salón, terraza y barra nocturna
                  </p>
                </div>
              </div>

              <div className="mt-3 space-y-1">
                {SITE_CONFIG.schedule.map((row) => {
                  const isToday = row.dayIndex === storeStatus.todayIndex;
                  return (
                    <div
                      key={row.dayIndex}
                      className={cn(
                        'flex items-center justify-between gap-3 rounded-xl px-3.5 py-2.5 text-sm transition-colors duration-200',
                        isToday
                          ? 'bg-[#211D15] font-semibold text-[#F4F2EC]'
                          : 'text-[#A19C92]'
                      )}
                    >
                      <span className="flex items-center gap-2">
                        <span className={isToday ? 'text-[#F4F2EC]' : 'text-[#E3E0D8]'}>
                          {row.dayName}
                        </span>
                        {isToday ? (
                          <span className="rounded-full bg-[#F2C81B] px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.12em] text-[#11100E]">
                            Hoy
                          </span>
                        ) : null}
                      </span>
                      <span
                        className={cn(
                          'text-right tabular-nums text-xs',
                          isToday ? 'text-[#F9DE59]' : 'text-[#A19C92]'
                        )}
                      >
                        {row.display}
                      </span>
                    </div>
                  );
                })}
              </div>

              <p className="mt-4 border-t border-[#23201B] pt-3.5 text-[11px] leading-relaxed text-[#A19C92]">
                {SITE_CONFIG.serviceNotes.highlights}
              </p>
            </div>

            <div className="rounded-3xl bg-[#151411] p-6">
              <div className="space-y-2.5">
                <a
                  href={SITE_CONFIG.phoneHref}
                  className="group flex items-center justify-between gap-3 rounded-2xl bg-[#1C1A16] p-3.5 transition-colors duration-200 hover:bg-[#24211B]"
                >
                  <div className="flex items-center gap-3">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#13120F] text-[#F2C81B]">
                      <Phone className="h-4 w-4" strokeWidth={1.6} />
                    </span>
                    <div>
                      <p className="text-[11px] text-[#A19C92]">
                        Teléfono / WhatsApp oficial
                      </p>
                      <p className="text-sm font-semibold tabular-nums text-[#F4F2EC]">
                        {SITE_CONFIG.phoneDisplay}
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight
                    className="h-4 w-4 shrink-0 text-[#A19C92] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#F2C81B]"
                    strokeWidth={1.6}
                  />
                </a>

                <a
                  href={SITE_CONFIG.instagramUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex items-center justify-between gap-3 rounded-2xl bg-[#1C1A16] p-3.5 transition-colors duration-200 hover:bg-[#24211B]"
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#13120F] text-[#F4F2EC]">
                      <InstagramIcon className="h-4 w-4" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-[11px] text-[#A19C92]">
                        Instagram oficial
                      </p>
                      <p className="truncate text-sm font-semibold text-[#F4F2EC]">
                        {SITE_CONFIG.instagramHandle}
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight
                    className="h-4 w-4 shrink-0 text-[#A19C92] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#F2C81B]"
                    strokeWidth={1.6}
                  />
                </a>

                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex items-center justify-between gap-3 rounded-2xl bg-[#1C1A16] p-3.5 transition-colors duration-200 hover:bg-[#24211B]"
                >
                  <div className="flex items-center gap-3">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#13120F] text-[#25D366]">
                      <WhatsAppIcon className="h-4 w-4" />
                    </span>
                    <div>
                      <p className="text-[11px] text-[#A19C92]">
                        WhatsApp directo
                      </p>
                      <p className="text-sm font-semibold text-[#F4F2EC]">
                        Mesas, reservas y consultas
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight
                    className="h-4 w-4 shrink-0 text-[#A19C92] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#F2C81B]"
                    strokeWidth={1.6}
                  />
                </a>
              </div>

              <div className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                <Button variant="primary" size="default" onClick={onOpenReservation} className="w-full">
                  <CalendarCheck className="h-4 w-4" strokeWidth={1.7} />
                  <span>Reservar mesa</span>
                </Button>
                <ButtonLink
                  href={SITE_CONFIG.googleMapsUrl}
                  target="_blank"
                  rel="noreferrer"
                  variant="darkSurface"
                  size="default"
                  className="w-full"
                >
                  <GoogleMapsIcon className="h-4 w-4" />
                  <span>Cómo llegar</span>
                </ButtonLink>
              </div>
            </div>
          </div>

          {/* Right column: Nocturnal dark-styled Google Map + floating obsidian address card */}
          <div className="relative isolate overflow-hidden rounded-3xl bg-[#151411] lg:col-span-7">
            <iframe
              title="Ubicación de La Barra Limache en Colón 320, Limache"
              src={SITE_CONFIG.googleMapsEmbedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="dark-map-frame block h-[420px] w-full border-0 sm:h-[480px] lg:h-full lg:min-h-[580px]"
            />

            <div className="absolute right-4 bottom-4 left-4 z-10 flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-[#0E0D0B]/95 px-5 py-4 text-[#F4F2EC] ring-1 ring-[#FFFFFF]/8 sm:right-auto sm:max-w-md">
              <div className="flex items-start gap-3">
                <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#F2C81B]/18 text-[#F2C81B]">
                  <MapPin className="h-4 w-4" strokeWidth={1.6} />
                </span>
                <div>
                  <p className="font-display text-sm font-semibold text-[#F4F2EC]">
                    Colón 320, Limache
                  </p>
                  <p className="mt-0.5 text-xs text-[#A19C92]">
                    Región de Valparaíso · Estacionamiento gratuito
                  </p>
                </div>
              </div>

              <a
                href={SITE_CONFIG.googleMapsUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full bg-[#1C1A16] px-3.5 py-2 text-xs font-medium text-[#F4F2EC] transition-colors duration-200 hover:bg-[#F2C81B] hover:text-[#11100E]"
              >
                <GoogleMapsIcon className="h-3.5 w-3.5" />
                <span>Abrir mapa</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

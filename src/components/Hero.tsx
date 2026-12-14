import { ArrowDown, ArrowRight, CalendarCheck } from 'lucide-react';
import { Button, ButtonLink } from '@/components/ui/button';
import { LaBarraHeroMark } from '@/components/ui/labarra-hero-mark';
import { SITE_CONFIG } from '@/data/config';
import { isModifiedClick } from '@/utils/navigation';

interface HeroProps {
  onOpenReservation: () => void;
  onOpenCarta: () => void;
}

export function Hero({ onOpenReservation, onOpenCarta }: HeroProps) {
  return (
    <section
      id="inicio"
      className="relative flex min-h-[94vh] flex-col items-center justify-center overflow-hidden bg-[#12110E] pt-24 pb-24 text-[#F6F5F0] sm:pt-28 sm:pb-28 no-print"
    >
      {/* Atmospheric bar interior dissolving seamlessly into #12110E (Destacados) */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <img
          src="/images/hero-bar.jpg"
          alt=""
          fetchPriority="high"
          decoding="sync"
          className="h-full w-full object-cover object-center"
          style={{
            WebkitMaskImage:
              'linear-gradient(to bottom, rgba(0, 0, 0, 1) 0%, rgba(0, 0, 0, 0.9) 46%, rgba(0, 0, 0, 0.36) 74%, rgba(0, 0, 0, 0) 94%)',
            maskImage:
              'linear-gradient(to bottom, rgba(0, 0, 0, 1) 0%, rgba(0, 0, 0, 0.9) 46%, rgba(0, 0, 0, 0.36) 74%, rgba(0, 0, 0, 0) 94%)',
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background: [
              'linear-gradient(to bottom, rgba(10, 9, 7, 0.72) 0%, rgba(11, 10, 8, 0.22) 22%, rgba(15, 14, 11, 0.26) 48%, rgba(18, 17, 14, 0.68) 72%, rgba(18, 17, 14, 0.94) 86%, #12110E 96%, #12110E 100%)',
              'radial-gradient(ellipse 74% 64% at 50% 40%, rgba(11, 10, 8, 0.54) 0%, rgba(18, 17, 14, 0.9) 100%)',
            ].join(', '),
          }}
        />
      </div>

      {/* Centered minimalist editorial composition with pure-vector official La Barra crest */}
      <div className="relative z-10 mx-auto flex w-full max-w-4xl flex-col items-center px-5 text-center sm:px-8">
        <p className="eyebrow text-[#F4F2EC]/72">{SITE_CONFIG.eyebrowLocation}</p>

        <h1
          className="mt-4 w-full sm:mt-5"
          aria-label="La Barra — Restobar · Limache · Desde 2014"
        >
          <LaBarraHeroMark />
          <span className="sr-only">La Barra — Restobar · Limache · Desde 2014</span>
        </h1>

        {/* Two serene Flow Hover rounded pill CTAs */}
        <div className="mt-7 flex flex-wrap items-center justify-center gap-3 sm:mt-8">
          <ButtonLink
            href="/carta"
            variant="primary"
            size="lg"
            onClick={(e) => {
              if (isModifiedClick(e)) return;
              e.preventDefault();
              onOpenCarta();
            }}
          >
            <span>Ver carta</span>
            <ArrowRight
              className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
              strokeWidth={1.7}
            />
          </ButtonLink>

          <Button variant="heroGhost" size="lg" onClick={onOpenReservation}>
            <CalendarCheck className="h-4 w-4" strokeWidth={1.6} />
            <span>Reservar mesa</span>
          </Button>
        </div>

        {/* Quiet architectural service cadence (100% real verified services) */}
        <p className="mt-8 text-[11px] font-medium uppercase tracking-[0.26em] text-[#F4F2EC]/55 sm:mt-9">
          Almuerzos · Barra · Terraza · Eventos
        </p>
      </div>

      {/* Subtle scroll cue */}
      <ButtonLink
        href="#destacados"
        variant="iconDark"
        size="icon"
        aria-label="Explorar destacados"
        className="relative z-10 mt-8 bg-[#FFFFFF]/10 text-[#F4F2EC] backdrop-blur-xs sm:mt-9"
      >
        <ArrowDown className="h-4 w-4" strokeWidth={1.6} />
      </ButtonLink>
    </section>
  );
}

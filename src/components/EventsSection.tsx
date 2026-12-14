import {
  ArrowRight,
  ArrowUpRight,
  Play,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { SectionEyebrow } from '@/components/ui/badge';
import { InstagramIcon } from '@/components/ui/brand-icons';
import { Button, ButtonLink } from '@/components/ui/button';
import { SITE_CONFIG } from '@/data/config';
import { NIGHT_EVENTS, type NightEvent } from '@/data/events';

interface EventsSectionProps {
  onReserveEvent: (event: NightEvent) => void;
}

interface NightReelCardProps {
  event: NightEvent;
  onReserve: (event: NightEvent) => void;
  onOpenInstagramModal: (event: NightEvent) => void;
}

/**
 * Unified nocturnal night card: combines evergreen night info + scroll-autoplay native HTML5 <video>
 * (gracefully falls back to crisp editorial photography + Instagram Reel viewer when MP4 isn't added yet).
 */
function NightReelCard({ event, onReserve, onOpenInstagramModal }: NightReelCardProps) {
  const cardRef = useRef<HTMLElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [videoAvailable, setVideoAvailable] = useState(false);
  const [videoFailed, setVideoFailed] = useState(false);
  const [isMuted, setIsMuted] = useState(true);

  useEffect(() => {
    const el = cardRef.current;
    const video = videoRef.current;
    if (!el || !video || !videoAvailable || videoFailed) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          void video.play().catch(() => {});
        } else {
          video.pause();
        }
      },
      { threshold: 0.45 }
    );

    observer.observe(el);
    return () => {
      observer.disconnect();
      video.pause();
    };
  }, [videoAvailable, videoFailed]);

  const toggleMute = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    const video = videoRef.current;
    if (!video) return;
    const nextMuted = !isMuted;
    video.muted = nextMuted;
    setIsMuted(nextMuted);
    if (!nextMuted) {
      void video.play().catch(() => {});
    }
  };

  return (
    <article
      ref={cardRef}
      className="group relative flex aspect-[4/5] w-full flex-col justify-between overflow-hidden rounded-3xl bg-[#191714] p-6 text-[#F4F2EC]"
    >
      {/* Poster photography backdrop */}
      <img
        src={event.posterImage}
        alt={event.title}
        loading="lazy"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-82 transition-transform duration-700 ease-out group-hover:scale-105"
      />

      {/* Native HTML5 scroll-autoplay video layer (auto-activates when /public/videos/reel-0X.mp4 exists) */}
      {!videoFailed ? (
        <video
          ref={videoRef}
          src={event.videoSrc}
          poster={event.posterImage}
          muted={isMuted}
          loop
          playsInline
          preload="metadata"
          onLoadedData={() => setVideoAvailable(true)}
          onError={() => {
            setVideoAvailable(false);
            setVideoFailed(true);
          }}
          className={`pointer-events-none absolute inset-0 h-full w-full object-cover transition-opacity duration-500 ${
            videoAvailable ? 'opacity-100' : 'opacity-0'
          }`}
        />
      ) : null}

      {/* Smooth dark editorial scrim */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-linear-to-t from-[#090807]/95 via-[#090807]/30 to-[#090807]/55"
      />

      {/* Top row: quiet day + time cadence & audio/play control */}
      <div className="relative z-10 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2.5">
          <span className="rounded-full bg-[#F2C81B] px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#11100E]">
            {event.dateBadge}
          </span>
          <span className="text-[11px] font-medium tabular-nums text-[#F4F2EC]/80">
            {event.time}
          </span>
        </div>

        {videoAvailable ? (
          <button
            type="button"
            onClick={toggleMute}
            aria-label={isMuted ? 'Activar sonido del video' : 'Silenciar video'}
            className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-[#0E0D0B]/70 text-[#F4F2EC] backdrop-blur-xs transition-colors duration-200 hover:bg-[#F2C81B] hover:text-[#11100E]"
          >
            {isMuted ? (
              <VolumeX className="h-3.5 w-3.5" strokeWidth={1.6} />
            ) : (
              <Volume2 className="h-3.5 w-3.5" strokeWidth={1.6} />
            )}
          </button>
        ) : (
          <button
            type="button"
            onClick={() => onOpenInstagramModal(event)}
            aria-label={`Ver reel de ${event.title}`}
            title="Ver reel oficial"
            className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-[#FFFFFF]/14 text-[#F4F2EC] backdrop-blur-xs transition-colors duration-200 hover:bg-[#F2C81B] hover:text-[#11100E]"
          >
            <Play className="ml-0.5 h-3.5 w-3.5 fill-current" strokeWidth={1.5} />
          </button>
        )}
      </div>

      {/* Bottom: calm editorial title + single caption + subtle action row */}
      <div className="relative z-10">
        <h3 className="font-display text-xl font-bold leading-snug text-[#F4F2EC]">
          {event.title}
        </h3>
        <p className="mt-1.5 text-xs leading-relaxed text-[#F4F2EC]/78 sm:text-[13px]">
          {event.caption}
        </p>

        <div className="mt-5 flex items-center justify-between gap-3 border-t border-[#FFFFFF]/12 pt-4">
          <button
            type="button"
            onClick={() => onReserve(event)}
            className="group/btn inline-flex cursor-pointer items-center gap-1.5 text-xs font-semibold text-[#F2C81B] transition-colors duration-200 hover:text-[#FFFFFF]"
          >
            <span>Reservar mesa</span>
            <ArrowRight
              className="h-3.5 w-3.5 transition-transform duration-200 group-hover/btn:translate-x-0.5"
              strokeWidth={1.7}
            />
          </button>

          <a
            href={event.instagramUrl}
            target="_blank"
            rel="noreferrer"
            aria-label={`Ver ${event.title} en Instagram`}
            className="inline-flex items-center gap-1 text-[11px] font-medium text-[#F4F2EC]/70 transition-colors duration-200 hover:text-[#F4F2EC]"
          >
            <InstagramIcon className="h-3.5 w-3.5" />
            <span>Reel</span>
            <ArrowUpRight className="h-3 w-3" strokeWidth={1.6} />
          </a>
        </div>
      </div>
    </article>
  );
}

export function EventsSection({ onReserveEvent }: EventsSectionProps) {
  const [activeReel, setActiveReel] = useState<NightEvent | null>(null);

  useEffect(() => {
    if (!activeReel) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveReel(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [activeReel]);

  return (
    <section
      id="eventos"
      className="scroll-mt-20 bg-[#12110E] py-20 text-[#F4F2EC] lg:py-28 no-print"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Clean nocturnal header */}
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-xl">
            <SectionEyebrow>LA NOCHE EN LA BARRA</SectionEyebrow>
            <h2 className="mt-3 font-display text-3xl font-bold text-[#F4F2EC] sm:text-4xl">
              Shows, DJ y barra hasta las 02:30.
            </h2>
          </div>

          <ButtonLink
            href={SITE_CONFIG.instagramUrl}
            target="_blank"
            rel="noreferrer"
            variant="darkSurface"
            size="sm"
          >
            <InstagramIcon className="h-3.5 w-3.5" />
            <span>{SITE_CONFIG.instagramHandle}</span>
            <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.6} />
          </ButtonLink>
        </div>

        {/* Unified 3-column nocturnal showcase — zero duplicate text list */}
        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-3">
          {NIGHT_EVENTS.map((ev) => (
            <NightReelCard
              key={ev.id}
              event={ev}
              onReserve={onReserveEvent}
              onOpenInstagramModal={setActiveReel}
            />
          ))}
        </div>

        {/* Quiet evergreen footer note linking to Instagram for weekly flyers */}
        <p className="mt-8 text-center text-xs leading-relaxed text-[#A19C92] sm:text-sm">
          Fechas especiales, bandas invitadas y concursos de cada semana en{' '}
          <a
            href={SITE_CONFIG.instagramUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 font-medium text-[#F4F2EC] underline decoration-[#F2C81B]/50 underline-offset-4 transition-colors duration-200 hover:text-[#F2C81B]"
          >
            <span>{SITE_CONFIG.instagramHandle}</span>
            <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.6} />
          </a>
        </p>
      </div>

      {/* Official Instagram Reel viewer modal (used while MP4 files aren't uploaded) */}
      {activeReel ? (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#060504]/88 p-4 no-print"
          role="dialog"
          aria-modal="true"
          aria-label={activeReel.title}
          onClick={(e) => {
            if (e.target === e.currentTarget) setActiveReel(null);
          }}
        >
          <div className="w-full max-w-[400px] overflow-hidden rounded-3xl bg-[#12110E] text-[#F4F2EC]">
            <div className="flex items-center justify-between border-b border-[#221F1A] px-5 py-4">
              <div className="min-w-0">
                <p className="truncate font-display text-sm font-semibold text-[#F4F2EC]">
                  {activeReel.title}
                </p>
                <p className="text-[11px] text-[#A19C92]">
                  {SITE_CONFIG.instagramHandle} · {activeReel.dateBadge}
                </p>
              </div>
              <Button
                variant="iconDark"
                size="icon-sm"
                onClick={() => setActiveReel(null)}
                aria-label="Cerrar reel"
              >
                <X className="h-4 w-4" strokeWidth={1.6} />
              </Button>
            </div>

            <div className="bg-[#090807]">
              <iframe
                title={`Reel de Instagram: ${activeReel.title}`}
                src={activeReel.embedUrl}
                className="block h-[600px] max-h-[75vh] w-full border-0 bg-[#12110E]"
                allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
                allowFullScreen
              />
            </div>

            <div className="flex items-center justify-between gap-3 border-t border-[#221F1A] px-5 py-3.5">
              <span className="truncate text-xs text-[#A19C92]">
                Reel oficial en Instagram
              </span>
              <ButtonLink
                href={activeReel.instagramUrl}
                target="_blank"
                rel="noreferrer"
                variant="primary"
                size="sm"
              >
                <span>Abrir en Instagram</span>
                <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.6} />
              </ButtonLink>
            </div>
          </div>
        </div>
      ) : null}
    </section>
  );
}

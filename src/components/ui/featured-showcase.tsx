import {
  ArrowRight,
  CalendarCheck,
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
  Star,
} from 'lucide-react';
import { useCallback, useEffect, useRef, useState } from 'react';
import { GoogleMapsIcon } from '@/components/ui/brand-icons';
import { Button } from '@/components/ui/button';
import { SITE_CONFIG, formatCLP } from '@/data/config';
import type { FeaturedFamily, MenuCategory } from '@/data/menu';
import { cn } from '@/lib/utils';

export interface FeaturedShowcaseProps {
  items: FeaturedFamily[];
  onSelectCategory: (category: MenuCategory) => void;
  onOpenReservation: () => void;
  autoplayDelay?: number;
  className?: string;
}

const FIVE_STARS = [0, 1, 2, 3, 4] as const;

export function FeaturedShowcase({
  items,
  onSelectCategory,
  onOpenReservation,
  autoplayDelay = 5600,
  className,
}: FeaturedShowcaseProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const touchStartXRef = useRef<number | null>(null);

  const [current, setCurrent] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [isInView, setIsInView] = useState(false);

  const count = items.length;

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsInView(Boolean(entry?.isIntersecting));
      },
      { threshold: 0.2 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const isAutoplayActive = isInView && !isPaused && !isHovered && count > 1;

  useEffect(() => {
    if (!isAutoplayActive) return;
    const id = window.setTimeout(() => {
      setCurrent((prev) => (prev + 1) % count);
    }, autoplayDelay);
    return () => window.clearTimeout(id);
  }, [isAutoplayActive, current, count, autoplayDelay]);

  const goTo = useCallback(
    (index: number) => {
      setCurrent(((index % count) + count) % count);
    },
    [count]
  );

  const goPrev = useCallback(() => {
    setCurrent((prev) => (prev - 1 + count) % count);
  }, [count]);

  const goNext = useCallback(() => {
    setCurrent((prev) => (prev + 1) % count);
  }, [count]);

  const togglePause = useCallback(() => {
    setIsPaused((prev) => !prev);
  }, []);

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    touchStartXRef.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    if (touchStartXRef.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartXRef.current;
    const delta = endX - touchStartXRef.current;
    touchStartXRef.current = null;
    if (Math.abs(delta) > 42) {
      if (delta < 0) goNext();
      else goPrev();
    }
  };

  const activeItem = items[current] ?? items[0];

  return (
    <div
      ref={containerRef}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={cn(
        'mx-auto flex max-w-6xl flex-col gap-12 px-5 sm:px-8 lg:gap-14',
        className
      )}
    >
      {/* Top Row: Staggered nocturnal editorial spotlight + silky optical crossfade circular stage */}
      <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="flex w-full flex-col justify-center gap-5 max-lg:items-center lg:col-span-7">
          <div
            key={activeItem.id}
            className="flex min-h-[212px] w-full flex-col justify-center gap-5 max-lg:items-center sm:min-h-[224px]"
          >
            <p className="eyebrow featured-copy-enter text-[#F2C81B]">
              DESTACADOS · {activeItem.tag} ·{' '}
              <span className="tabular-nums text-[#A19C92]">
                Desde {formatCLP(activeItem.fromPrice)}
              </span>
            </p>

            <h2 className="featured-copy-enter featured-copy-delay-1 font-display text-3xl leading-[1.12] font-bold text-balance text-[#F4F2EC] max-lg:text-center sm:text-4xl lg:text-[44px]">
              {activeItem.title}
            </h2>

            <p className="featured-copy-enter featured-copy-delay-2 max-w-xl text-base leading-relaxed text-[#A19C92] max-lg:text-center sm:text-lg">
              {activeItem.description}
            </p>
          </div>

          <div className="mt-1 flex flex-wrap items-center gap-3 max-lg:justify-center">
            <Button
              variant="primary"
              size="lg"
              onClick={() => onSelectCategory(activeItem.targetCategory)}
            >
              <span
                key={`cta-${activeItem.id}`}
                className="featured-review-enter inline-block"
              >
                {activeItem.linkLabel}
              </span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5"
                strokeWidth={1.7}
              />
            </Button>

            <Button variant="darkSurface" size="lg" onClick={onOpenReservation}>
              <CalendarCheck className="h-4 w-4" strokeWidth={1.6} />
              <span>Reservar mesa</span>
            </Button>
          </div>
        </div>

        {/* Right: Sculptural circular optical crossfade stage (smooth depth, scale & blur dissolve) */}
        <div
          className="flex w-full items-center justify-center py-4 lg:col-span-5"
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          aria-label="Especialidades destacadas de La Barra"
        >
          <div className="relative flex items-center justify-center">
            {/* Soft warm nocturnal backlight behind the circular frame */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-6 rounded-full opacity-80 blur-3xl transition-opacity duration-700"
              style={{
                background:
                  'radial-gradient(circle, rgba(242, 200, 27, 0.14) 0%, rgba(242, 200, 27, 0.03) 48%, rgba(18, 17, 14, 0) 72%)',
              }}
            />

            {/* Delicate architectural outer orbit ring */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-3 rounded-full border border-[#F2C81B]/12 transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
              style={{ transform: `rotate(${current * 18}deg)` }}
            />

            {/* Main stacked circular frame */}
            <div className="relative size-64 overflow-hidden rounded-full bg-[#191714] ring-8 ring-[#1E1C17] shadow-[0_28px_64px_rgba(0,0,0,0.62)] sm:size-76 lg:size-80">
              {items.map((item, index) => {
                const isActive = index === current;
                return (
                  <img
                    key={item.id}
                    src={item.plateImage}
                    alt={item.title}
                    aria-hidden={!isActive}
                    className={cn(
                      'absolute inset-0 h-full w-full object-cover contrast-[1.04] saturate-[1.04] transition-[opacity,transform,filter] duration-[680ms] ease-[cubic-bezier(0.22,1,0.36,1)] will-change-[opacity,transform]',
                      isActive
                        ? 'z-10 scale-100 opacity-100 blur-0'
                        : 'pointer-events-none z-0 scale-[1.07] opacity-0 blur-[3px]'
                    )}
                  />
                );
              })}

              {/* Subtle inner glass rim for depth */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 z-20 rounded-full ring-1 ring-inset ring-[#FFFFFF]/10"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Row: Nocturnal 4-pedestal selector + Verified 5-Star Google Review Card */}
      <div className="grid grid-cols-1 items-end gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="w-full max-lg:order-2 lg:col-span-7">
          <div className="mb-4 flex items-center justify-between">
            <span className="text-xs font-medium tabular-nums text-[#A19C92]">
              {String(current + 1).padStart(2, '0')} / {String(items.length).padStart(2, '0')}
            </span>
            <div className="flex items-center gap-1.5">
              <Button
                variant="iconDark"
                size="icon-sm"
                onClick={togglePause}
                aria-label={isPaused ? 'Reanudar destacados' : 'Pausar destacados'}
              >
                {isPaused ? (
                  <Play className="h-3.5 w-3.5" strokeWidth={1.6} />
                ) : (
                  <Pause className="h-3.5 w-3.5" strokeWidth={1.6} />
                )}
              </Button>
              <Button
                variant="iconDark"
                size="icon-sm"
                onClick={goPrev}
                aria-label="Destacado anterior"
              >
                <ChevronLeft className="h-4 w-4" strokeWidth={1.6} />
              </Button>
              <Button
                variant="iconDark"
                size="icon-sm"
                onClick={goNext}
                aria-label="Destacado siguiente"
              >
                <ChevronRight className="h-4 w-4" strokeWidth={1.6} />
              </Button>
            </div>
          </div>

          <div
            className="grid grid-cols-2 gap-3.5 sm:grid-cols-4 sm:gap-4"
            role="tablist"
            aria-label="Selector de especialidades destacadas"
          >
            {items.map((item, index) => {
              const isSelected = current === index;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => goTo(index)}
                  className="group/thumb flex w-full cursor-pointer flex-col items-center focus-visible:outline-none"
                >
                  <div className="relative mx-auto flex h-30 w-full max-w-[152px] items-start justify-center pt-1 sm:h-32">
                    {/* Fluid responsive slanted pedestal SVG in deep obsidian */}
                    <div
                      className={cn(
                        'pointer-events-none absolute inset-x-0 bottom-0 z-0 transition-[color,transform,filter] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]',
                        isSelected
                          ? 'text-[#F2C81B] drop-shadow-[0_10px_24px_rgba(242,200,27,0.12)]'
                          : 'text-[#26231D] group-hover/thumb:text-[#4B4539]'
                      )}
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 161 92"
                        fill="none"
                        className="block h-auto w-full"
                        aria-hidden="true"
                      >
                        <path
                          d="M1.2 80.5L1 39.8C0.98 35.1 4.3 31.0 8.9 30.1L148.2 1.2C154.3 -0.05 160 4.6 160 10.9V80.6C160 86.1 155.6 90.5 150.1 90.5L11.1 90.3C5.6 90.3 1.2 85.9 1.2 80.5Z"
                          fill={isSelected ? '#211E17' : 'rgba(25, 23, 20, 0.72)'}
                          stroke="currentColor"
                          strokeWidth={isSelected ? '1.6' : '1.1'}
                          className="transition-[fill,stroke-width] duration-500"
                        />
                      </svg>
                    </div>

                    {/* Circular dish photo lifting gracefully above the dark pedestal */}
                    <div
                      className={cn(
                        'relative z-10 size-20 overflow-hidden rounded-full bg-[#1C1A16] shadow-[0_12px_26px_rgba(0,0,0,0.5)] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] sm:size-21',
                        isSelected
                          ? '-translate-y-2 scale-[1.07] opacity-100 ring-[3px] ring-[#F2C81B]/75 shadow-[0_16px_30px_rgba(0,0,0,0.65)]'
                          : 'opacity-72 ring-4 ring-[#191714] group-hover/thumb:-translate-y-1 group-hover/thumb:scale-[1.03] group-hover/thumb:opacity-100'
                      )}
                    >
                      <img
                        src={item.plateImage}
                        alt={item.shortLabel}
                        className={cn(
                          'h-full w-full object-cover contrast-[1.03] saturate-[1.04] transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]',
                          isSelected
                            ? 'scale-105'
                            : 'scale-100 group-hover/thumb:scale-105'
                        )}
                      />
                    </div>
                  </div>

                  <span
                    className={cn(
                      'mt-2.5 text-xs font-medium transition-colors duration-300',
                      isSelected
                        ? 'font-semibold text-[#F2C81B]'
                        : 'text-[#A19C92] group-hover/thumb:text-[#F4F2EC]'
                    )}
                  >
                    {item.shortLabel}
                  </span>

                  {/* Subtle architectural indicator / progress filament */}
                  <span
                    aria-hidden="true"
                    className="mt-1.5 h-[2px] w-8 overflow-hidden rounded-full bg-[#24211B]"
                  >
                    {isSelected ? (
                      <span
                        key={`prog-${current}-${isAutoplayActive ? 'run' : 'hold'}`}
                        className={cn(
                          'block h-full w-full rounded-full bg-[#F2C81B]',
                          isAutoplayActive ? 'featured-progress-bar' : 'scale-x-100'
                        )}
                        style={
                          isAutoplayActive
                            ? { animationDuration: `${autoplayDelay}ms` }
                            : undefined
                        }
                      />
                    ) : null}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right: Dark Verified 5-Star Google Review Card with smooth synchronized dissolve */}
        <div className="w-full lg:col-span-5">
          <div className="rounded-2xl bg-[#191714] p-5 ring-1 ring-[#FFFFFF]/[0.04] sm:p-6">
            <div className="flex items-center justify-between gap-3">
              <div
                className="flex items-center gap-1"
                aria-label={`Calificación ${activeItem.guestRating} de 5 estrellas en Google`}
              >
                {FIVE_STARS.map((starIdx) => (
                  <Star
                    key={starIdx}
                    className="h-4 w-4 fill-[#F2C81B] text-[#F2C81B]"
                    strokeWidth={1.5}
                  />
                ))}
                <span className="ml-1.5 text-xs font-semibold tabular-nums text-[#F4F2EC]">
                  5.0
                </span>
              </div>

              <a
                href={SITE_CONFIG.googleMapsUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-[11px] font-medium text-[#A19C92] transition-colors duration-200 hover:text-[#F2C81B]"
              >
                <GoogleMapsIcon className="h-3.5 w-3.5 shrink-0" />
                <span>
                  Google · {SITE_CONFIG.googleRating} ({SITE_CONFIG.googleReviewsCount})
                </span>
              </a>
            </div>

            <div key={`review-${activeItem.id}`} className="featured-review-enter">
              <p className="mt-4 min-h-[4.75rem] text-sm leading-relaxed text-[#F4F2EC]/92">
                “{activeItem.guestComment}”
              </p>

              <div className="mt-4 flex items-center gap-3 border-t border-[#25221C] pt-3">
                <div
                  className="flex size-9 shrink-0 items-center justify-center rounded-full bg-[#F2C81B] text-xs font-semibold tracking-wider text-[#11100E]"
                  aria-hidden="true"
                >
                  {activeItem.guestInitials}
                </div>
                <div className="min-w-0">
                  <p className="truncate text-xs font-semibold text-[#F4F2EC]">
                    {activeItem.guestName}
                  </p>
                  <p className="truncate text-[11px] text-[#A19C92]">
                    {activeItem.guestDate}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

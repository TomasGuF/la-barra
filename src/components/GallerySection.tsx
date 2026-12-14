import useEmblaCarousel from 'embla-carousel-react';
import { ArrowRight } from 'lucide-react';
import { useCallback, useEffect, useRef, useState } from 'react';
import { SectionEyebrow } from '@/components/ui/badge';
import { Button, ButtonLink } from '@/components/ui/button';
import { formatCLP } from '@/data/config';
import { GALLERY_SLIDES, MENU_CATEGORIES, type MenuCategory } from '@/data/menu';
import { cn } from '@/lib/utils';
import { isModifiedClick } from '@/utils/navigation';

interface GallerySectionProps {
  onJumpToDish: (category: MenuCategory, menuItemId: string) => void;
  onOpenCarta: () => void;
}

const SLIDE_DURATION_MS = 5500;

export function GallerySection({ onJumpToDish, onOpenCarta }: GallerySectionProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true });
  const [activeIndex, setActiveIndex] = useState(0);
  const [isInteracting, setIsInteracting] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  const total = GALLERY_SLIDES.length;
  const current = GALLERY_SLIDES[activeIndex] ?? GALLERY_SLIDES[0];
  const currentCategoryLabel =
    MENU_CATEGORIES.find((c) => c.id === current.category)?.label ?? '';

  useEffect(() => {
    if (!emblaApi) return;
    const onSelect = () => setActiveIndex(emblaApi.selectedScrollSnap());
    const onPointerDown = () => setIsInteracting(true);
    const onPointerUp = () => setIsInteracting(false);

    onSelect();
    emblaApi.on('select', onSelect);
    emblaApi.on('pointerDown', onPointerDown);
    emblaApi.on('pointerUp', onPointerUp);

    return () => {
      emblaApi.off('select', onSelect);
      emblaApi.off('pointerDown', onPointerDown);
      emblaApi.off('pointerUp', onPointerUp);
    };
  }, [emblaApi]);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => setIsVisible(Boolean(entry?.isIntersecting)),
      { threshold: 0.2 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isVisible || isInteracting || !emblaApi) return;
    const timer = window.setTimeout(() => {
      emblaApi.scrollNext();
    }, SLIDE_DURATION_MS);

    return () => window.clearTimeout(timer);
  }, [isVisible, isInteracting, activeIndex, emblaApi]);

  const goTo = useCallback(
    (index: number) => {
      emblaApi?.scrollTo(index);
    },
    [emblaApi]
  );

  const handleKeyDown = (event: React.KeyboardEvent<HTMLElement>) => {
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      emblaApi?.scrollPrev();
    } else if (event.key === 'ArrowRight') {
      event.preventDefault();
      emblaApi?.scrollNext();
    }
  };

  const counterLabel = `${String(activeIndex + 1).padStart(2, '0')} / ${String(total).padStart(2, '0')}`;

  return (
    <section
      ref={sectionRef}
      id="galeria"
      onKeyDown={handleKeyDown}
      className="scroll-mt-20 bg-[#0B0A08] py-20 text-[#F4F2EC] lg:py-28 no-print"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <SectionEyebrow dark>GALERÍA DE BARRA Y COCINA</SectionEyebrow>
            <h2 className="mt-3 font-display text-3xl font-bold text-[#F4F2EC] sm:text-4xl">
              Directo desde nuestra barra.
            </h2>
          </div>

          <ButtonLink
            href="/carta"
            variant="darkSurface"
            size="sm"
            onClick={(e) => {
              if (isModifiedClick(e)) return;
              e.preventDefault();
              onOpenCarta();
            }}
          >
            <span>Ver carta completa</span>
            <ArrowRight
              className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
              strokeWidth={1.6}
            />
          </ButtonLink>
        </div>

        <div
          className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12"
          onMouseEnter={() => setIsInteracting(true)}
          onMouseLeave={() => setIsInteracting(false)}
        >
          {/* Left: Native swipeable photo frame + minimal indicator dots */}
          <div className="lg:col-span-7">
            <div className="relative overflow-hidden rounded-2xl bg-[#181613]">
              <div
                ref={emblaRef}
                className="cursor-grab overflow-hidden select-none active:cursor-grabbing"
                role="region"
                aria-roledescription="carousel"
                aria-label="Galería deslizable de cócteles y platos de La Barra"
              >
                <div className="flex">
                  {GALLERY_SLIDES.map((slide, idx) => (
                    <div
                      key={slide.id}
                      className="min-w-0 shrink-0 grow-0 basis-full"
                      role="group"
                      aria-roledescription="slide"
                    >
                      <img
                        src={slide.image}
                        alt={slide.title}
                        draggable={false}
                        loading={idx === 0 ? 'eager' : 'lazy'}
                        className="aspect-[4/3] w-full object-cover contrast-[1.03] saturate-[1.04]"
                      />
                    </div>
                  ))}
                </div>
              </div>

              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-linear-to-t from-[#0A0907]/72 to-transparent"
              />

              {/* Minimalist pagination dots */}
              <div
                className="absolute inset-x-0 bottom-4 z-10 flex items-center justify-center gap-1.5"
                role="tablist"
                aria-label="Seleccionar fotografía"
              >
                {GALLERY_SLIDES.map((slide, idx) => {
                  const isActive = idx === activeIndex;
                  return (
                    <button
                      key={slide.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      aria-label={`Ver ${slide.title}`}
                      onClick={() => goTo(idx)}
                      className="flex cursor-pointer items-center justify-center py-1.5"
                    >
                      <span
                        className={cn(
                          'block h-1.5 rounded-full transition-[width,background-color] duration-300',
                          isActive
                            ? 'w-5 bg-[#F2C81B]'
                            : 'w-1.5 bg-[#FFFFFF]/45 hover:bg-[#FFFFFF]/80'
                        )}
                      />
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right: Editorial dish details + subtle 8-item visual selector */}
          <div className="flex flex-col justify-between lg:col-span-5">
            <div key={current.id} className="gallery-text-enter">
              <p className="text-xs font-medium uppercase tracking-[0.2em] tabular-nums text-[#A19C92]">
                <span>{counterLabel}</span>
                {currentCategoryLabel ? (
                  <>
                    <span className="mx-2 text-[#F2C81B]">·</span>
                    <span>{currentCategoryLabel}</span>
                  </>
                ) : null}
              </p>

              <div className="mt-3.5 flex items-baseline justify-between gap-4">
                <h3 className="font-display text-2xl font-bold text-[#F4F2EC] sm:text-[28px]">
                  {current.title}
                </h3>
                <span className="shrink-0 text-base font-semibold tabular-nums text-[#F2C81B] sm:text-lg">
                  {formatCLP(current.price)}
                </span>
              </div>

              <p className="mt-3 min-h-[3rem] text-sm leading-relaxed text-[#A19C92]">
                {current.ingredients}
              </p>

              <div className="mt-6">
                <Button
                  variant="primary"
                  size="lg"
                  onClick={() => onJumpToDish(current.category, current.menuItemId)}
                >
                  <span>Ver en la carta</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                    strokeWidth={1.7}
                  />
                </Button>
              </div>
            </div>

            <div className="mt-8">
              <p className="mb-3 text-[11px] uppercase tracking-[0.2em] text-[#A19C92]">
                SELECCIÓN · DESLIZA O ELIGE
              </p>

              <div className="grid grid-cols-4 gap-2.5">
                {GALLERY_SLIDES.map((slide, idx) => {
                  const isActive = idx === activeIndex;
                  return (
                    <button
                      key={slide.id}
                      type="button"
                      onClick={() => goTo(idx)}
                      className={cn(
                        'group relative cursor-pointer overflow-hidden rounded-xl bg-[#1C1A16] transition-opacity duration-300',
                        isActive
                          ? 'opacity-100 ring-2 ring-[#F2C81B] ring-offset-2 ring-offset-[#11100E]'
                          : 'opacity-50 hover:opacity-90'
                      )}
                      aria-label={`Seleccionar miniatura de ${slide.title}`}
                      aria-current={isActive ? 'true' : undefined}
                    >
                      <img
                        src={slide.image}
                        alt={slide.title}
                        loading="lazy"
                        className="aspect-[4/3] w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                      />
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

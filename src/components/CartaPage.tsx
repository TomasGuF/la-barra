import { ArrowLeft, CalendarCheck } from 'lucide-react';
import {
  GoogleMapsIcon,
  InstagramIcon,
  WhatsAppIcon,
} from '@/components/ui/brand-icons';
import { Button, ButtonLink } from '@/components/ui/button';
import { MenuSection } from '@/components/MenuSection';
import { SITE_CONFIG, type StoreStatus } from '@/data/config';
import { MENU_PILLARS, type MenuCategory, type MenuPillar } from '@/data/menu';
import { isModifiedClick } from '@/utils/navigation';

interface CartaPageProps {
  storeStatus: StoreStatus;
  activePillar: MenuPillar | null;
  activeCategory: MenuCategory | null;
  highlightedItemId: string | null;
  onPillarChange: (pillar: MenuPillar | null) => void;
  onCategoryChange: (category: MenuCategory) => void;
  onOpenReservation: () => void;
  onOpenRecommender: () => void;
  onNavigateHome: (sectionHash?: string) => void;
}

const CURRENT_YEAR = new Date().getFullYear();

export function CartaPage({
  storeStatus,
  activePillar,
  activeCategory,
  highlightedItemId,
  onPillarChange,
  onCategoryChange,
  onOpenReservation,
  onOpenRecommender,
  onNavigateHome,
}: CartaPageProps) {
  const whatsappHref = `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(
    'Hola La Barra Restobar, estoy viendo la carta digital y tengo una consulta.'
  )}`;

  const activePillarLabel = activePillar
    ? MENU_PILLARS.find((p) => p.id === activePillar)?.label
    : null;

  const handleHomeLink = (sectionHash?: string) => (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (isModifiedClick(e)) return;
    e.preventDefault();
    onNavigateHome(sectionHash);
  };

  return (
    <div className="min-h-screen bg-[#11100E] text-[#F4F2EC]">
      {/* Dedicated minimalist QR header */}
      <header className="sticky top-0 z-40 h-16 border-b border-[#211E19] bg-[#11100E] no-print">
        <div className="mx-auto flex h-full max-w-5xl items-center justify-between gap-4 px-5 sm:px-8">
          <div className="flex items-center gap-3 sm:gap-4">
            {activePillar ? (
              <button
                type="button"
                onClick={() => onPillarChange(null)}
                className="group inline-flex cursor-pointer items-center gap-1.5 rounded-full py-1.5 pr-2 text-xs font-medium text-[#A19C92] transition-colors duration-200 hover:text-[#F4F2EC]"
              >
                <ArrowLeft
                  className="h-4 w-4 transition-transform duration-200 group-hover:-translate-x-0.5"
                  strokeWidth={1.6}
                />
                <span>Carta</span>
              </button>
            ) : (
              <a
                href="/"
                onClick={handleHomeLink()}
                className="group inline-flex items-center gap-1.5 rounded-full py-1.5 pr-2 text-xs font-medium text-[#A19C92] transition-colors duration-200 hover:text-[#F4F2EC]"
              >
                <ArrowLeft
                  className="h-4 w-4 transition-transform duration-200 group-hover:-translate-x-0.5"
                  strokeWidth={1.6}
                />
                <span>Inicio</span>
              </a>
            )}

            <span className="h-4 w-px bg-[#29251F]" aria-hidden="true" />

            <div className="inline-flex items-center gap-2">
              <img
                src="/images/logo-mark.svg"
                alt=""
                aria-hidden="true"
                className="h-5 w-auto"
              />
              <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#F4F2EC]">
                {activePillarLabel ?? 'LA BARRA'}
              </span>
            </div>
          </div>

          <Button
            variant="primary"
            size="sm"
            onClick={onOpenReservation}
            aria-label="Reservar mesa"
          >
            <CalendarCheck className="h-4 w-4" strokeWidth={1.6} />
            <span className="hidden sm:inline">Reservar mesa</span>
            <span className="sm:hidden">Reservar</span>
          </Button>
        </div>
      </header>

      <main>
        <MenuSection
          storeStatus={storeStatus}
          activePillar={activePillar}
          activeCategory={activeCategory}
          onPillarChange={onPillarChange}
          onCategoryChange={onCategoryChange}
          highlightedItemId={highlightedItemId}
          onOpenRecommender={onOpenRecommender}
        />
      </main>

      {/* Clean standalone QR footer */}
      <footer className="border-t border-[#211E19] bg-[#0C0B09] py-12 text-[#F4F2EC] no-print">
        <div className="mx-auto flex max-w-5xl flex-col items-center px-5 text-center sm:px-8">
          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs font-medium uppercase tracking-[0.18em] text-[#A19C92]">
            <a
              href="/"
              onClick={handleHomeLink()}
              className="transition-colors duration-200 hover:text-[#F4F2EC]"
            >
              Inicio
            </a>
            <a
              href="/#eventos"
              onClick={handleHomeLink('eventos')}
              className="transition-colors duration-200 hover:text-[#F4F2EC]"
            >
              Eventos
            </a>
            <a
              href="/#horarios"
              onClick={handleHomeLink('horarios')}
              className="transition-colors duration-200 hover:text-[#F4F2EC]"
            >
              Horarios
            </a>
          </div>

          <nav
            className="mt-6 flex flex-wrap items-center justify-center gap-2.5"
            aria-label="Canales oficiales de La Barra"
          >
            <ButtonLink
              href={whatsappHref}
              target="_blank"
              rel="noreferrer"
              variant="darkSurface"
              size="sm"
            >
              <WhatsAppIcon className="h-4 w-4 text-[#25D366] transition-colors duration-300 group-hover:text-[#11100E]" />
              <span>WhatsApp</span>
            </ButtonLink>

            <ButtonLink
              href={SITE_CONFIG.instagramUrl}
              target="_blank"
              rel="noreferrer"
              variant="darkSurface"
              size="sm"
            >
              <InstagramIcon className="h-4 w-4 text-current" />
              <span>Instagram</span>
            </ButtonLink>

            <ButtonLink
              href={SITE_CONFIG.googleMapsUrl}
              target="_blank"
              rel="noreferrer"
              variant="darkSurface"
              size="sm"
            >
              <GoogleMapsIcon className="h-4 w-4" />
              <span>Google Maps</span>
            </ButtonLink>
          </nav>

          <p className="mt-7 text-xs text-[#A19C92]">
            © {CURRENT_YEAR} {SITE_CONFIG.brandName} · {SITE_CONFIG.shortAddress}
          </p>
        </div>
      </footer>
    </div>
  );
}

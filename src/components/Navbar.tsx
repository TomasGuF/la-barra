import { CalendarCheck, Menu, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { isModifiedClick } from '@/utils/navigation';

interface NavbarProps {
  activeSection: string;
  onOpenReservation: () => void;
  onOpenCarta: () => void;
}

const NAV_LINKS = [
  { id: 'inicio', label: 'INICIO', href: '#inicio', isCarta: false },
  { id: 'destacados', label: 'DESTACADOS', href: '#destacados', isCarta: false },
  { id: 'galeria', label: 'GALERÍA', href: '#galeria', isCarta: false },
  { id: 'eventos', label: 'EVENTOS', href: '#eventos', isCarta: false },
  { id: 'carta', label: 'CARTA', href: '/carta', isCarta: true },
  { id: 'horarios', label: 'HORARIOS', href: '#horarios', isCarta: false },
];

export function Navbar({
  activeSection,
  onOpenReservation,
  onOpenCarta,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [overHero, setOverHero] = useState(true);

  useEffect(() => {
    const onScroll = () => {
      const threshold = Math.max(260, window.innerHeight * 0.72);
      setOverHero(window.scrollY < threshold);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const isSolidDark = !overHero || mobileOpen;

  return (
    <header
      className={cn(
        'fixed top-0 z-40 w-full py-4 transition-colors duration-200 no-print',
        isSolidDark
          ? 'bg-[#0E0D0B]/95 backdrop-blur-md shadow-[0_1px_0_rgba(244,242,236,0.07)]'
          : 'bg-linear-to-b from-[#080706]/75 to-transparent'
      )}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 sm:px-8">
        {/* Clean minimalist nocturnal navigation — no duplicate logo in navbar */}
        <nav className="hidden items-center gap-8 lg:flex" aria-label="Navegación principal">
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.href}
                href={link.href}
                onClick={
                  link.isCarta
                    ? (e) => {
                        if (isModifiedClick(e)) return;
                        e.preventDefault();
                        onOpenCarta();
                      }
                    : undefined
                }
                className={cn(
                  'group relative py-1 text-[11px] font-medium uppercase tracking-[0.2em] transition-colors duration-200',
                  isActive
                    ? 'text-[#F4F2EC]'
                    : 'text-[#A19C92] hover:text-[#F4F2EC]'
                )}
              >
                <span>{link.label}</span>
                <span
                  aria-hidden="true"
                  className={cn(
                    'absolute inset-x-0 -bottom-1 h-[2px] origin-center rounded-full transition-transform duration-200',
                    isActive
                      ? 'scale-x-100 bg-[#F2C81B]'
                      : 'scale-x-0 bg-[#F9DE59] group-hover:scale-x-100'
                  )}
                />
              </a>
            );
          })}
        </nav>

        <div className="hidden items-center lg:flex">
          <Button variant="primary" size="default" onClick={onOpenReservation}>
            <CalendarCheck className="h-4 w-4" strokeWidth={1.6} />
            <span>Reservar mesa</span>
          </Button>
        </div>

        {/* Mobile header */}
        <div className="flex w-full items-center justify-between lg:hidden">
          <a
            href="#inicio"
            className="inline-flex items-center gap-2"
            aria-label="La Barra — Ir al inicio"
          >
            <img
              src="/images/logo-mark.svg"
              alt=""
              aria-hidden="true"
              className="h-5 w-auto"
            />
            <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#F4F2EC]">
              LA BARRA
            </span>
          </a>

          <div className="flex items-center gap-2">
            <Button
              variant="primary"
              size="sm"
              onClick={onOpenReservation}
              className="px-3.5"
              aria-label="Reservar mesa"
            >
              <CalendarCheck className="h-4 w-4" strokeWidth={1.6} />
              <span>Reservar</span>
            </Button>

            <Button
              variant="iconDark"
              size="icon"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Cerrar menú' : 'Abrir menú'}
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? (
                <X className="h-4 w-4" strokeWidth={1.6} />
              ) : (
                <Menu className="h-4 w-4" strokeWidth={1.6} />
              )}
            </Button>
          </div>
        </div>
      </div>

      {/* Dark mobile navigation panel */}
      {mobileOpen ? (
        <nav
          className="mt-3 border-t border-[#1E1C17] bg-[#12110E] px-5 py-6 lg:hidden"
          aria-label="Navegación móvil"
        >
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => {
                    setMobileOpen(false);
                    if (link.isCarta && !isModifiedClick(e)) {
                      e.preventDefault();
                      onOpenCarta();
                    }
                  }}
                  className={cn(
                    'rounded-full px-4 py-3 text-xs font-medium uppercase tracking-[0.2em] transition-colors duration-200',
                    isActive
                      ? 'bg-[#1D1B17] text-[#F2C81B]'
                      : 'text-[#F4F2EC] hover:bg-[#191714]'
                  )}
                >
                  {link.label}
                </a>
              );
            })}
            <Button
              variant="primary"
              size="lg"
              onClick={() => {
                setMobileOpen(false);
                onOpenReservation();
              }}
              className="mt-4 w-full"
            >
              <CalendarCheck className="h-4 w-4" strokeWidth={1.6} />
              <span>Reservar mesa</span>
            </Button>
          </div>
        </nav>
      ) : null}
    </header>
  );
}

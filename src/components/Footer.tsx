import {
  GoogleMapsIcon,
  InstagramIcon,
  WhatsAppIcon,
} from '@/components/ui/brand-icons';
import { ButtonLink } from '@/components/ui/button';
import { SITE_CONFIG } from '@/data/config';

const CURRENT_YEAR = new Date().getFullYear();

export function Footer() {
  const whatsappHref = `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(
    'Hola La Barra Restobar, tengo una consulta sobre la carta, eventos o reservas.'
  )}`;

  return (
    <footer className="border-t border-[#1A1814] bg-[#080706] py-16 text-[#F4F2EC] lg:py-20 no-print">
      <div className="mx-auto flex max-w-6xl flex-col items-center px-5 text-center sm:px-8">
        <div className="flex flex-col items-center">
          <img
            src="/images/logo-labarra.svg"
            alt="La Barra — Restobar · Limache · 2014"
            className="h-28 w-auto sm:h-32"
          />
        </div>

        <p className="mt-4 text-xs uppercase tracking-[0.2em] text-[#A19C92]">
          {SITE_CONFIG.shortAddress} · Desde {SITE_CONFIG.foundedYear}
        </p>

        <nav
          className="mt-8 flex flex-wrap items-center justify-center gap-3"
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

        <p className="mt-10 text-xs text-[#A19C92]">
          © {CURRENT_YEAR} {SITE_CONFIG.brandName} · {SITE_CONFIG.tagline}. Todos los derechos reservados.
        </p>
      </div>
    </footer>
  );
}

import { WhatsAppIcon } from '@/components/ui/brand-icons';
import { ButtonLink } from '@/components/ui/button';
import { SITE_CONFIG } from '@/data/config';

export function FloatingActions() {
  const directWhatsappUrl = `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(
    'Hola La Barra Limache, quiero consultar por mesas, eventos o carta.'
  )}`;

  return (
    <div className="fixed right-4 bottom-4 z-30 flex flex-col items-end gap-2.5 sm:right-6 sm:bottom-6 no-print">
      <ButtonLink
        href={directWhatsappUrl}
        target="_blank"
        rel="noreferrer"
        variant="darkSurface"
        size="icon-lg"
        aria-label="Escribir a La Barra por WhatsApp"
        title="WhatsApp La Barra"
        className="ring-1 ring-[#FFFFFF]/12 before:bg-[#25D366] hover:scale-105 hover:text-[#11100E]"
      >
        <WhatsAppIcon className="h-5 w-5 text-[#25D366] transition-colors duration-300 group-hover:text-[#11100E]" />
      </ButtonLink>
    </div>
  );
}

import { FeaturedShowcase } from '@/components/ui/featured-showcase';
import { FEATURED_FAMILIES, type MenuCategory } from '@/data/menu';

interface FeaturedSectionProps {
  onSelectCategory: (category: MenuCategory) => void;
  onOpenReservation: () => void;
}

export function FeaturedSection({
  onSelectCategory,
  onOpenReservation,
}: FeaturedSectionProps) {
  return (
    <section
      id="destacados"
      className="relative -mt-px scroll-mt-20 bg-[#12110E] pt-14 pb-20 text-[#F4F2EC] lg:pt-20 lg:pb-28 no-print"
    >
      <FeaturedShowcase
        items={FEATURED_FAMILIES}
        onSelectCategory={onSelectCategory}
        onOpenReservation={onOpenReservation}
      />
    </section>
  );
}

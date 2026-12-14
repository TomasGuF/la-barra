import { useId } from 'react';
import { cn } from '@/lib/utils';

interface LaBarraHeroMarkProps {
  className?: string;
}

/**
 * Pure mathematical vector SVG reconstruction of the official La Barra Restobar Limache (2014) crest:
 * - Zero raster upscaling (infinite vector sharpness on 4K/Retina displays).
 * - True transparent negative-space interlock (SVG mask cutout tightly framing L's foot over B's lower stem,
 *   keeping B's middle crossbar 100% intact).
 * - Faithful circular LA BARRA / RESTOBAR proportions, symmetrical 20 / 14 flanks, and signature #F3D522 gold.
 */
export function LaBarraHeroMark({ className }: LaBarraHeroMarkProps) {
  const uid = useId().replace(/:/g, '');
  const topArcId = `lb-top-arc-${uid}`;
  const bottomArcId = `lb-bottom-arc-${uid}`;
  const interlockMaskId = `lb-interlock-mask-${uid}`;

  return (
    <div
      className={cn(
        'mx-auto flex w-full max-w-[275px] flex-col items-center select-none sm:max-w-[345px] lg:max-w-[385px]',
        className
      )}
    >
      <svg
        viewBox="0 0 320 320"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="block h-auto w-full"
        shapeRendering="geometricPrecision"
        aria-hidden="true"
      >
        <defs>
          {/* Top clockwise arc for wide "LA BARRA" */}
          <path
            id={topArcId}
            d="M 52 166 A 108 108 0 1 1 268 166"
            fill="none"
          />
          {/* Bottom counter-clockwise arc for refined upright "RESTOBAR" */}
          <path
            id={bottomArcId}
            d="M 43 163 A 117 117 0 0 0 277 163"
            fill="none"
          />

          {/* Tight transparent interlock cutout around L's bottom horizontal foot (never clips B's middle bar) */}
          <mask id={interlockMaskId}>
            <rect x="0" y="0" width="320" height="320" fill="#FFFFFF" />
            <path
              d="M 103 166.5 L 163 166.5 L 163 163.5 L 176.5 163.5 L 176.5 188 L 163 188 L 163 184.5 L 103 184.5 Z"
              fill="#000000"
            />
          </mask>
        </defs>

        {/* Top arched wordmark: LA BARRA */}
        <text
          fill="#FFFFFF"
          fontFamily="'Plus Jakarta Sans', system-ui, -apple-system, sans-serif"
          fontSize="26.5"
          fontWeight="700"
          letterSpacing="10.5"
        >
          <textPath href={`#${topArcId}`} startOffset="50%" textAnchor="middle">
            LA  BARRA
          </textPath>
        </text>

        {/* Bottom arched descriptor: RESTOBAR (proportionally refined ~76% of LA BARRA) */}
        <text
          fill="#FFFFFF"
          fontFamily="'Plus Jakarta Sans', system-ui, -apple-system, sans-serif"
          fontSize="20.5"
          fontWeight="700"
          letterSpacing="9.5"
        >
          <textPath href={`#${bottomArcId}`} startOffset="50%" textAnchor="middle">
            RESTOBAR
          </textPath>
        </text>

        {/* Symmetrical founding year digits: 2 0  ...  1 4 (aligned cleanly to LB's visual waist) */}
        <g
          fill="#B8B4AC"
          fontFamily="'DM Sans', system-ui, -apple-system, sans-serif"
          fontSize="13.5"
          fontWeight="400"
          textAnchor="middle"
        >
          <text x="34" y="164">2</text>
          <text x="53" y="164">0</text>
          <text x="267" y="164">1</text>
          <text x="286" y="164">4</text>
        </g>

        {/* Official interlocking serif LB monogram in signature #F3D522 gold */}
        <g>
          {/* Letter B (behind L's horizontal foot via tight transparent mask) */}
          <path
            mask={`url(#${interlockMaskId})`}
            fill="#F3D522"
            fillRule="evenodd"
            clipRule="evenodd"
            d={[
              /* Outer contour of bold classic serif B with generous rounded bowls */
              'M 134 123',
              'L 182 123',
              'C 202.5 123 215 132 215 145.5',
              'C 215 154.2 209 160.2 199.5 163',
              'C 211.5 166 219 174.5 219 186.5',
              'C 219 202.5 205.5 212 183.5 212',
              'L 134 212',
              'L 134 207.2',
              'C 138.2 206.9 140 205.2 140 200.5',
              'L 140 134.5',
              'C 140 129.8 138.2 128.1 134 127.8',
              'Z',
              /* Upper inner counter (keeps middle crossbar thick & clean at y=154..164) */
              'M 156 134.5',
              'L 156 154.5',
              'L 180 154.5',
              'C 191.5 154.5 198 150.5 198 144.5',
              'C 198 138.2 191.5 134.5 180 134.5',
              'Z',
              /* Lower inner counter */
              'M 156 165.5',
              'L 156 200',
              'L 181.5 200',
              'C 194.5 200 201.5 194.5 201.5 184',
              'C 201.5 172.5 194.5 165.5 181.5 165.5',
              'Z',
            ].join(' ')}
          />

          {/* Letter L (chunky flared-serif L interlocking cleanly over B's lower stem) */}
          <path
            fill="#F3D522"
            d={[
              'M 105.5 103',
              'L 131.5 103',
              'L 131.5 107.8',
              'C 127.6 108.1 126 109.8 126 114.5',
              'L 126 170',
              'L 163 170',
              'C 166.2 170 167.8 168.8 168.2 166.5',
              'L 172.8 166.5',
              'L 172.8 184.5',
              'L 168.2 184.5',
              'C 167.8 182.2 166.2 181 163 181',
              'L 105.5 181',
              'L 105.5 176.2',
              'C 109.4 175.9 111 174.2 111 169.5',
              'L 111 114.5',
              'C 111 109.8 109.4 108.1 105.5 107.8',
              'Z',
            ].join(' ')}
          />
        </g>

        {/* Sub-label: L I M A C H E tucked cleanly under LB in warm signature gold */}
        <text
          x="165"
          y="229"
          textAnchor="middle"
          fill="#EFE07A"
          fontFamily="'DM Sans', system-ui, -apple-system, sans-serif"
          fontSize="11.5"
          fontWeight="600"
          letterSpacing="7.2"
        >
          LIMACHE
        </text>
      </svg>
    </div>
  );
}

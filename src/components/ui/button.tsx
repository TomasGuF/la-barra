import { cva, type VariantProps } from 'class-variance-authority';
import type { AnchorHTMLAttributes, ButtonHTMLAttributes } from 'react';
import { cn } from '@/lib/utils';

/**
 * Unified nocturnal rounded-pill Flow Hover button system across La Barra.
 * - Sweeping diagonal circular flood fill (`before:` pseudo-element) on hover.
 * - Zero resting borders, pure charcoal/obsidian & signature gold contrast.
 */
const buttonVariants = cva(
  [
    'group relative isolate z-0 inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 overflow-hidden rounded-full',
    'font-sans font-medium whitespace-nowrap select-none',
    'transition-[transform,scale,color,background-color] duration-500',
    'before:pointer-events-none before:absolute before:inset-0 before:-z-10',
    'before:translate-x-[150%] before:translate-y-[150%] before:scale-[2.5] before:rounded-[100%]',
    'before:transition-transform before:duration-700 before:ease-out before:content-[""]',
    'hover:scale-[1.03] hover:before:translate-x-[0%] hover:before:translate-y-[0%] active:scale-95',
    'disabled:pointer-events-none disabled:opacity-45 disabled:hover:scale-100 disabled:before:hidden',
    'motion-reduce:transition-none motion-reduce:hover:scale-100 motion-reduce:before:transition-none',
    '[&_svg]:pointer-events-none [&_svg]:shrink-0',
  ].join(' '),
  {
    variants: {
      variant: {
        // Primary signature gold pill -> luminous champagne flood
        primary:
          'bg-[#F2C81B] font-semibold text-[#11100E] before:bg-[#F9DE59] hover:text-[#11100E]',
        // Charcoal graphite surface pill -> liquid gold flood
        darkSurface:
          'bg-[#1D1B17] text-[#F4F2EC] before:bg-[#F2C81B] hover:text-[#11100E]',
        // Deep surface pill -> liquid gold flood
        dark:
          'bg-[#1B1915] text-[#F4F2EC] before:bg-[#F2C81B] hover:text-[#11100E]',
        // Subtle gold-tinted dark pill -> liquid gold flood
        tinted:
          'bg-[#F2C81B]/12 text-[#F9DE59] before:bg-[#F2C81B] hover:text-[#11100E]',
        // Soft elevated dark pill -> liquid gold flood
        soft:
          'bg-[#211E19] text-[#F4F2EC] before:bg-[#F2C81B] hover:text-[#11100E]',
        // Subtle translucent white pill over Hero photography -> crisp light inversion
        heroGhost:
          'bg-[#FFFFFF]/12 text-[#F4F2EC] before:bg-[#F4F2EC] hover:text-[#11100E]',
        // Circular icon controls across dark sections -> liquid gold flood
        iconDark:
          'bg-[#1D1B17] text-[#F4F2EC] before:bg-[#F2C81B] hover:scale-105 hover:text-[#11100E]',
        iconLight:
          'bg-[#1D1B17] text-[#F4F2EC] before:bg-[#F2C81B] hover:scale-105 hover:text-[#11100E]',
      },
      size: {
        sm: 'h-9 px-4 text-xs tracking-[0.02em]',
        default: 'h-11 px-5 text-sm',
        lg: 'h-12 px-7 text-sm',
        icon: 'h-10 w-10 p-0',
        'icon-sm': 'h-8 w-8 p-0',
        'icon-lg': 'h-12 w-12 p-0',
      },
    },
    defaultVariants: {
      variant: 'primary',
      size: 'default',
    },
  }
);

export type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> &
  VariantProps<typeof buttonVariants>;

export function Button({ className, variant, size, type = 'button', ...props }: ButtonProps) {
  return (
    <button
      type={type}
      className={cn(buttonVariants({ variant, size }), className)}
      {...props}
    />
  );
}

export type ButtonLinkProps = AnchorHTMLAttributes<HTMLAnchorElement> &
  VariantProps<typeof buttonVariants>;

export function ButtonLink({ className, variant, size, ...props }: ButtonLinkProps) {
  return (
    <a className={cn(buttonVariants({ variant, size }), className)} {...props} />
  );
}

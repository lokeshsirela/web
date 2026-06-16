import { cn } from '@/lib/utils';
import { type ButtonHTMLAttributes, forwardRef } from 'react';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'default' | 'small' | 'large';
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ variant = 'primary', size = 'default', className, children, ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(
          'inline-flex items-center justify-center rounded font-medium transition-all duration-200 ease-out cursor-pointer',
          'focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--fp-primary)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--fp-bg)]',
          'disabled:opacity-50 disabled:cursor-not-allowed',
          'active:scale-[0.98]',
          variant === 'primary' && [
            'bg-[var(--fp-primary)] text-white hover:bg-[var(--fp-primary-hover)]',
            size === 'default' && 'px-6 py-3 text-base',
            size === 'small' && 'px-5 py-2 text-sm',
            size === 'large' && 'px-8 py-3.5 text-lg',
          ],
          variant === 'secondary' && [
            'bg-transparent border border-[var(--fp-border)] text-[var(--fp-text)]',
            'hover:border-[var(--fp-primary)] hover:bg-[var(--fp-surface)]',
            size === 'default' && 'px-6 py-3 text-base',
            size === 'small' && 'px-5 py-2 text-sm',
            size === 'large' && 'px-8 py-3.5 text-lg',
          ],
          variant === 'ghost' && [
            'bg-transparent text-[var(--fp-text)] hover:bg-[var(--fp-primary)]/5',
            size === 'default' && 'px-4 py-2 text-base',
            size === 'small' && 'px-3 py-1.5 text-sm',
            size === 'large' && 'px-5 py-2.5 text-lg',
          ],
          className
        )}
        {...props}
      >
        {children}
      </button>
    );
  }
);

Button.displayName = 'Button';
export default Button;

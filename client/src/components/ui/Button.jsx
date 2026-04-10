import React from 'react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs) {
  return twMerge(clsx(inputs));
}

const variants = {
  primary:   'bg-altiora-cobalt text-white hover:bg-altiora-gold hover:text-altiora-navy border border-transparent shadow-sm active:scale-[0.98]',
  secondary: 'bg-altiora-light text-altiora-cobalt hover:bg-blue-100 border border-altiora-cobalt/20 active:scale-[0.98]',
  outline:   'bg-transparent text-altiora-cobalt border border-altiora-cobalt hover:bg-altiora-cobalt hover:text-white active:scale-[0.98]',
  danger:    'bg-red-600 text-white hover:bg-red-700 border border-transparent active:scale-[0.98]',
  ghost:     'bg-transparent text-gray-700 hover:bg-gray-100 border border-transparent active:scale-[0.98]',
};

const sizes = {
  sm:   'px-4 py-2 text-sm min-h-[36px]',
  md:   'px-6 py-2.5 text-base min-h-[44px]',      /* 44px — WCAG touch target */
  lg:   'px-8 py-3.5 text-base font-semibold min-h-[52px]',
  icon: 'p-2.5 min-h-[44px] min-w-[44px]',
};

const Button = React.forwardRef(({
  className,
  variant = 'primary',
  size = 'md',
  isLoading,
  children,
  ...props
}, ref) => {
  return (
    <button
      ref={ref}
      disabled={isLoading || props.disabled}
      className={cn(
        /* Base — cross-platform resets */
        'inline-flex items-center justify-center',
        'rounded-xl font-semibold',
        'transition-all duration-200',
        'cursor-pointer select-none',
        /* Focus — keyboard nav (Windows/macOS) */
        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-altiora-cobalt focus-visible:ring-offset-2',
        /* Disabled */
        'disabled:opacity-50 disabled:pointer-events-none',
        /* iOS button reset */
        'appearance-none -webkit-appearance-none',
        /* Prevent text from wrapping inside buttons */
        'whitespace-nowrap',
        variants[variant],
        sizes[size],
        className
      )}
      {...props}
    >
      {isLoading && (
        <svg
          className="animate-spin -ml-1 mr-2 h-4 w-4 text-current shrink-0"
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
        >
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
        </svg>
      )}
      {children}
    </button>
  );
});

Button.displayName = 'Button';
export default Button;

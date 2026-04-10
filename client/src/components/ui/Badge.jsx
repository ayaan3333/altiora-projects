import React from 'react';
import { cn } from './Button';

const badgeVariants = {
  default: 'bg-gray-100 text-gray-800',
  primary: 'bg-blue-100 text-blue-800',
  success: 'bg-emerald-100 text-emerald-800',
  warning: 'bg-amber-100 text-amber-800',
  danger: 'bg-red-100 text-red-800',
  info: 'bg-cyan-100 text-cyan-800'
};

const Badge = ({ children, variant = 'default', className }) => {
  return (
    <span className={cn(
      "px-3 py-1 rounded-full text-xs font-semibold whitespace-nowrap",
      badgeVariants[variant],
      className
    )}>
      {children}
    </span>
  );
};

export default Badge;

import React from 'react';
import { cn } from './Button';

const SectionHeader = ({ title, subtitle, align = 'center', light = false, className }) => {
  return (
    <div className={cn('mb-12', align === 'center' ? 'text-center' : 'text-left', className)}>
      <h2 className={cn(
        "text-3xl md:text-4xl font-bold mb-4 tracking-tight",
        light ? 'text-white' : 'text-altiora-dark'
      )}>
        {title}
      </h2>
      {subtitle && (
        <p className={cn(
          "max-w-2xl mx-auto text-lg",
          light ? 'text-blue-200/80' : 'text-gray-600'
        )}>
          {subtitle}
        </p>
      )}
      <div className={cn(
        "h-1 bg-altiora-gold rounded mt-6 w-24",
        align === 'center' ? "mx-auto" : ""
      )} />
    </div>
  );
};

export default SectionHeader;

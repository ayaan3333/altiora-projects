import React from 'react';
import { cn } from './Button'; // reuse cn utility

const SectionHeader = ({ title, subtitle, align = 'center', className }) => {
  return (
    <div className={cn('mb-12', align === 'center' ? 'text-center' : 'text-left', className)}>
      <h2 className="text-3xl md:text-4xl font-bold text-altiora-dark mb-4 tracking-tight">
        {title}
      </h2>
      {subtitle && (
        <p className="text-gray-600 max-w-2xl mx-auto text-lg">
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

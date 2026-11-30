import React from 'react';

const badgeStyles = {
  green: 'bg-brand-50 text-brand-800 border-brand-200',
  dark: 'bg-brand-900 text-saffron-200 border-brand-800',
  amber: 'bg-saffron-50 text-saffron-800 border-saffron-300',
  red: 'bg-red-50 text-[#DC2626] border-red-200',
  blue: 'bg-sky-50 text-sky-800 border-sky-200',
  neutral: 'bg-cream-100 text-[#1F2937] border-amber-200/80',
};

export default function Badge({ children, variant = 'green', icon: Icon, className = '' }) {
  const style = badgeStyles[variant] || badgeStyles.green;
  return (
    <span
      className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold border ${style} ${className}`}
    >
      {Icon && <Icon className="w-3.5 h-3.5 shrink-0" />}
      {children}
    </span>
  );
}

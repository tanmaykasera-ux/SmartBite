import React from 'react';
import { Link } from 'react-router-dom';

const variants = {
  primary:
    'bg-brand-800 text-white hover:bg-brand-900 shadow-sm focus:ring-saffron-500 border border-transparent',
  secondary:
    'bg-white text-[#1F2937] hover:bg-cream-100 border border-slate-200 hover:border-saffron-300 shadow-sm focus:ring-saffron-500',
  accent:
    'bg-saffron-500 text-slate-950 hover:bg-saffron-600 hover:text-white shadow-sm focus:ring-saffron-500 border border-saffron-600/20',
  outline:
    'bg-transparent text-brand-800 border-2 border-brand-800 hover:bg-brand-50 focus:ring-saffron-500',
  soft:
    'bg-brand-50 text-brand-800 hover:bg-brand-100 border border-brand-200/60 focus:ring-saffron-500',
  ghost:
    'bg-transparent text-[#1F2937] hover:bg-cream-100 hover:text-brand-900',
};

const sizes = {
  sm: 'px-4 py-2 text-xs rounded-full gap-1.5',
  md: 'px-5 py-2.5 text-sm rounded-full gap-2',
  lg: 'px-6 py-3.5 text-base rounded-full gap-2.5',
};

export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  to,
  href,
  className = '',
  icon: Icon,
  iconPosition = 'right',
  ...props
}) {
  const variantClasses = variants[variant] || variants.primary;
  const sizeClasses = sizes[size] || sizes.md;
  const baseClasses = `inline-flex items-center justify-center font-semibold transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 active:scale-[0.99] disabled:opacity-60 disabled:pointer-events-none ${variantClasses} ${sizeClasses} ${className}`;

  const content = (
    <>
      {Icon && iconPosition === 'left' && <Icon className="w-4 h-4 shrink-0" />}
      <span>{children}</span>
      {Icon && iconPosition === 'right' && <Icon className="w-4 h-4 shrink-0" />}
    </>
  );

  if (to) {
    return (
      <Link to={to} className={baseClasses} {...props}>
        {content}
      </Link>
    );
  }

  if (href) {
    return (
      <a href={href} className={baseClasses} {...props}>
        {content}
      </a>
    );
  }

  return (
    <button className={baseClasses} {...props}>
      {content}
    </button>
  );
}

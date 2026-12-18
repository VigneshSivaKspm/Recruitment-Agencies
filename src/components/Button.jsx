import React from 'react';
import { ArrowRight } from 'lucide-react';

export default function Button({
  children,
  variant = 'primary',
  href,
  onClick,
  type = 'button',
  showArrow = true,
  className = '',
  disabled = false,
  ariaLabel,
  ...rest
}) {
  const variantClasses = {
    primary: 'btn-primary-eucalyptus',
    secondary: 'btn-secondary-editorial',
    'secondary-dark': 'btn-secondary-on-dark'
  };

  const classes = `${variantClasses[variant] || variantClasses.primary} ${
    disabled ? 'opacity-60 cursor-not-allowed pointer-events-none' : ''
  } ${className}`;

  const content = (
    <>
      <span>{children}</span>
      {showArrow && <ArrowRight className="w-4 h-4 arrow-nudge shrink-0" strokeWidth={1.75} aria-hidden="true" />}
    </>
  );

  if (href && !disabled) {
    return (
      <a href={href} className={classes} aria-label={ariaLabel} {...rest}>
        {content}
      </a>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={classes}
      aria-label={ariaLabel}
      {...rest}
    >
      {content}
    </button>
  );
}

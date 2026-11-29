import React from 'react';
import { Link } from 'react-router-dom';

interface BorderlessCTAProps {
  label: string;
  to?: string;
  href?: string;
  onClick?: () => void;
  type?: 'button' | 'submit';
  disabled?: boolean;
  className?: string;
  ariaLabel?: string;
}

export const BorderlessCTA: React.FC<BorderlessCTAProps> = ({
  label,
  to,
  href,
  onClick,
  type = 'button',
  disabled = false,
  className = '',
  ariaLabel,
}) => {
  const content = (
    <>
      <span>{label}</span>
      <span className="cta-arrow" aria-hidden="true">
        &rarr;
      </span>
    </>
  );

  if (href) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={ariaLabel || label}
        className={`cta-editorial ${className}`}
      >
        {content}
      </a>
    );
  }

  if (to) {
    return (
      <Link
        to={to}
        aria-label={ariaLabel || label}
        className={`cta-editorial ${className}`}
      >
        {content}
      </Link>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      aria-label={ariaLabel || label}
      className={`cta-editorial disabled:opacity-45 disabled:cursor-not-allowed ${className}`}
    >
      {content}
    </button>
  );
};

import React from 'react';

interface ShinyButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  size?: 'sm' | 'md' | 'lg';
}

export const ShinyButton: React.FC<ShinyButtonProps> = ({
  children,
  className = '',
  size = 'md',
  type = 'button',
  ...props
}) => {
  const sizeClass = size === 'sm' ? 'shiny-cta--sm' : size === 'lg' ? 'shiny-cta--lg' : '';
  return (
    <button type={type} className={`shiny-cta ${sizeClass} ${className}`.trim()} {...props}>
      <span className="shiny-cta__content">{children}</span>
    </button>
  );
};

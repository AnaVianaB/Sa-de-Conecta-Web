
import React from 'react';

type CardProps = {
  className?: string;
  children: React.ReactNode;
  as?: 'div' | 'button';
  onClick?: () => void;
};

export default function Card({
  className = '',
  children,
  as = 'div',
  onClick
}: CardProps) {
  const Element = as;

  return (
    <Element
      className={`card ${className}`}
      onClick={onClick}
    >
      {children}
    </Element>
  );
}

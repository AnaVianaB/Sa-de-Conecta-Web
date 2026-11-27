
import React from 'react';
import type { LucideIcon } from 'lucide-react';

type NavItem = [string, string, LucideIcon];

type Props = {
  items: NavItem[];
  active: string;
  onNavigate: (key: string) => void;
  requestCount?: number;
};

export default function Navbar({
  items,
  active,
  onNavigate,
  requestCount = 0
}: Props) {
  return (
    <nav className="app-navbar">
      {items.map(([key, label, Icon]) => (
        <button
          key={key}
          className={`nav-item ${active === key ? 'active' : ''}`}
          onClick={() => onNavigate(key)}
        >
          <Icon size={19} />

          <span>{label}</span>

          {key === 'myrequests' && requestCount > 0 && (
            <span className="count">{requestCount}</span>
          )}
        </button>
      ))}
    </nav>
  );
}

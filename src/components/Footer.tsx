
import React from 'react';
import { HeartPulse } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="footer">
      <span>© 2026 Saúde Conecta</span>

      <span>
        Protótipo demonstrativo
        <HeartPulse size={14} />
      </span>
    </footer>
  );
}

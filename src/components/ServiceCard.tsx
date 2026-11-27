
import React from 'react';
import { ArrowRight } from 'lucide-react';
import Card from './Card';

type Props = {
  icon: React.ReactNode;
  title: string;
  desc: string;
  tone: string;
  click?: () => void;
};

export default function Service({
  icon,
  title,
  desc,
  tone,
  click
}: Props) {
  return (
    <Card
      as="button"
      className="service-card"
      onClick={click}
    >
      <span className={`service-icon ${tone}`}>
        {icon}
      </span>

      <b>{title}</b>

      <p>{desc}</p>

      <span className="service-arrow">
        <ArrowRight size={17} />
      </span>
    </Card>
  );
}

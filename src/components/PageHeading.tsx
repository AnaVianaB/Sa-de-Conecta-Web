
import React from 'react';

type HeadingProps = {
  eyebrow: string;
  title: string;
  desc: string;
};

export default function Heading({
  eyebrow,
  title,
  desc
}: HeadingProps) {
  return (
    <div className="page-heading simple">
      <div>
        <span className="eyebrow">{eyebrow}</span>

        <h1>{title}</h1>

        <p>{desc}</p>
      </div>
    </div>
  );
}

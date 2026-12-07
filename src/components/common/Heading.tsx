import type { ReactNode } from "react";

interface HeadingProps {
  en: string;
  children: ReactNode;
}

export default function Heading({ en, children }: HeadingProps) {
  return (
    <div className="section-heading">
      <div className="eyebrow">{en}</div>

      <h2>{children}</h2>

      <div className="heading-line" />
    </div>
  );
}

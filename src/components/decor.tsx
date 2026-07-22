import type { SVGProps } from "react";

export function LeafMotif(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 120 200" fill="none" aria-hidden="true" {...props}>
      <path
        d="M60 8C90 30 108 70 100 112C93 148 68 178 60 192C52 178 27 148 20 112C12 70 30 30 60 8Z"
        fill="currentColor"
      />
      <path
        d="M60 20V180"
        stroke="var(--color-forest)"
        strokeOpacity="0.35"
        strokeWidth="2"
      />
    </svg>
  );
}

export function MoleculeMotif(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 220 180" fill="none" aria-hidden="true" {...props}>
      <g stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
        <path d="M30 130 90 90 30 40" />
        <path d="M90 90 160 60" />
        <path d="M90 90 150 140" />
        <path d="M160 60 190 100" />
        <path d="M150 140 190 100" />
      </g>
      <g fill="currentColor">
        <circle cx="30" cy="40" r="6" />
        <circle cx="30" cy="130" r="6" />
        <circle cx="90" cy="90" r="7" />
        <circle cx="160" cy="60" r="5" />
        <circle cx="150" cy="140" r="5" />
        <circle cx="190" cy="100" r="6" />
      </g>
    </svg>
  );
}

export function CellMotif(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 140 140" fill="none" aria-hidden="true" {...props}>
      <circle
        cx="70"
        cy="70"
        r="62"
        stroke="currentColor"
        strokeWidth="2"
        opacity="0.6"
      />
      <circle cx="58" cy="62" r="20" fill="currentColor" opacity="0.85" />
      <circle cx="94" cy="46" r="4" fill="currentColor" />
      <circle cx="100" cy="90" r="3" fill="currentColor" />
      <path
        d="M78 96c8 4 20 2 26-8"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        opacity="0.7"
      />
    </svg>
  );
}

export function DnaMotif(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 80 200" fill="none" aria-hidden="true" {...props}>
      <g stroke="currentColor" strokeWidth="2" strokeLinecap="round">
        <path d="M15 10c0 40 50 40 50 80s-50 40-50 80" />
        <path d="M65 10c0 40-50 40-50 80s50 40 50 80" />
        {Array.from({ length: 7 }).map((_, i) => {
          const y = 20 + i * 24;
          return <path key={i} d={`M20 ${y}L60 ${y}`} opacity="0.55" />;
        })}
      </g>
    </svg>
  );
}

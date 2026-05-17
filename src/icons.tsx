import type { CSSProperties } from 'react';

/** Decorative quote glyph shown at the top of every card. */
export function QuoteIcon({ color }: { color: string }) {
  return (
    <svg viewBox="0 0 24 24" fill={color} width={16} height={16} aria-hidden="true">
      <path d="M4.583 17.321C3.553 16.227 3 15 3 13.011c0-3.5 2.457-6.637 6.03-8.188l.893 1.378c-3.335 1.804-3.987 4.145-4.247 5.621.537-.278 1.24-.375 1.929-.311C9.591 11.69 11 13.2 11 15c0 1.105-.448 2.105-1.172 2.828A4.002 4.002 0 015 19a3.98 3.98 0 01-.417-1.679zm10 0C13.553 16.227 13 15 13 13.011c0-3.5 2.457-6.637 6.03-8.188l.893 1.378c-3.335 1.804-3.987 4.145-4.247 5.621.537-.278 1.24-.375 1.929-.311C19.591 11.69 21 13.2 21 15c0 1.105-.448 2.105-1.172 2.828A4.002 4.002 0 0115 19a3.98 3.98 0 01-.417-1.679z" />
    </svg>
  );
}

/** A single rating star. */
export function StarIcon({ fill, style }: { fill: string; style?: CSSProperties }) {
  return (
    <svg viewBox="0 0 20 20" fill={fill} width={16} height={16} style={style} aria-hidden="true">
      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
    </svg>
  );
}

/** Small Kudoso mark used in the "Powered by" badge. */
export function KudosoMark() {
  return (
    <svg width={12} height={12} viewBox="0 0 24 24" fill="#10b981" aria-hidden="true">
      <circle cx="12" cy="12" r="6" />
    </svg>
  );
}

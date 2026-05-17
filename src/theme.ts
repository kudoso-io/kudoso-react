import type { KudosoTheme } from './types';

/**
 * Resolved colour tokens for a wall. Ported from the `c` object in the main
 * repo's `public/embed.js`. Keep visually in sync. See CLAUDE.md (SYNC CONTRACT).
 */
export interface ThemeTokens {
  cardBg: string;
  cardBorder: string;
  cardShadow: string;
  cardHoverShadow: string;
  text: string;
  textSecondary: string;
  textMuted: string;
  starFill: string;
  starEmpty: string;
  quoteBg: string;
  quoteColor: string;
  badgeText: string;
}

/** Builds the colour tokens for a given theme + accent colour. */
export function getTheme(theme: KudosoTheme, accent: string): ThemeTokens {
  if (theme === 'dark') {
    return {
      cardBg: '#18181b',
      cardBorder: '#27272a',
      cardShadow: '0 2px 8px rgba(0,0,0,0.3), 0 1px 2px rgba(0,0,0,0.2)',
      cardHoverShadow: '0 12px 32px rgba(0,0,0,0.4)',
      text: '#fafafa',
      textSecondary: '#a1a1aa',
      textMuted: '#71717a',
      starFill: '#facc15',
      starEmpty: '#3f3f46',
      quoteBg: accent + '20',
      quoteColor: accent,
      badgeText: '#52525b',
    };
  }
  return {
    cardBg: '#ffffff',
    cardBorder: '#f0f0f2',
    cardShadow: '0 1px 3px rgba(0,0,0,0.04), 0 4px 12px rgba(0,0,0,0.03)',
    cardHoverShadow: '0 8px 30px rgba(0,0,0,0.08)',
    text: '#18181b',
    textSecondary: '#52525b',
    textMuted: '#a1a1aa',
    starFill: '#f59e0b',
    starEmpty: '#e4e4e7',
    quoteBg: accent + '0a',
    quoteColor: accent,
    badgeText: '#a1a1aa',
  };
}

/** Picks black or white text for legibility on a given hex background. */
export function contrastText(hex: string): string {
  const h = hex.replace('#', '');
  if (h.length < 6) return '#fff';
  const r = parseInt(h.slice(0, 2), 16);
  const g = parseInt(h.slice(2, 4), 16);
  const b = parseInt(h.slice(4, 6), 16);
  return (0.299 * r + 0.587 * g + 0.114 * b) / 255 > 0.5 ? '#000' : '#fff';
}

import type { CSSProperties } from 'react';
import type { KudosoLayout, Testimonial } from './types';
import { contrastText, type ThemeTokens } from './theme';
import { QuoteIcon, StarIcon } from './icons';

interface TestimonialCardProps {
  testimonial: Testimonial;
  theme: ThemeTokens;
  accent: string;
  radius: number;
  layout: KudosoLayout;
  showRating: boolean;
  showDate: boolean;
  showVideo: boolean;
}

/** Renders one testimonial. Visual parity is kept with `buildCard()` in the
 *  main repo's `public/embed.js` — see CLAUDE.md (SYNC CONTRACT). */
export function TestimonialCard({
  testimonial: t,
  theme,
  accent,
  radius,
  layout,
  showRating,
  showDate,
  showVideo,
}: TestimonialCardProps) {
  const cardStyle: CSSProperties = {
    background: theme.cardBg,
    border: `1px solid ${theme.cardBorder}`,
    borderRadius: radius,
    padding: 24,
    boxSizing: 'border-box',
    display: 'flex',
    flexDirection: 'column',
    height: '100%',
    boxShadow: theme.cardShadow,
  };

  const raw = t.text_content || t.ai_summary || '';
  const text = raw.length > 200 && layout !== 'list' ? raw.slice(0, 200) + '…' : raw;

  const initials = t.customer_name
    ? t.customer_name
        .split(' ')
        .map((w) => w[0] ?? '')
        .join('')
        .slice(0, 2)
        .toUpperCase()
    : '?';

  const isVideo = showVideo && t.content_type === 'video' && !!t.video_url;
  const rating = t.rating ?? 0;

  return (
    <div className="kt-card" style={cardStyle}>
      <div
        style={{
          width: 36,
          height: 36,
          borderRadius: 10,
          background: theme.quoteBg,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          marginBottom: 16,
          flexShrink: 0,
        }}
      >
        <QuoteIcon color={theme.quoteColor} />
      </div>

      {showRating && rating > 0 && (
        <div style={{ display: 'flex', gap: 2, marginBottom: 14 }} aria-label={`${rating} out of 5 stars`}>
          {[1, 2, 3, 4, 5].map((i) => (
            <StarIcon key={i} fill={i <= rating ? theme.starFill : theme.starEmpty} />
          ))}
        </div>
      )}

      {isVideo && (
        <video
          src={t.video_url ?? undefined}
          controls
          playsInline
          preload="metadata"
          style={{
            width: '100%',
            display: 'block',
            maxHeight: 220,
            objectFit: 'cover',
            background: '#000',
            borderRadius: Math.max(radius - 6, 8),
            marginBottom: 16,
          }}
        />
      )}

      {text && (
        <p
          style={{
            fontSize: 14.5,
            color: theme.text,
            lineHeight: 1.75,
            margin: '0 0 20px',
            fontWeight: 400,
            flex: 1,
          }}
        >
          {'“'}
          {text}
          {'”'}
        </p>
      )}

      <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginTop: 'auto' }}>
        <div
          style={{
            width: 40,
            height: 40,
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: 13,
            fontWeight: 700,
            color: contrastText(accent),
            flexShrink: 0,
            background: `linear-gradient(135deg, ${accent}, ${accent}aa)`,
          }}
        >
          {initials}
        </div>
        <div style={{ minWidth: 0 }}>
          <div style={{ fontSize: 14, fontWeight: 600, color: theme.text }}>
            {t.customer_name || 'Anonymous'}
          </div>
          {t.customer_title && (
            <div style={{ fontSize: 12, color: theme.textMuted, marginTop: 2 }}>{t.customer_title}</div>
          )}
          {showDate && t.created_at && (
            <div style={{ fontSize: 11, color: theme.textMuted, marginTop: 2 }}>
              {new Date(t.created_at).toLocaleDateString('en-US', {
                month: 'short',
                day: 'numeric',
                year: 'numeric',
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

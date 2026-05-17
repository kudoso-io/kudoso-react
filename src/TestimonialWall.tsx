import { useEffect, useId, useRef, useState } from 'react';
import type { CSSProperties } from 'react';
import type { EmbedResponse, TestimonialWallProps } from './types';
import { fetchEmbed } from './api';
import { getTheme } from './theme';
import { KudosoMark } from './icons';
import { TestimonialCard } from './TestimonialCard';

const DEFAULT_ORIGIN = 'https://kudoso.io';
const DEFAULT_ACCENT = '#6366f1';
const DEFAULT_FONT = "-apple-system,BlinkMacSystemFont,'Segoe UI','Inter',sans-serif";

/** Scoped stylesheet for one wall instance. Handles the bits inline styles
 *  cannot: responsive masonry, hover transitions and the fade-in animation. */
function buildCss(scope: string, columns: number, hoverShadow: string): string {
  return [
    `.${scope} .kt-grid-masonry{column-count:${columns};column-gap:16px;}`,
    `.${scope} .kt-grid-masonry>.kt-cell{break-inside:avoid;margin-bottom:16px;}`,
    `@media(max-width:900px){.${scope} .kt-grid-masonry{column-count:2;}}`,
    `@media(max-width:560px){.${scope} .kt-grid-masonry{column-count:1;}}`,
    `.${scope} .kt-grid-carousel{display:flex;gap:16px;overflow-x:auto;scroll-snap-type:x mandatory;-webkit-overflow-scrolling:touch;scrollbar-width:none;padding:4px 0 16px;}`,
    `.${scope} .kt-grid-carousel::-webkit-scrollbar{display:none;}`,
    `.${scope} .kt-grid-carousel>.kt-cell{width:320px;flex-shrink:0;scroll-snap-align:start;}`,
    `.${scope} .kt-grid-list{display:flex;flex-direction:column;gap:16px;max-width:640px;margin:0 auto;}`,
    `.${scope} .kt-card{transition:transform .25s cubic-bezier(.4,0,.2,1),box-shadow .25s cubic-bezier(.4,0,.2,1);}`,
    `.${scope} .kt-card:hover{transform:translateY(-3px);box-shadow:${hoverShadow};}`,
    `.${scope} .kt-fade{opacity:0;transform:translateY(20px);transition:opacity .5s ease,transform .5s ease;}`,
    `.${scope} .kt-fade.kt-in{opacity:1;transform:translateY(0);}`,
    `.${scope} .kt-badge{display:inline-flex;align-items:center;justify-content:center;gap:6px;margin-top:24px;padding:10px 16px;font-size:12px;text-decoration:none;letter-spacing:.3px;transition:opacity .2s;}`,
    `.${scope} .kt-badge:hover{opacity:.6;}`,
  ].join('\n');
}

/**
 * Renders an embeddable Kudoso testimonial wall.
 *
 * Fetches approved testimonials from the public embed endpoint and renders them
 * with React. The only required prop is `campaignId`.
 *
 * @example
 * ```tsx
 * <TestimonialWall campaignId="your-campaign-id" layout="masonry" theme="light" />
 * ```
 */
export function TestimonialWall(props: TestimonialWallProps) {
  const {
    campaignId,
    origin = DEFAULT_ORIGIN,
    theme = 'light',
    layout = 'masonry',
    columns = 3,
    max = 50,
    showRating = true,
    showDate = false,
    showVideo = true,
    accent,
    radius = 16,
    fontFamily = DEFAULT_FONT,
    animation = 'none',
    className,
    onLoad,
    onError,
  } = props;

  const [data, setData] = useState<EmbedResponse | null>(null);

  // useId() is SSR-stable; sanitise it into a valid CSS class name.
  const scope = 'kudoso-' + useId().replace(/[^a-zA-Z0-9]/g, '');
  const rootRef = useRef<HTMLDivElement>(null);

  // Keep the latest callbacks in refs so the fetch effect does not re-run when
  // a consumer passes inline functions.
  const onLoadRef = useRef(onLoad);
  const onErrorRef = useRef(onError);
  onLoadRef.current = onLoad;
  onErrorRef.current = onError;

  useEffect(() => {
    const controller = new AbortController();
    setData(null);

    fetchEmbed(origin, campaignId, controller.signal)
      .then((res) => {
        setData(res);
        onLoadRef.current?.(res);
      })
      .catch((err: unknown) => {
        if (err instanceof Error && err.name === 'AbortError') return;
        const error = err instanceof Error ? err : new Error(String(err));
        if (onErrorRef.current) onErrorRef.current(error);
        else console.warn('[@kudoso/react]', error.message);
      });

    return () => controller.abort();
  }, [origin, campaignId]);

  const testimonials = (data?.testimonials ?? []).slice(0, Math.max(0, max));

  // Fade-in: reveal cards as they enter the viewport.
  useEffect(() => {
    if (animation !== 'fade' || !rootRef.current || testimonials.length === 0) return;
    if (typeof IntersectionObserver === 'undefined') {
      rootRef.current.querySelectorAll('.kt-fade').forEach((el) => el.classList.add('kt-in'));
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('kt-in');
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.1 },
    );
    rootRef.current.querySelectorAll('.kt-fade').forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [animation, testimonials.length]);

  if (testimonials.length === 0) return null;

  const accentColor = accent || data?.campaign?.brand_color || DEFAULT_ACCENT;
  const tokens = getTheme(theme, accentColor);
  const css = buildCss(scope, columns, tokens.cardHoverShadow);

  const rootStyle: CSSProperties = {
    fontFamily,
    position: 'relative',
    background: theme === 'dark' ? '#09090b' : 'transparent',
  };

  return (
    <div ref={rootRef} className={scope + (className ? ' ' + className : '')} style={rootStyle}>
      <style>{css}</style>

      <div className={`kt-grid-${layout}`}>
        {testimonials.map((t, i) => (
          <div
            key={t.id}
            className={'kt-cell' + (animation === 'fade' ? ' kt-fade' : '')}
            style={animation === 'fade' ? { transitionDelay: `${i * 80}ms` } : undefined}
          >
            <TestimonialCard
              testimonial={t}
              theme={tokens}
              accent={accentColor}
              radius={radius}
              layout={layout}
              showRating={showRating}
              showDate={showDate}
              showVideo={showVideo}
            />
          </div>
        ))}
      </div>

      <div style={{ textAlign: 'center' }}>
        <a
          className="kt-badge"
          href="https://kudoso.io"
          target="_blank"
          rel="noopener noreferrer"
          style={{ color: tokens.badgeText }}
        >
          <KudosoMark /> Powered by kudoso
        </a>
      </div>
    </div>
  );
}

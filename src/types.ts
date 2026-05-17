/**
 * Public types for @kudoso/react.
 *
 * `Testimonial`, `CampaignMeta` and `EmbedResponse` mirror the JSON returned by
 * the main Kudoso app's embed endpoint:
 *   GET {origin}/api/embed/{campaignId}
 * Keep them in sync with `src/app/api/embed/[campaignId]/route.ts` in the main repo.
 * See CLAUDE.md (SYNC CONTRACT).
 */

export type KudosoTheme = 'light' | 'dark';
export type KudosoLayout = 'masonry' | 'carousel' | 'list';
export type KudosoAnimation = 'none' | 'fade';

/** A single approved testimonial, as returned by the embed API. */
export interface Testimonial {
  id: string;
  customer_name: string | null;
  customer_title: string | null;
  text_content: string | null;
  ai_summary: string | null;
  rating: number | null;
  video_url: string | null;
  content_type: 'text' | 'video' | (string & {});
  created_at: string;
}

/** Campaign-level branding returned alongside the testimonials. */
export interface CampaignMeta {
  name: string | null;
  brand_color: string | null;
  logo_url: string | null;
}

/** Full payload of the embed endpoint. */
export interface EmbedResponse {
  campaign: CampaignMeta | null;
  testimonials: Testimonial[];
}

export interface TestimonialWallProps {
  /** Kudoso campaign id. Find it in your dashboard under the campaign's embed settings. */
  campaignId: string;
  /** Origin of the Kudoso instance serving the API. Defaults to `https://kudoso.io`. */
  origin?: string;
  /** Colour scheme. Defaults to `'light'`. */
  theme?: KudosoTheme;
  /** Wall layout. Defaults to `'masonry'`. */
  layout?: KudosoLayout;
  /** Masonry column count on wide viewports (auto-collapses to 2, then 1). Defaults to `3`. */
  columns?: number;
  /** Maximum number of testimonials to render. Defaults to `50`. */
  max?: number;
  /** Show the star rating row. Defaults to `true`. */
  showRating?: boolean;
  /** Show each testimonial's submission date. Defaults to `false`. */
  showDate?: boolean;
  /** Render video testimonials. Defaults to `true`. */
  showVideo?: boolean;
  /** Accent colour (hex). Falls back to the campaign's brand colour, then `#6366f1`. */
  accent?: string;
  /** Card corner radius in pixels. Defaults to `16`. */
  radius?: number;
  /** CSS `font-family` for the wall. Defaults to the system UI stack. */
  fontFamily?: string;
  /** Entrance animation. Defaults to `'none'`. */
  animation?: KudosoAnimation;
  /** Extra class name applied to the wall's root element. */
  className?: string;
  /** Called with the API payload once testimonials have loaded. */
  onLoad?: (response: EmbedResponse) => void;
  /** Called if the embed request fails. */
  onError?: (error: Error) => void;
}

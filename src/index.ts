// The whole package is client-only (React hooks + effects). The `'use client'`
// directive is prepended to the built bundles by tsup's `onSuccess` hook (see
// tsup.config.ts) so consumers can import it from Next.js Server Components.

export { TestimonialWall } from './TestimonialWall';

export type {
  TestimonialWallProps,
  Testimonial,
  CampaignMeta,
  EmbedResponse,
  KudosoTheme,
  KudosoLayout,
  KudosoAnimation,
} from './types';

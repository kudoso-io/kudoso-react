# @kudoso/react

Embed your [Kudoso](https://kudoso.io) testimonial wall in any React or Next.js app with a single component.

- **One component.** Drop `<TestimonialWall campaignId="..." />` anywhere.
- **Three layouts.** Masonry, carousel, or list.
- **Light & dark themes**, custom accent colour, optional fade-in.
- **Text & video** testimonials, star ratings.
- **Zero runtime dependencies.** Just React.
- **SSR-safe** and typed end to end.

## Install

```bash
npm install @kudoso/react
```

`react` and `react-dom` (v18 or v19) are peer dependencies.

## Quick start

```tsx
import { TestimonialWall } from '@kudoso/react';

export default function Reviews() {
  return <TestimonialWall campaignId="your-campaign-id" />;
}
```

Find your campaign id in the Kudoso dashboard under the campaign's embed settings.

### Next.js (App Router)

The component is a client component and ships the `'use client'` directive, so
you can import it directly into a Server Component:

```tsx
import { TestimonialWall } from '@kudoso/react';

export default function Page() {
  return (
    <main>
      <h2>What our customers say</h2>
      <TestimonialWall campaignId="your-campaign-id" theme="dark" layout="carousel" />
    </main>
  );
}
```

## Props

| Prop         | Type                                  | Default                  | Description                                                        |
| ------------ | ------------------------------------- | ------------------------ | ------------------------------------------------------------------ |
| `campaignId` | `string`                              | required                 | Your Kudoso campaign id.                                           |
| `origin`     | `string`                              | `https://kudoso.io`      | Origin of the Kudoso instance serving the API.                     |
| `theme`      | `'light' \| 'dark'`                   | `'light'`                | Colour scheme.                                                     |
| `layout`     | `'masonry' \| 'carousel' \| 'list'`   | `'masonry'`              | Wall layout.                                                       |
| `columns`    | `number`                              | `3`                      | Masonry columns on wide viewports (auto-collapses to 2, then 1).   |
| `max`        | `number`                              | `50`                     | Maximum testimonials to render.                                    |
| `showRating` | `boolean`                             | `true`                   | Show the star rating row.                                          |
| `showDate`   | `boolean`                             | `false`                  | Show each testimonial's submission date.                           |
| `showVideo`  | `boolean`                             | `true`                   | Render video testimonials.                                         |
| `accent`     | `string`                              | campaign brand colour    | Accent colour (hex). Falls back to `#6366f1`.                      |
| `radius`     | `number`                              | `16`                     | Card corner radius in pixels.                                      |
| `fontFamily` | `string`                              | system UI stack          | CSS `font-family` for the wall.                                    |
| `animation`  | `'none' \| 'fade'`                    | `'none'`                 | Entrance animation.                                                |
| `className`  | `string`                              | -                        | Extra class on the wall's root element.                            |
| `onLoad`     | `(response) => void`                  | -                        | Called once testimonials have loaded.                              |
| `onError`    | `(error) => void`                     | -                        | Called if the embed request fails.                                 |

## How it works

`TestimonialWall` fetches approved testimonials from your campaign's public
embed endpoint (`{origin}/api/embed/{campaignId}`) and renders them with React.
The endpoint is public and CORS-enabled, so no API key is needed.

If a campaign has no approved testimonials yet, the component renders nothing.

## Prefer a script tag?

Not using React? Kudoso also ships a framework-agnostic embed script. Grab the
one-line snippet from your dashboard's embed settings.

## License

MIT &copy; [Kudoso](https://kudoso.io)

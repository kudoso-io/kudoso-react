import type { EmbedResponse } from './types';

/**
 * Fetches approved testimonials for a campaign from the Kudoso embed endpoint.
 *
 * The endpoint is public, unauthenticated and CORS-enabled (`Access-Control-Allow-Origin: *`),
 * so this is safe to call from any browser context. See CLAUDE.md (SYNC CONTRACT).
 */
export async function fetchEmbed(
  origin: string,
  campaignId: string,
  signal?: AbortSignal,
): Promise<EmbedResponse> {
  const base = origin.replace(/\/+$/, '');
  const url = `${base}/api/embed/${encodeURIComponent(campaignId)}`;

  const res = await fetch(url, { signal });
  if (!res.ok) {
    throw new Error(`Kudoso embed request failed for campaign "${campaignId}" (HTTP ${res.status})`);
  }
  return (await res.json()) as EmbedResponse;
}

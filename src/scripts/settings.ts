/**
 * Runtime settings, read from `public/settings.json`.
 *
 * Values live in a JSON file rather than in source so they can be retuned by
 * editing one file. The fetch is best-effort by design: on any failure — 404,
 * offline, malformed JSON, a request that hangs — this resolves to an empty
 * object and the animation keeps its compiled-in defaults. A missing or broken
 * settings file can never take the page down.
 */

import type { EmergenceOptions } from './emergence';

/** Every key is optional: a missing or malformed value keeps its default. */
export interface Settings {
  emergence?: Partial<EmergenceOptions>;
}

/** Cap on how long a hanging request may stay outstanding. */
const TIMEOUT_MS = 4000;

let pending: Promise<Settings> | undefined;

/** Fetched at most once per page load and shared by every caller. */
export function loadSettings(): Promise<Settings> {
  pending ??= fetchSettings();
  return pending;
}

async function fetchSettings(): Promise<Settings> {
  const controller = new AbortController();
  const timer = window.setTimeout(() => controller.abort(), TIMEOUT_MS);

  try {
    const response = await fetch(`${import.meta.env.BASE_URL}settings.json`, {
      // Revalidate rather than trust a cached copy, so an edit takes effect on
      // the next load instead of after the CDN TTL.
      cache: 'no-cache',
      signal: controller.signal,
    });
    if (!response.ok) return {};

    const parsed: unknown = await response.json();
    return parsed !== null && typeof parsed === 'object' ? (parsed as Settings) : {};
  } catch {
    return {};
  } finally {
    window.clearTimeout(timer);
  }
}

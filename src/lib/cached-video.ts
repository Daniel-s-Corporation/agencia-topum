"use client";

import { useCallback, useEffect, useRef, useState } from "react";

// Cache Storage keeps the whole file on the device, which the HTTP cache does not
// promise for video (players fetch it in ranges, and browsers often keep only parts).
const CACHE_NAME = "topum-hero-video";

const hasCacheStorage = () =>
  typeof window !== "undefined" && "caches" in window && window.isSecureContext;

/**
 * Plays `url` from the device when an earlier visit saved it, and otherwise streams it
 * and saves a full copy once it can play through. Entries for any file not in `keep`
 * (an older cut) are dropped. Where Cache Storage is unavailable (plain http on a
 * local IP, private modes) it simply streams `url`.
 *
 * Returns the src to give the <video> (null until known) and a handler for its
 * canplaythrough event.
 */
export function useCachedVideo(url: string | null, keep: readonly string[]) {
  const [src, setSrc] = useState<string | null>(null);
  const fromCache = useRef(false);
  const saving = useRef(false);

  useEffect(() => {
    if (!url) return;
    let cancelled = false;
    let objectUrl: string | null = null;
    fromCache.current = false;

    (async () => {
      if (!hasCacheStorage()) {
        if (!cancelled) setSrc(url);
        return;
      }
      try {
        const cache = await caches.open(CACHE_NAME);
        const wanted = new Set(keep.map((k) => new URL(k, location.href).href));
        for (const req of await cache.keys())
          if (!wanted.has(req.url)) cache.delete(req);

        const hit = await cache.match(url);
        if (hit) {
          const blob = await hit.blob();
          if (cancelled) return;
          objectUrl = URL.createObjectURL(blob);
          fromCache.current = true;
          setSrc(objectUrl);
          return;
        }
      } catch {
        // Storage refused or full: fall through to streaming.
      }
      if (!cancelled) setSrc(url);
    })();

    return () => {
      cancelled = true;
      if (objectUrl) URL.revokeObjectURL(objectUrl);
      setSrc(null);
    };
    // `keep` is a constant list; only the url decides what to load.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [url]);

  const onCanPlayThrough = useCallback(() => {
    if (!url || fromCache.current || saving.current || !hasCacheStorage())
      return;
    saving.current = true;
    // In the background, once playback no longer needs the network to itself.
    (async () => {
      try {
        const res = await fetch(url, { cache: "force-cache" });
        if (res.ok && res.status === 200)
          await (await caches.open(CACHE_NAME)).put(url, res);
      } catch {
        // Not saved this time; the next visit streams and tries again.
      } finally {
        saving.current = false;
      }
    })();
  }, [url]);

  return { src, onCanPlayThrough };
}

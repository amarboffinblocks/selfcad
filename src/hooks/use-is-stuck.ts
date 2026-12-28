"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Tells whether a `position: sticky` element is currently stuck.
 *
 * Put the returned `sentinelRef` on an empty element placed right before
 * the sticky element; `offset` is the sticky element's `top` value in px.
 */
export function useIsStuck<T extends HTMLElement = HTMLDivElement>(offset = 0) {
  const sentinelRef = useRef<T>(null);
  const [isStuck, setIsStuck] = useState(false);

  useEffect(() => {
    const sentinel = sentinelRef.current;
    if (!sentinel) return;

    const observer = new IntersectionObserver(
      ([entry]) => setIsStuck(!entry.isIntersecting && entry.boundingClientRect.top < offset + 1),
      { rootMargin: `-${offset + 1}px 0px 0px 0px`, threshold: 0 },
    );

    observer.observe(sentinel);
    return () => observer.disconnect();
  }, [offset]);

  return { sentinelRef, isStuck };
}

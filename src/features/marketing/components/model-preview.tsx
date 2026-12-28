"use client";

import { useEffect, useRef, useState } from "react";
import { Loader2Icon, RotateCcwIcon } from "lucide-react";

import type { DetailedHTMLProps, HTMLAttributes } from "react";

type ModelViewerProps = DetailedHTMLProps<HTMLAttributes<HTMLElement>, HTMLElement> & {
  src: string;
  alt: string;
  poster?: string;
  "camera-controls"?: boolean;
  "auto-rotate"?: boolean;
  "auto-rotate-delay"?: number;
  "rotation-per-second"?: string;
  "shadow-intensity"?: string;
  exposure?: string;
  "interaction-prompt"?: string;
  "touch-action"?: string;
  loading?: "auto" | "lazy" | "eager";
};

declare module "react" {
  // eslint-disable-next-line @typescript-eslint/no-namespace
  namespace JSX {
    interface IntrinsicElements {
      "model-viewer": ModelViewerProps;
    }
  }
}

interface ModelPreviewProps {
  src: string;
  alt: string;
  poster?: string;
}

/**
 * Interactive GLB preview. The viewer (three.js) is only downloaded when a visitor
 * opens the 3D tab, so it costs nothing on first page load.
 */
export function ModelPreview({ src, alt, poster }: ModelPreviewProps) {
  const [ready, setReady] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);
  const viewerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    let cancelled = false;
    import("@google/model-viewer")
      .then(() => !cancelled && setReady(true))
      .catch(() => !cancelled && setFailed(true));
    return () => {
      cancelled = true;
    };
  }, []);

  // model-viewer fires plain DOM events, so listen on the element itself.
  useEffect(() => {
    const viewer = viewerRef.current;
    if (!ready || !viewer) return;
    const onLoad = () => setLoaded(true);
    const onError = () => setFailed(true);
    viewer.addEventListener("load", onLoad);
    viewer.addEventListener("error", onError);
    if ((viewer as HTMLElement & { loaded?: boolean }).loaded) setLoaded(true);
    return () => {
      viewer.removeEventListener("load", onLoad);
      viewer.removeEventListener("error", onError);
    };
  }, [ready]);

  return (
    <div className="absolute inset-0 bg-gradient-to-b from-white to-brand-50/60">
      {ready && !failed && (
        <model-viewer
          ref={viewerRef}
          src={src}
          alt={alt}
          poster={poster}
          loading="eager"
          camera-controls
          auto-rotate
          auto-rotate-delay={1500}
          rotation-per-second="18deg"
          shadow-intensity="0.8"
          exposure="1"
          interaction-prompt="none"
          touch-action="pan-y"
          style={{ width: "100%", height: "100%", backgroundColor: "transparent" }}
        />
      )}

      {!loaded && !failed && (
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
          <span className="inline-flex items-center gap-2 rounded-full bg-white/90 px-3.5 py-1.5 text-xs font-semibold text-brand-900 shadow-sm">
            <Loader2Icon className="size-3.5 animate-spin" aria-hidden="true" />
            Loading 3D model…
          </span>
        </div>
      )}

      {failed && (
        <div className="absolute inset-0 flex items-center justify-center p-6 text-center text-sm text-gray-600">
          The 3D preview could not be loaded. Please try the image view.
        </div>
      )}

      {loaded && (
        <p className="pointer-events-none absolute bottom-4 left-1/2 inline-flex -translate-x-1/2 items-center gap-1.5 rounded-full bg-white/90 px-3 py-1 text-xs font-medium text-gray-600 shadow-sm">
          <RotateCcwIcon className="size-3.5" aria-hidden="true" />
          Drag to rotate · scroll to zoom
        </p>
      )}
    </div>
  );
}

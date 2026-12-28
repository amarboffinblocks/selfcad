import { cn } from "@/lib/utils";

interface MarketingImageProps {
  src?: string;
  alt: string;
  className?: string;
  loading?: "eager" | "lazy";
}

/** Local marketing image. Falls back to a branded placeholder when no file is available. */
export function MarketingImage({ src, alt, className, loading }: MarketingImageProps) {
  if (!src) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={cn(
          "flex size-full items-center justify-center bg-brand-900 bg-[radial-gradient(circle_at_30%_20%,rgb(95_185_223/0.35),transparent_55%)]",
          className,
        )}
      >
        <svg aria-hidden="true" viewBox="0 0 120 90" className="h-16 w-auto opacity-80">
          <path d="M60 12 98 32 60 52 22 32z" className="fill-brand-300" />
          <path d="M22 32v28l38 20V52z" className="fill-brand-500" />
          <path d="M98 32v28L60 80V52z" className="fill-brand-400" />
        </svg>
      </div>
    );
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element -- plain <img> keeps this portable outside Next.js
    <img
      src={src}
      alt={alt}
      loading={loading}
      decoding="async"
      draggable={false}
      className={cn("size-full max-w-full object-cover", className)}
    />
  );
}

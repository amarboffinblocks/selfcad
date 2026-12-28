import { getInitial } from "@/lib/format";
import { cn } from "@/lib/utils";

interface AvatarProps {
  name: string;
  imageUrl?: string | null;
  size?: "sm" | "md";
  className?: string;
}

const sizes = {
  sm: "size-8 text-[13px]",
  md: "size-[34px] text-[15px]",
} as const;

export function Avatar({ name, imageUrl, size = "md", className }: AvatarProps) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "inline-flex shrink-0 items-center justify-center overflow-hidden rounded-full bg-brand-900 font-semibold text-white",
        sizes[size],
        className,
      )}
    >
      {imageUrl ? (
        // eslint-disable-next-line @next/next/no-img-element -- plain <img> keeps this portable outside Next.js
        <img src={imageUrl} alt="" className="size-full object-cover" />
      ) : (
        getInitial(name)
      )}
    </span>
  );
}

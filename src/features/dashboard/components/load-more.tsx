import { ChevronDownIcon, LoaderCircleIcon } from "lucide-react";

interface LoadMoreProps {
  remaining: number;
  isLoading: boolean;
  onLoadMore: () => void;
}

export function LoadMore({ remaining, isLoading, onLoadMore }: LoadMoreProps) {
  return (
    <button
      type="button"
      onClick={onLoadMore}
      disabled={isLoading}
      className="mt-1 flex h-14 w-full cursor-pointer items-center justify-center gap-2.5 rounded-[14px] border-[1.5px] border-dashed border-brand-300 bg-card text-[15px] font-semibold text-primary transition-colors outline-none hover:border-brand-400 hover:bg-accent focus-visible:ring-[3px] focus-visible:ring-ring/50 disabled:cursor-wait disabled:opacity-80"
    >
      {isLoading ? (
        <>
          <LoaderCircleIcon className="size-[18px] animate-spin" aria-hidden="true" />
          Loading projects…
        </>
      ) : (
        <>
          Load more projects
          <span className="font-medium text-muted-foreground">· {remaining} remaining</span>
          <ChevronDownIcon className="size-[18px]" aria-hidden="true" />
        </>
      )}
    </button>
  );
}

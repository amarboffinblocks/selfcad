import { ChevronDownIcon, LoaderCircleIcon } from "lucide-react";

import { Button } from "@/components/ui/button";

interface LoadMoreProps {
  remaining: number;
  isLoading: boolean;
  onLoadMore: () => void;
}

export function LoadMore({ remaining, isLoading, onLoadMore }: LoadMoreProps) {
  return (
    <Button
      type="button"
      variant="outline"
      onClick={onLoadMore}
      disabled={isLoading}
      className="mx-auto mt-2 h-11 rounded-full bg-card px-6 disabled:cursor-wait"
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
    </Button>
  );
}

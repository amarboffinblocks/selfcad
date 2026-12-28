import { SearchXIcon } from "lucide-react";

import { EmptyState } from "@/components/common/empty-state";
import { Button } from "@/components/ui/button";

interface NoResultsProps {
  search: string;
  onClear: () => void;
}

export function NoResults({ search, onClear }: NoResultsProps) {
  return (
    <EmptyState
      icon={<SearchXIcon />}
      title={<>No projects match &ldquo;{search}&rdquo;</>}
      description="Check the spelling, or try a different project name."
      actions={
        <Button variant="secondary" onClick={onClear}>
          Clear search
        </Button>
      }
    />
  );
}

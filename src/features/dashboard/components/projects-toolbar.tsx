"use client";

import { useEffect, useState } from "react";

import { SearchInput } from "@/components/common/search-input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useDebounce } from "@/hooks/use-debounce";
import { useIsStuck } from "@/hooks/use-is-stuck";
import { cn } from "@/lib/utils";
import type { ProjectSort } from "@/types";

import { HEADER_HEIGHT, SORT_OPTIONS } from "../constants";

interface ProjectsToolbarProps {
  search: string;
  sort: ProjectSort;
  onSearchChange: (value: string) => void;
  onSortChange: (value: ProjectSort) => void;
}

/** Search and sort for the projects grid. Sticks under the header while scrolling. */
export function ProjectsToolbar({
  search,
  sort,
  onSearchChange,
  onSortChange,
}: ProjectsToolbarProps) {
  const [term, setTerm] = useState(search);
  const [syncedSearch, setSyncedSearch] = useState(search);
  const debouncedTerm = useDebounce(term, 250);
  const { sentinelRef, isStuck } = useIsStuck(HEADER_HEIGHT);

  // Keep the input in sync when the URL changes from elsewhere (e.g. "Clear search").
  if (search !== syncedSearch) {
    setSyncedSearch(search);
    setTerm(search);
  }

  useEffect(() => {
    if (debouncedTerm !== search) onSearchChange(debouncedTerm);
    // eslint-disable-next-line react-hooks/exhaustive-deps -- only react to the debounced value
  }, [debouncedTerm]);

  return (
    <>
      <div ref={sentinelRef} aria-hidden="true" className="-mb-5 h-px" />
      <div
        className={cn(
          "sticky z-20 -my-3 flex flex-wrap items-center justify-between gap-3 bg-background py-3",
          // full-bleed background behind the sticky bar
          "shadow-[0_0_0_100vmax_var(--background)] [clip-path:inset(0_-100vmax)]",
        )}
        style={{ top: HEADER_HEIGHT }}
      >
        <span
          aria-hidden="true"
          className={cn(
            "absolute inset-x-[-100vmax] bottom-0 h-px transition-colors",
            isStuck ? "bg-border" : "bg-transparent",
          )}
        />
        <SearchInput
          label="Find project"
          placeholder="Search projects"
          value={term}
          onValueChange={setTerm}
          className="w-full sm:max-w-[420px] sm:flex-1 [&_input]:h-10"
        />
        <div className="flex items-center gap-2">
          <span id="sort-label" className="text-sm text-muted-foreground">
            Sort by
          </span>
          <Select value={sort} onValueChange={(value) => onSortChange(value as ProjectSort)}>
            <SelectTrigger aria-labelledby="sort-label" className="h-10 w-[168px]">
              <SelectValue />
            </SelectTrigger>
            <SelectContent align="end">
              {SORT_OPTIONS.map((option) => (
                <SelectItem key={option.value} value={option.value}>
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>
    </>
  );
}

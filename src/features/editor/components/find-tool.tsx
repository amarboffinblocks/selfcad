"use client";

import { useEffect, useRef } from "react";
import { SearchIcon } from "lucide-react";

import { Kbd, KbdGroup } from "@/components/ui/kbd";

/** "Find a tool" search on the ribbon. Ctrl/⌘ + F focuses it. Results come in Step 10. */
export function FindTool() {
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "f") {
        event.preventDefault();
        inputRef.current?.focus();
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <div className="relative w-[200px] shrink-0 xl:w-[248px]">
      <label htmlFor="find-tool" className="sr-only">
        Find tool
      </label>
      <SearchIcon
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-3 size-[18px] -translate-y-1/2 text-gray-500"
      />
      <input
        ref={inputRef}
        id="find-tool"
        type="search"
        placeholder="Find a tool…"
        className="peer h-10 w-full rounded-[10px] border border-input bg-background pr-[72px] pl-[38px] text-sm transition-colors outline-none placeholder:text-gray-500 hover:border-gray-300 focus:border-ring focus:bg-card focus:ring-[3px] focus:ring-ring/30 [&::-webkit-search-cancel-button]:hidden"
      />
      <KbdGroup
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 right-2 -translate-y-1/2 peer-focus:opacity-0"
      >
        <Kbd>Ctrl</Kbd>
        <Kbd>F</Kbd>
      </KbdGroup>
    </div>
  );
}

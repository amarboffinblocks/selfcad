"use client";

import { CoinsIcon, RefreshCwIcon } from "lucide-react";

import { IconButton } from "@/components/common/icon-button";
import { Button } from "@/components/ui/button";

import { useEditorStore } from "../store/use-editor-store";

/** Narrow card in the viewport's bottom-left corner: plan, AI credits and a buy button. */
export function CreditsCard() {
  const credits = useEditorStore((state) => state.credits);

  return (
    <section
      aria-label="Plan and credits"
      className="absolute bottom-4 left-4 flex w-[148px] flex-col gap-2 rounded-[12px] border border-border bg-card/95 p-2.5 shadow-[0_6px_18px_-6px_rgb(13_60_97/0.16),0_1px_3px_rgb(13_60_97/0.06)] backdrop-blur-sm"
    >
      <div className="flex items-center justify-between">
        <span
          title="Free Limited License"
          className="inline-flex h-5 items-center rounded-full bg-muted px-2 text-[10.5px] font-semibold tracking-wide text-muted-foreground uppercase"
        >
          Free plan
        </span>
        <IconButton
          label="Refresh credits"
          icon={<RefreshCwIcon />}
          tooltipSide="top"
          className="-my-1 -mr-1 size-6 rounded-[6px] [&_svg:not([class*='size-'])]:size-3.5"
        />
      </div>

      <p className="flex items-center gap-1.5 px-0.5 text-[13px] text-muted-foreground">
        <CoinsIcon aria-hidden="true" className="size-4 text-primary" />
        <strong className="text-base font-semibold text-foreground tabular-nums">{credits}</strong>
        credits
      </p>

      <Button size="sm" className="h-8 w-full rounded-[8px] text-[13px]">
        Buy credits
      </Button>
    </section>
  );
}

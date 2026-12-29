import { PlusIcon } from "lucide-react";

export function CreateProjectTile({ onClick }: { onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="flex min-h-[240px] cursor-pointer flex-col items-center justify-center gap-3 rounded-[18px] bg-brand-50/70 text-brand-800 transition-colors outline-none hover:bg-brand-50 focus-visible:ring-[3px] focus-visible:ring-ring/50 dark:text-brand-300"
    >
      <span
        aria-hidden="true"
        className="flex size-12 items-center justify-center rounded-full bg-white shadow-[0_1px_2px_rgb(13_60_97/0.08)]"
      >
        <PlusIcon className="size-[22px] text-primary" />
      </span>
      <span className="text-[15px] font-semibold">Create a new project</span>
    </button>
  );
}

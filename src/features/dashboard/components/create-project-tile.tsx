import { PlusIcon } from "lucide-react";

export function CreateProjectTile({ onClick }: { onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="flex min-h-[240px] cursor-pointer flex-col items-center justify-center gap-3 rounded-lg border-[1.5px] border-dashed border-brand-200 bg-card text-brand-800 transition-[box-shadow,border-color] outline-none hover:border-brand-400 hover:shadow-md focus-visible:ring-[3px] focus-visible:ring-ring/50 dark:text-brand-300"
    >
      <span
        aria-hidden="true"
        className="flex size-12 items-center justify-center rounded-full bg-accent"
      >
        <PlusIcon className="size-[22px] text-primary" />
      </span>
      <span className="text-[15px] font-semibold">Create a new project</span>
    </button>
  );
}

import type { NavMenuItem } from "../types";

/** Icon tile + label, shared by the nav dropdowns and the account menu. */
export function NavMenuItemRow({ item }: { item: NavMenuItem }) {
  const Icon = item.icon;
  return (
    <>
      <span
        aria-hidden="true"
        className="flex size-8 shrink-0 items-center justify-center rounded-[9px] bg-brand-50 text-brand-700"
      >
        <Icon className="size-4" strokeWidth={1.9} />
      </span>
      <span className="text-sm font-medium text-gray-800">{item.label}</span>
    </>
  );
}

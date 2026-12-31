"use client";

import { ChevronDownIcon } from "lucide-react";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Link } from "@/lib/navigation";

import type { NavLink } from "../types";
import { NavMenuItemRow } from "./nav-menu-item-row";

/**
 * A desktop nav section (Products, Learn, Support) that opens a list of
 * sub-pages, aligned to the trigger's left edge with a pointer under it.
 */
export function NavDropdown({ link }: { link: NavLink }) {
  return (
    <DropdownMenu modal={false}>
      <DropdownMenuTrigger className="group inline-flex cursor-pointer items-center gap-1 rounded-sm whitespace-nowrap text-gray-700 transition-colors outline-none hover:text-brand-700 focus-visible:ring-[3px] focus-visible:ring-ring/50 data-[state=open]:text-brand-700">
        {link.label}
        <ChevronDownIcon
          className="size-4 opacity-60 group-data-[state=open]:rotate-180"
          aria-hidden="true"
        />
      </DropdownMenuTrigger>
      <DropdownMenuContent
        align="start"
        sideOffset={14}
        className="relative w-64 overflow-visible rounded-[14px] p-1.5"
      >
        {/* Pointer under the trigger, so it is clear which menu opened. */}
        <span
          aria-hidden="true"
          className="absolute -top-[8px] left-[calc(var(--radix-dropdown-menu-trigger-width)/2-8px)] size-4 rotate-45 rounded-tl-[4px] border-t border-l border-border bg-popover"
        />
        {link.items?.map((item) => (
          <DropdownMenuItem
            key={item.label}
            asChild
            className="h-11 gap-3 rounded-[10px] px-2"
          >
            <Link href={item.href}>
              <NavMenuItemRow item={item} />
            </Link>
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

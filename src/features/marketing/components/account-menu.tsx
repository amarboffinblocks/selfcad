"use client";

import { ChevronDownIcon, LogOutIcon } from "lucide-react";

import { Avatar } from "@/components/common/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Link } from "@/lib/navigation";
import type { User } from "@/types";

import { ACCOUNT_MENU_ITEMS } from "../constants";
import { NavMenuItemRow } from "./nav-menu-item-row";

/** Signed-in visitor's avatar menu in the site header: profile, billing, objects and log out. */
export function AccountMenu({ user }: { user: User }) {
  return (
    <DropdownMenu modal={false}>
      <DropdownMenuTrigger
        aria-label={`Account menu for ${user.name}`}
        className="group flex h-10 cursor-pointer items-center gap-1.5 rounded-full py-1 pr-2 pl-1 transition-colors outline-none hover:bg-white/70 focus-visible:ring-[3px] focus-visible:ring-ring/50 data-[state=open]:bg-white/70"
      >
        <Avatar name={user.name} imageUrl={user.avatarUrl} />
        <ChevronDownIcon
          className="size-4 text-gray-500 group-data-[state=open]:rotate-180"
          aria-hidden="true"
        />
      </DropdownMenuTrigger>
      <DropdownMenuContent
        align="end"
        sideOffset={14}
        className="relative w-72 overflow-visible rounded-[14px] p-0"
      >
        {/* Pointer under the avatar, matching the nav dropdowns. */}
        <span
          aria-hidden="true"
          className="absolute -top-[8px] right-[calc(var(--radix-dropdown-menu-trigger-width)/2-8px)] size-4 rotate-45 rounded-tl-[4px] border-t border-l border-border bg-popover"
        />
        <div className="max-h-[calc(100dvh-104px)] overflow-y-auto rounded-[14px] p-1.5">
          <div className="flex items-center gap-3 px-2 py-2.5">
            <Avatar name={user.name} imageUrl={user.avatarUrl} />
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold text-gray-900">
                {user.name}
              </p>
              <p className="truncate text-xs text-gray-500">{user.email}</p>
            </div>
          </div>
          <DropdownMenuSeparator />
          {ACCOUNT_MENU_ITEMS.map((item) => (
            <DropdownMenuItem
              key={item.label}
              asChild
              className="h-10 gap-3 rounded-[10px] px-2"
            >
              <Link href={item.href}>
                <NavMenuItemRow item={item} />
              </Link>
            </DropdownMenuItem>
          ))}
          <DropdownMenuSeparator />
          <DropdownMenuItem className="h-10 gap-3 rounded-[10px] px-2 text-sm font-medium text-gray-800">
            <span
              aria-hidden="true"
              className="flex size-8 shrink-0 items-center justify-center rounded-[9px] bg-gray-100 text-gray-600"
            >
              <LogOutIcon className="size-4" />
            </span>
            Log Out
          </DropdownMenuItem>
        </div>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

"use client";

import { ChevronDownIcon, LogOutIcon, SettingsIcon } from "lucide-react";

import { Skeleton } from "@/components/ui/skeleton";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import type { User } from "@/types";

import { Avatar } from "./avatar";

interface UserMenuProps {
  user: User | null;
  /** "full" shows the name next to the avatar; "compact" shows only the avatar. */
  variant?: "full" | "compact";
}

export function UserMenu({ user, variant = "full" }: UserMenuProps) {
  if (!user) {
    return (
      <Skeleton className={variant === "full" ? "h-11 w-40 rounded-full" : "size-8 rounded-full"} />
    );
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        aria-label={`Account menu for ${user.name}`}
        className={
          variant === "full"
            ? "flex h-11 cursor-pointer items-center gap-2.5 rounded-full border border-border bg-card py-1 pr-2.5 pl-1 transition-colors outline-none hover:bg-accent focus-visible:ring-[3px] focus-visible:ring-ring/50 data-[state=open]:bg-accent"
            : "cursor-pointer rounded-full outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50"
        }
      >
        <Avatar
          name={user.name}
          imageUrl={user.avatarUrl}
          size={variant === "full" ? "md" : "sm"}
        />
        {variant === "full" && (
          <>
            <span className="hidden text-sm font-medium whitespace-nowrap text-gray-800 sm:inline dark:text-foreground">
              {user.name}
            </span>
            <ChevronDownIcon className="size-4 text-muted-foreground" aria-hidden="true" />
          </>
        )}
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-60">
        <div className="px-2.5 py-2">
          <p className="truncate text-sm font-semibold">{user.name}</p>
          <p className="truncate text-xs text-muted-foreground">{user.email}</p>
        </div>
        <DropdownMenuSeparator />
        <DropdownMenuLabel className="sr-only">Account</DropdownMenuLabel>
        <DropdownMenuItem>
          <SettingsIcon />
          Account settings
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem>
          <LogOutIcon />
          Sign out
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

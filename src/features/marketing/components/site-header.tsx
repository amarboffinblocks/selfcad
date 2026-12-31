"use client";

import { useEffect, useState } from "react";
import { BellIcon, ChevronDownIcon, MenuIcon, XIcon } from "lucide-react";

import { Logo } from "@/components/common/logo";
import { Button } from "@/components/ui/button";
import { routes } from "@/config/routes";
import { Link } from "@/lib/navigation";
import { cn } from "@/lib/utils";

import { MARKETING_LINKS, NAV_LINKS } from "../constants";
import { useSignedInUser } from "../hooks/use-signed-in-user";
import { AccountMenu } from "./account-menu";
import { MarketingContainer } from "./marketing-container";
import { NavDropdown } from "./nav-dropdown";
import { NavMenuItemRow } from "./nav-menu-item-row";

/**
 * Marketing nav. Sticky: transparent over the hero, frosted white once the page scrolls.
 * The menu is centred on wide screens; guests get Log in / Register, signed-in
 * users get Launch Editor, notifications and their account menu.
 */
export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [expanded, setExpanded] = useState<string | null>(null);
  const user = useSignedInUser();

  // Frosted background once the page scrolls under the header.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the mobile menu with Escape.
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <header
      className={cn(
        "fixed top-0 z-50 w-full transition-[background-color,box-shadow] duration-300",
        scrolled || open
          ? "bg-white/80 shadow-[0_1px_0_rgb(13_60_97/0.06),0_8px_24px_-16px_rgb(13_60_97/0.18)] backdrop-blur-xl"
          : "bg-transparent",
      )}
    >
      <MarketingContainer className="flex h-[72px] items-center justify-between gap-4 xl:grid xl:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)]">
        <div className="flex min-w-0 items-center">
          <Logo href={routes.home} />
        </div>

        <nav
          aria-label="Primary"
          className="hidden items-center gap-6 text-[15px] font-medium xl:flex 2xl:gap-9"
        >
          {NAV_LINKS.map((item) =>
            item.items ? (
              <NavDropdown key={item.label} link={item} />
            ) : (
              <Link
                key={item.label}
                href={item.href}
                aria-current={item.active ? "page" : undefined}
                className={cn(
                  "inline-flex items-center gap-1 rounded-sm whitespace-nowrap transition-colors outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50",
                  item.active
                    ? "font-semibold text-brand-700"
                    : "text-gray-700 hover:text-brand-700",
                )}
              >
                {item.label}
              </Link>
            ),
          )}
        </nav>

        <div className="flex items-center justify-end gap-2 sm:gap-3">
          {user ? (
            <>
              <Button
                asChild
                size="sm"
                className="hidden h-10 rounded-full px-5 md:inline-flex"
              >
                <Link href={MARKETING_LINKS.editor}>Launch Editor</Link>
              </Button>
              <button
                type="button"
                aria-label="Notifications"
                className="hidden size-10 cursor-pointer items-center justify-center rounded-full text-gray-700 transition-colors outline-none hover:bg-white/70 hover:text-gray-900 focus-visible:ring-[3px] focus-visible:ring-ring/50 md:inline-flex"
              >
                <BellIcon className="size-5" />
              </button>
              <AccountMenu user={user} />
            </>
          ) : (
            <>
              <Button
                asChild
                size="sm"
                variant="outline"
                className="hidden h-10 rounded-full bg-white/60 px-5 md:inline-flex"
              >
                <Link href={MARKETING_LINKS.login}>Log in</Link>
              </Button>
              <Button
                asChild
                size="sm"
                className="hidden h-10 rounded-full px-5 md:inline-flex"
              >
                <Link href={MARKETING_LINKS.signup}>Register</Link>
              </Button>
            </>
          )}
          <button
            type="button"
            className="inline-flex size-10 cursor-pointer items-center justify-center rounded-md text-gray-800 outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50 xl:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? (
              <XIcon className="size-5" />
            ) : (
              <MenuIcon className="size-5" />
            )}
          </button>
        </div>
      </MarketingContainer>

      {open && (
        <div
          id="mobile-nav"
          className="bg-white/95 px-5 pt-2 pb-5 backdrop-blur-xl sm:px-6 xl:hidden"
        >
          <nav
            aria-label="Mobile"
            className="flex flex-col text-[15px] font-medium"
          >
            {NAV_LINKS.map((item) =>
              item.items ? (
                <div key={item.label}>
                  <button
                    type="button"
                    aria-expanded={expanded === item.label}
                    onClick={() =>
                      setExpanded((current) =>
                        current === item.label ? null : item.label,
                      )
                    }
                    className={cn(
                      "flex h-11 w-full cursor-pointer items-center justify-between transition-colors",
                      expanded === item.label
                        ? "text-brand-700"
                        : "text-gray-800 hover:text-brand-700",
                    )}
                  >
                    {item.label}
                    <ChevronDownIcon
                      className={cn(
                        "size-4 opacity-50",
                        expanded === item.label && "rotate-180",
                      )}
                      aria-hidden="true"
                    />
                  </button>
                  {expanded === item.label && (
                    <div className="mb-2 flex flex-col gap-0.5 rounded-[14px] bg-brand-50/60 p-1.5">
                      {item.items.map((sub) => (
                        <Link
                          key={sub.label}
                          href={sub.href}
                          onClick={() => setOpen(false)}
                          className="flex h-11 items-center gap-3 rounded-[10px] px-2 transition-colors hover:bg-white"
                        >
                          <NavMenuItemRow item={sub} />
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <Link
                  key={item.label}
                  href={item.href}
                  aria-current={item.active ? "page" : undefined}
                  onClick={() => setOpen(false)}
                  className={cn(
                    "flex h-11 items-center justify-between transition-colors",
                    item.active
                      ? "font-semibold text-brand-700"
                      : "text-gray-800 hover:text-brand-700",
                  )}
                >
                  {item.label}
                </Link>
              ),
            )}
          </nav>
          <div
            className={cn(
              "mt-4 grid gap-2 md:hidden",
              user ? "grid-cols-1" : "grid-cols-2",
            )}
          >
            {user ? (
              <Button asChild className="rounded-full">
                <Link
                  href={MARKETING_LINKS.editor}
                  onClick={() => setOpen(false)}
                >
                  Launch Editor
                </Link>
              </Button>
            ) : (
              <>
                <Button asChild variant="outline" className="rounded-full">
                  <Link
                    href={MARKETING_LINKS.login}
                    onClick={() => setOpen(false)}
                  >
                    Log in
                  </Link>
                </Button>
                <Button asChild className="rounded-full">
                  <Link
                    href={MARKETING_LINKS.signup}
                    onClick={() => setOpen(false)}
                  >
                    Register
                  </Link>
                </Button>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
}

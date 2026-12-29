"use client";

import { useEffect, useState } from "react";
import { ArrowRightIcon, ChevronDownIcon, MenuIcon, XIcon } from "lucide-react";

import { Logo } from "@/components/common/logo";
import { Button } from "@/components/ui/button";
import { routes } from "@/config/routes";
import { Link } from "@/lib/navigation";
import { cn } from "@/lib/utils";

import { MARKETING_LINKS, NAV_LINKS } from "../constants";
import { MarketingContainer } from "./marketing-container";

/** Sticky marketing nav. Transparent over the hero, frosted white after scroll. */
export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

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
      <MarketingContainer className="flex h-16 items-center justify-between gap-4">
        <div className="flex min-w-0 items-center gap-6 xl:gap-8">
          <Logo href={routes.home} />
          <nav aria-label="Primary" className="hidden items-center gap-5 text-sm font-medium xl:flex 2xl:gap-7">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                aria-current={item.active ? "page" : undefined}
                className={cn(
                  "inline-flex items-center gap-1 rounded-sm whitespace-nowrap transition-colors outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50",
                  item.active ? "font-semibold text-brand-700" : "text-gray-600 hover:text-gray-900",
                )}
              >
                {item.label}
                {item.hasMenu && (
                  <ChevronDownIcon className="size-4" aria-hidden="true" />
                )}
              </Link>
            ))}
          </nav>
        </div>

        <div className="flex items-center gap-3 sm:gap-5">
          <Link
            href={MARKETING_LINKS.login}
            className="hidden rounded-sm text-sm font-medium text-gray-800 transition-colors outline-none hover:text-brand-700 focus-visible:ring-[3px] focus-visible:ring-ring/50 md:inline-block"
          >
            Login
          </Link>
          <Button asChild size="sm" className="group rounded-full px-4 sm:px-5">
            <Link href={MARKETING_LINKS.editor}>
              Launch Editor
              <ArrowRightIcon className="transition-transform group-hover:translate-x-0.5" />
            </Link>
          </Button>
          <button
            type="button"
            className="inline-flex size-10 cursor-pointer items-center justify-center rounded-md text-gray-800 outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50 xl:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <XIcon className="size-5" /> : <MenuIcon className="size-5" />}
          </button>
        </div>
      </MarketingContainer>

      {open && (
        <div id="mobile-nav" className="bg-white/95 px-5 pt-2 pb-5 backdrop-blur-xl sm:px-6 xl:hidden">
          <nav aria-label="Mobile" className="flex flex-col text-[15px] font-medium">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                aria-current={item.active ? "page" : undefined}
                onClick={() => setOpen(false)}
                className={cn(
                  "flex h-11 items-center justify-between transition-colors",
                  item.active ? "font-semibold text-brand-700" : "text-gray-800 hover:text-brand-700",
                )}
              >
                {item.label}
                {item.hasMenu && <ChevronDownIcon className="size-4 opacity-50" aria-hidden="true" />}
              </Link>
            ))}
          </nav>
          <div className="mt-4 grid grid-cols-2 gap-2 md:hidden">
            <Button asChild variant="outline" className="rounded-full">
              <Link href={MARKETING_LINKS.login} onClick={() => setOpen(false)}>
                Login
              </Link>
            </Button>
            <Button asChild className="rounded-full">
              <Link href={MARKETING_LINKS.editor} onClick={() => setOpen(false)}>
                Launch Editor
              </Link>
            </Button>
          </div>
        </div>
      )}
    </header>
  );
}

"use client";

import { useEffect, useState } from "react";
import { ArrowRightIcon, ChevronDownIcon, MenuIcon, SearchIcon, XIcon } from "lucide-react";

import { Logo } from "@/components/common/logo";
import { Button } from "@/components/ui/button";
import { routes } from "@/config/routes";
import { Link } from "@/lib/navigation";
import { cn } from "@/lib/utils";

import { MARKETING_LINKS, NAV_LINKS } from "../constants";
import { MarketingContainer } from "./marketing-container";

/** Sticky marketing nav. Transparent over the hero, solid after scroll. */
export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed top-0 z-50 w-full border-b transition-all duration-300",
        scrolled || open
          ? "border-border/80 bg-white/85 shadow-[0_8px_30px_-12px_rgb(13_60_97/0.12)] backdrop-blur-[18px]"
          : "border-transparent bg-transparent",
      )}
    >
      <MarketingContainer className="flex h-16 items-center justify-between gap-4">
        <div className="flex min-w-0 items-center gap-8 xl:gap-10">
          <Logo href={routes.home} />
          <nav aria-label="Primary" className="hidden items-center gap-5 text-sm font-medium xl:flex 2xl:gap-7">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className={cn(
                  "inline-flex items-center gap-1 whitespace-nowrap transition-colors",
                  item.active ? "font-semibold text-brand-700" : "text-gray-600 hover:text-gray-900",
                )}
              >
                {item.label}
                {item.hasMenu && <ChevronDownIcon className="size-4" aria-hidden="true" />}
              </Link>
            ))}
          </nav>
        </div>

        <div className="flex items-center gap-3 sm:gap-5">
          <button
            type="button"
            aria-label="Search"
            className="hidden p-1 text-gray-500 transition-colors hover:text-gray-800 md:inline-flex"
          >
            <SearchIcon className="size-5" />
          </button>
          <span aria-hidden="true" className="hidden h-4 w-px bg-border md:block" />
          <Link
            href={MARKETING_LINKS.login}
            className="hidden text-sm font-medium text-gray-800 transition-colors hover:text-gray-900 md:inline-block"
          >
            Login
          </Link>
          <Button asChild size="sm" className="rounded-full px-5">
            <Link href={MARKETING_LINKS.editor}>
              Launch Editor
              <ArrowRightIcon />
            </Link>
          </Button>
          <button
            type="button"
            className="inline-flex size-10 items-center justify-center rounded-md text-gray-800 xl:hidden"
            aria-expanded={open}
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <XIcon className="size-5" /> : <MenuIcon className="size-5" />}
          </button>
        </div>
      </MarketingContainer>

      {open && (
        <div className="border-t border-border bg-white px-5 py-4 sm:px-6 xl:hidden">
          <nav aria-label="Mobile" className="flex flex-col gap-3 text-sm font-medium">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                onClick={() => setOpen(false)}
                className={item.active ? "text-brand-700" : "text-gray-800"}
              >
                {item.label}
              </Link>
            ))}
            <Link href={MARKETING_LINKS.login} onClick={() => setOpen(false)}>
              Login
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}

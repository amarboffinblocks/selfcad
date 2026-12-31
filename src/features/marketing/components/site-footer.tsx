import { MailIcon } from "lucide-react";

import { Logo } from "@/components/common/logo";
import { routes } from "@/config/routes";

import {
  FOOTER_COLUMNS,
  FOOTER_LEGAL_LINKS,
  FOOTER_PAGE_LINKS,
  FOOTER_SOCIAL_LINKS,
  FOOTER_TAGLINE,
} from "../constants";
import { MarketingContainer } from "./marketing-container";
import { NewsletterForm } from "./newsletter-form";
import { SocialIcon } from "./social-icon";

/** Fixed so the page can be prerendered; update it each January. */
const COPYRIGHT_YEAR = 2026;

const headingClasses = "mb-4 text-sm leading-5 font-semibold text-white";
const linkClasses =
  "rounded-sm transition-colors outline-none hover:text-white focus-visible:ring-[3px] focus-visible:ring-white/40";

/** Deep-navy marketing footer: brand and link columns, a newsletter band, then the legal bar. */
export function SiteFooter() {
  return (
    <footer className="relative z-10 w-full bg-[#0b2740] pt-32 pb-10 text-white md:pt-40 md:pb-12">
      <MarketingContainer>
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:gap-16">
          {/* Brand */}
          <div className="max-w-sm">
            <Logo href={routes.home} className="mb-3 [&_span]:text-white" />
            <p className="mb-5 text-sm text-white/70">{FOOTER_TAGLINE}</p>
            <ul className="flex items-center gap-2">
              {FOOTER_SOCIAL_LINKS.map((social) => (
                <li key={social.label}>
                  <a
                    href={social.href}
                    aria-label={social.label}
                    className="flex size-9 items-center justify-center rounded-full bg-white/10 text-white/75 transition-colors outline-none hover:bg-white/15 hover:text-white focus-visible:ring-[3px] focus-visible:ring-white/40"
                  >
                    <SocialIcon name={social.icon} className="size-4" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Link columns */}
          <div className="grid grid-cols-2 gap-x-8 gap-y-10 sm:grid-cols-4">
            {FOOTER_COLUMNS.map((column) => (
              <nav key={column.title} aria-label={column.title}>
                <h2 className={headingClasses}>{column.title}</h2>
                <ul className="space-y-3 text-sm text-white/70">
                  {column.links.map((link) => (
                    <li key={link.label}>
                      <a href={link.href} className={linkClasses}>
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}

            {/* Pages without sub-links, stacked as headings in one column */}
            <nav aria-label="Company">
              <ul className="space-y-4">
                {FOOTER_PAGE_LINKS.map((link) => (
                  <li key={link.label} className="leading-5">
                    <a
                      href={link.href}
                      className={`text-sm font-semibold text-white ${linkClasses} hover:text-white/80`}
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </div>

        {/* Newsletter */}
        <div className="mt-14 mb-10 flex flex-col gap-5 md:flex-row md:items-center md:justify-between md:gap-10">
          <div className="flex items-center gap-4">
            <span
              aria-hidden="true"
              className="flex size-11 shrink-0 items-center justify-center rounded-[12px] bg-brand-500/20 text-brand-300"
            >
              <MailIcon className="size-5" />
            </span>
            <div>
              <h2 className="mb-0.5 text-[15px] font-semibold text-white">
                Stay Updated
              </h2>
              <p className="text-sm text-white/65">
                Subscribe to our newsletter to get our latest news.
              </p>
            </div>
          </div>
          <NewsletterForm />
        </div>

        <div className="flex flex-col gap-4 border-t border-white/[0.08] pt-7 text-xs text-white/55 md:flex-row md:items-center md:justify-between">
          <ul className="flex flex-wrap gap-x-7 gap-y-2">
            {FOOTER_LEGAL_LINKS.map((link) => (
              <li key={link.label}>
                <a href={link.href} className={linkClasses}>
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <p>
            © {COPYRIGHT_YEAR} SelfCAD is created and operated by{" "}
            <span className="font-semibold text-white/80">
              CROSSBROWSER 3D LLC
            </span>
            . All rights reserved.
          </p>
        </div>
      </MarketingContainer>
    </footer>
  );
}

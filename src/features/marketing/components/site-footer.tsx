import { MessageSquareIcon } from "lucide-react";

import { Logo } from "@/components/common/logo";
import { routes } from "@/config/routes";
import { siteConfig } from "@/config/site";

import { FOOTER_COLUMNS } from "../constants";
import { MarketingContainer } from "./marketing-container";

/** Black marketing footer with product, pricing, learn and company columns. */
export function SiteFooter() {
  return (
    <footer className="relative z-10 w-full border-t border-white/10 bg-[#0a1120] pt-32 pb-10 text-white md:pt-40 md:pb-12">
      <MarketingContainer>
        <div className="mb-10 grid grid-cols-2 gap-8 md:mb-12 md:grid-cols-4 lg:grid-cols-6">
          <div className="col-span-2 mb-8 lg:col-span-2 lg:mb-0">
            <Logo href={routes.home} className="mb-4 [&_span]:text-white" />
            <p className="mb-6 max-w-sm text-sm leading-relaxed text-white/70">
              Turn ideas into production-ready 3D models with AI. Parametric CAD, sculpted organics,
              and instant slicer workflows in one browser tab.
            </p>
            <a
              aria-label="Community"
              href={siteConfig.links.help}
              className="flex size-9 items-center justify-center rounded-full bg-white/10 text-white/80 transition-colors hover:bg-brand-700 hover:text-white"
            >
              <MessageSquareIcon className="size-4" />
            </a>
          </div>

          {FOOTER_COLUMNS.map((column) => (
            <div key={column.title}>
              <h4 className="mb-4 text-sm font-semibold text-white">{column.title}</h4>
              <ul className="space-y-2.5 text-sm text-white/70">
                {column.links.map((link) => (
                  <li key={link.label}>
                    <a href={link.href} className="transition-colors hover:text-white">
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-8 text-xs text-white/60 sm:flex-row sm:items-center">
          <p>© 2026 SelfCAD is created and operated by CROSSBROWSER 3D LLC. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="transition-colors hover:text-white">
              Terms & Conditions
            </a>
            <a href="#" className="transition-colors hover:text-white">
              Privacy Policy
            </a>
          </div>
        </div>
      </MarketingContainer>
    </footer>
  );
}

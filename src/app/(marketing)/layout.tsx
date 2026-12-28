import { SiteFooter, SiteHeader } from "@/features/marketing";

/** Shared chrome for the public marketing site. */
export default function MarketingLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-dvh overflow-x-clip bg-white">
      <SiteHeader />
      {children}
      <SiteFooter />
    </div>
  );
}

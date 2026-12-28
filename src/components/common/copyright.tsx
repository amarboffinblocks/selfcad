import { siteConfig } from "@/config/site";

/** "© 2026 SelfCAD. All rights reserved." — year is resolved once and cached. */
export async function Copyright({ className }: { className?: string }) {
  "use cache";
  const year = new Date().getFullYear();

  return (
    <p className={className}>
      © {year} {siteConfig.name}. All rights reserved.
    </p>
  );
}

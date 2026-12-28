import { LEARN_LINKS } from "../constants";

/** Compact learning links for small screens, where the sidebar is hidden. */
export function LearnLinksStrip() {
  return (
    <nav
      aria-label="Learn"
      className="flex flex-wrap items-center gap-x-5 gap-y-2 rounded-[12px] border border-border bg-card px-4 py-3 text-sm lg:hidden"
    >
      <span className="text-muted-foreground">Learn:</span>
      {LEARN_LINKS.map((link) => (
        <a
          key={link.id}
          href={link.href}
          target={link.external ? "_blank" : undefined}
          rel={link.external ? "noreferrer" : undefined}
          className="font-semibold text-primary hover:text-brand-900 hover:underline"
        >
          {link.title}
        </a>
      ))}
    </nav>
  );
}

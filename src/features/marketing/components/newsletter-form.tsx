"use client";

import { Button } from "@/components/ui/button";

/**
 * Footer newsletter sign-up.
 * TODO: send the email to the newsletter service once its endpoint exists.
 */
export function NewsletterForm() {
  return (
    <form
      onSubmit={(event) => event.preventDefault()}
      className="flex w-full items-center gap-1.5 rounded-full bg-white/10 p-1.5 md:max-w-[420px]"
    >
      <label htmlFor="newsletter-email" className="sr-only">
        Email address
      </label>
      <input
        id="newsletter-email"
        type="email"
        required
        autoComplete="email"
        placeholder="Enter email address"
        className="h-9 min-w-0 flex-1 bg-transparent px-3 text-sm text-white outline-none placeholder:text-white/45"
      />
      <Button
        type="submit"
        size="sm"
        variant="inverse"
        className="h-9 rounded-full px-4"
      >
        Subscribe
      </Button>
    </form>
  );
}

"use client";

import { Button } from "@/components/ui/button";
import { Link } from "@/lib/navigation";

import { MARKETING_LINKS } from "../constants";
import { useSignedInUser } from "../hooks/use-signed-in-user";

/** CTA buttons: guests get "Get started", signed-in users go straight to the editor. */
export function CtaActions() {
  const signedIn = useSignedInUser() !== null;

  return (
    <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
      <Button
        asChild
        size="lg"
        variant="inverse"
        className="w-full rounded-full sm:w-auto"
      >
        {signedIn ? (
          <Link href={MARKETING_LINKS.editor}>Launch editor</Link>
        ) : (
          <Link href={MARKETING_LINKS.signup}>Get started</Link>
        )}
      </Button>
      <Button
        asChild
        size="lg"
        variant="outline-inverse"
        className="w-full rounded-full sm:w-auto"
      >
        <Link href={MARKETING_LINKS.pricing}>See pricing</Link>
      </Button>
    </div>
  );
}

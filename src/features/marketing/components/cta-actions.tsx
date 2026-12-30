"use client";

import { useEffect, useState } from "react";

import { Button } from "@/components/ui/button";
import { Link } from "@/lib/navigation";
import { userService, USE_MOCKS } from "@/services";

import { MARKETING_LINKS } from "../constants";

/**
 * True only once a real signed-in user is confirmed. Guests, failed requests
 * and mock mode all count as signed out, so visitors never see a button that
 * needs an account.
 */
function useIsSignedIn() {
  const [signedIn, setSignedIn] = useState(false);

  useEffect(() => {
    if (USE_MOCKS) return;
    let active = true;
    userService
      .me()
      .then((user) => {
        if (active) setSignedIn(Boolean(user));
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  return signedIn;
}

/** CTA buttons: guests get "Get started", signed-in users go straight to the editor. */
export function CtaActions() {
  const signedIn = useIsSignedIn();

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

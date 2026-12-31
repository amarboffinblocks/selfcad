"use client";

import { useEffect, useState } from "react";

import { userService, USE_MOCKS } from "@/services";
import type { User } from "@/types";

/**
 * The signed-in user, or null. Guests, failed requests and mock mode all count
 * as signed out, so visitors never see controls that need an account.
 *
 * Preview: in mock mode, add `?preview=signed-in` to the URL to see the page as
 * the mock user. It does nothing once the real API is on.
 */
export function useSignedInUser() {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    if (USE_MOCKS && !isSignedInPreview()) return;
    let active = true;
    userService
      .me()
      .then((me) => {
        if (active) setUser(me ?? null);
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  return user;
}

function isSignedInPreview() {
  return (
    new URLSearchParams(window.location.search).get("preview") === "signed-in"
  );
}

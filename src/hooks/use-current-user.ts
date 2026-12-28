"use client";

import { useEffect, useState } from "react";

import { userService } from "@/services";
import type { User } from "@/types";

/** Loads the signed-in user once. `user` is null while loading. */
export function useCurrentUser() {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    let active = true;
    userService.me().then((result) => {
      if (active) setUser(result);
    });
    return () => {
      active = false;
    };
  }, []);

  return user;
}

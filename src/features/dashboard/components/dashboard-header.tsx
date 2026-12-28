import { Logo } from "@/components/common/logo";
import { UserMenu } from "@/components/common/user-menu";
import { routes } from "@/config/routes";
import type { User } from "@/types";

import { HEADER_HEIGHT } from "../constants";

export function DashboardHeader({ user }: { user: User | null }) {
  return (
    <header
      className="sticky top-0 z-30 border-b border-border bg-card/90 backdrop-blur-md"
      style={{ height: HEADER_HEIGHT }}
    >
      <div className="mx-auto flex h-full max-w-[1440px] items-center justify-between gap-4 px-5 md:px-8">
        <div className="flex items-center gap-4">
          <Logo href={routes.dashboard} />
        </div>
        <UserMenu user={user} />
      </div>
    </header>
  );
}

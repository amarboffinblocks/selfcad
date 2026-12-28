import { Suspense } from "react";
import type { Metadata } from "next";

import { DashboardSkeleton, DashboardView } from "@/features/dashboard";

export const metadata: Metadata = {
  title: "Projects",
};

export default function DashboardPage() {
  return (
    // DashboardView reads search & sort from the URL, so it renders inside Suspense.
    <Suspense fallback={<DashboardSkeleton />}>
      <DashboardView />
    </Suspense>
  );
}

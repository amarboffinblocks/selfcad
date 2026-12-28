"use client";

import { RotateCcwIcon } from "lucide-react";

import { Button } from "@/components/ui/button";

interface AppErrorProps {
  error: Error & { digest?: string };
  retry: () => void;
}

export default function AppError({ retry }: AppErrorProps) {
  return (
    <div className="flex min-h-dvh flex-col items-center justify-center gap-4 px-6 text-center">
      <h1 className="text-2xl font-bold tracking-tight">Something went wrong</h1>
      <p className="max-w-md text-muted-foreground">
        We couldn&apos;t load this page. Please try again.
      </p>
      <Button onClick={() => retry()}>
        <RotateCcwIcon />
        Try again
      </Button>
    </div>
  );
}

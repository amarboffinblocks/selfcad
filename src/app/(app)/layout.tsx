/** Shared shell for the signed-in app (dashboard + editor). */
export default function AppLayout({ children }: { children: React.ReactNode }) {
  return <div className="min-h-dvh overflow-x-clip bg-background">{children}</div>;
}

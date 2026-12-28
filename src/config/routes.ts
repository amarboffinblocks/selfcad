/** Where "Try this prompt" sends visitors. Set NEXT_PUBLIC_SELFCAD_AI_URL to the live AI app. */
const AI_APP_URL = process.env.NEXT_PUBLIC_SELFCAD_AI_URL || "/dashboard";

/** Every internal URL in one place, so links never drift out of sync. */
export const routes = {
  home: "/",
  dashboard: "/dashboard",
  editor: (projectId: string) => `/editor/${encodeURIComponent(projectId)}`,
  /** Opens SelfCAD AI with the prompt typed in; the app handles sign-up when needed. */
  aiWithPrompt: (prompt: string, source: { category: string; project: string }) => {
    const params = new URLSearchParams({
      prompt,
      utm_source: "landing",
      utm_medium: "create_gallery",
      utm_content: `${source.category}/${source.project}`,
    });
    return `${AI_APP_URL}${AI_APP_URL.includes("?") ? "&" : "?"}${params.toString()}`;
  },
} as const;

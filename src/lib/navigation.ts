/**
 * Thin wrapper around Next.js navigation.
 *
 * Features import routing from here instead of "next/link" / "next/navigation".
 * When the UI moves into the SelfCAD React app, only this file has to be
 * re-pointed at that app's router (e.g. react-router).
 */
export { default as Link } from "next/link";
export { useParams, usePathname, useRouter, useSearchParams } from "next/navigation";

import { DEFAULT_PROJECT_SETTINGS } from "@/config/defaults";
import type { Project } from "@/types";

const HOUR = 60 * 60 * 1000;
const DAY = 24 * HOUR;

function ago(ms: number): string {
  return new Date(Date.now() - ms).toISOString();
}

const NAMES: Array<[name: string, editedMsAgo: number]> = [
  ["3d modeling", 1 * HOUR],
  ["Untitled-0", 3 * HOUR],
  ["Desk Organizer", 5 * HOUR],
  ["Phone Stand", 1 * DAY + 2 * HOUR],
  ["Gear Assembly", 2 * DAY],
  ["Drone Landing Gear", 3 * DAY],
  ["Miniature Windmill", 5 * DAY],
  ["Bicycle Stand", 7 * DAY],
  ["Planter Pot", 9 * DAY],
  ["Chess Knight", 14 * DAY],
  ["Lamp Shade", 21 * DAY],
  ["Keychain Tag", 32 * DAY],
  ["Cable Clip", 35 * DAY],
  ["Robot Arm Joint", 40 * DAY],
  ["Vase Spiral", 62 * DAY],
];

/** 48 projects in total, so "Load more" has something to load. */
export const mockProjects: Project[] = Array.from({ length: 48 }, (_, index) => {
  const [baseName, editedMsAgo] = NAMES[index % NAMES.length];
  const round = Math.floor(index / NAMES.length);
  const updatedMsAgo = editedMsAgo + round * 70 * DAY;

  return {
    id: `p_${String(index + 1).padStart(3, "0")}`,
    name: round === 0 ? baseName : `${baseName} v${round + 1}`,
    updatedAt: ago(updatedMsAgo),
    createdAt: ago(updatedMsAgo + 10 * DAY),
    thumbnailUrl: null,
    settings: { ...DEFAULT_PROJECT_SETTINGS },
  };
});

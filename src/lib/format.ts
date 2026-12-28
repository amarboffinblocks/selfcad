const MINUTE = 60 * 1000;
const HOUR = 60 * MINUTE;
const DAY = 24 * HOUR;
const WEEK = 7 * DAY;
const MONTH = 30 * DAY;

function plural(value: number, unit: string): string {
  return `${value} ${unit}${value === 1 ? "" : "s"} ago`;
}

/** "Edited 2 hours ago", "Edited yesterday", "Edited 3 weeks ago" … */
export function formatEditedAt(isoDate: string, now: Date = new Date()): string {
  const diff = now.getTime() - new Date(isoDate).getTime();

  if (diff < MINUTE) return "Edited just now";
  if (diff < HOUR) return `Edited ${plural(Math.floor(diff / MINUTE), "minute")}`;
  if (diff < DAY) return `Edited ${plural(Math.floor(diff / HOUR), "hour")}`;
  if (diff < 2 * DAY) return "Edited yesterday";
  if (diff < WEEK) return `Edited ${plural(Math.floor(diff / DAY), "day")}`;
  if (diff < MONTH) return `Edited ${plural(Math.floor(diff / WEEK), "week")}`;
  return `Edited ${plural(Math.floor(diff / MONTH), "month")}`;
}

/** First letter of a name, upper-cased, for avatars. */
export function getInitial(name: string): string {
  return name.trim().charAt(0).toUpperCase() || "?";
}

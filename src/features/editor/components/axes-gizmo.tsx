/** Small X/Y/Z axis indicator in the viewport corner. */
export function AxesGizmo() {
  return (
    <svg
      role="img"
      aria-label="Axes: X right, Y up, Z toward you"
      width="70"
      height="66"
      viewBox="0 0 70 66"
      className="absolute right-5 bottom-4"
    >
      <path d="M30 46V10" stroke="#22A06B" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M30 46l26 12" stroke="#D64545" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M30 46 8 60" stroke="#1777AD" strokeWidth="2.5" strokeLinecap="round" />
      <circle cx="30" cy="46" r="3" className="fill-gray-800 dark:fill-foreground" />
      <text x="26" y="8" fontSize="11" fontWeight="700" fill="#22A06B">
        Y
      </text>
      <text x="59" y="64" fontSize="11" fontWeight="700" fill="#D64545">
        X
      </text>
      <text x="0" y="64" fontSize="11" fontWeight="700" fill="#1777AD">
        Z
      </text>
    </svg>
  );
}

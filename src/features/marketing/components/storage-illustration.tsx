import { Cube, Floor } from "./scene-parts";

/** Browser window: SelfCAD running on the web. */
function WebScene() {
  return (
    <svg viewBox="0 0 320 180" className="h-full w-full" aria-hidden="true">
      <rect
        x="40"
        y="22"
        width="240"
        height="150"
        rx="12"
        className="fill-white"
      />
      <rect
        x="40"
        y="22"
        width="240"
        height="26"
        rx="12"
        className="fill-brand-50"
      />
      <rect x="40" y="36" width="240" height="12" className="fill-brand-50" />
      <circle cx="56" cy="35" r="3.5" className="fill-brand-200" />
      <circle cx="67" cy="35" r="3.5" className="fill-brand-200" />
      <circle cx="78" cy="35" r="3.5" className="fill-brand-200" />
      <rect
        x="110"
        y="29"
        width="120"
        height="12"
        rx="6"
        className="fill-white"
      />
      <rect
        x="120"
        y="33.5"
        width="52"
        height="3"
        rx="1.5"
        className="fill-brand-200"
      />
      <Floor cx={160} y={124} width={180} />
      <Cube x={160} y={92} size={26} />
    </svg>
  );
}

/** Desktop monitor: SelfCAD installed on your own PC. */
function PcScene() {
  return (
    <svg viewBox="0 0 320 180" className="h-full w-full" aria-hidden="true">
      <rect
        x="60"
        y="18"
        width="200"
        height="128"
        rx="12"
        className="fill-brand-200"
      />
      <rect
        x="67"
        y="25"
        width="186"
        height="114"
        rx="7"
        className="fill-white"
      />
      <Floor cx={160} y={102} width={150} />
      <Cube x={160} y={72} size={24} />
      <path d="M146 146h28l5 18h-38z" className="fill-brand-200" />
      <rect
        x="124"
        y="162"
        width="72"
        height="7"
        rx="3.5"
        className="fill-brand-300"
      />
    </svg>
  );
}

/** Preview art for a storage option card. */
export function StorageIllustration({ variant }: { variant: string }) {
  return variant === "pc" ? <PcScene /> : <WebScene />;
}

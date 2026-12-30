import { Cube, Floor } from "./scene-parts";

/** Four-point sparkle, the AI mark. */
function Sparkle({
  x,
  y,
  r,
  className,
}: {
  x: number;
  y: number;
  r: number;
  className: string;
}) {
  const k = r * 0.28;
  return (
    <path
      d={`M${x} ${y - r}Q${x + k} ${y - k} ${x + r} ${y}Q${x + k} ${y + k} ${x} ${y + r}Q${x - k} ${y + k} ${x - r} ${y}Q${x - k} ${y - k} ${x} ${y - r}Z`}
      className={className}
    />
  );
}

/** A prompt bar turns into a model. */
function GenerationScene() {
  return (
    <>
      <rect
        x="44"
        y="16"
        width="152"
        height="24"
        rx="12"
        className="fill-white"
      />
      <Sparkle x={60} y={28} r={6} className="fill-brand-500" />
      <rect
        x="74"
        y="25"
        width="70"
        height="3"
        rx="1.5"
        className="fill-brand-200"
      />
      <rect
        x="74"
        y="31"
        width="44"
        height="3"
        rx="1.5"
        className="fill-brand-100"
      />
      <Floor cx={120} y={104} width={160} />
      <Cube x={120} y={76} size={22} />
      <Sparkle x={160} y={66} r={5} className="fill-brand-300" />
      <Sparkle x={82} y={84} r={3.5} className="fill-brand-300" />
    </>
  );
}

/** A chat instruction reshapes the model: the dashed outline marks its old top. */
function EditingScene() {
  return (
    <>
      <Floor cx={110} y={104} width={160} />
      <Cube x={100} y={58} size={22} height={34} />
      <polygon
        points="100,69 122,80 100,91 78,80"
        className="fill-none stroke-white/80"
        strokeDasharray="3 2.5"
        strokeWidth={1.25}
      />
      <rect
        x="136"
        y="20"
        width="84"
        height="34"
        rx="12"
        className="fill-white"
      />
      <path d="M146 54l-6 10 14-10z" className="fill-white" />
      <rect
        x="148"
        y="30"
        width="58"
        height="3"
        rx="1.5"
        className="fill-brand-200"
      />
      <rect
        x="148"
        y="38"
        width="38"
        height="3"
        rx="1.5"
        className="fill-brand-100"
      />
    </>
  );
}

/** Precise control: the move gizmo on the selected model. */
function ModelingScene() {
  return (
    <>
      <Floor cx={120} y={104} width={160} />
      <Cube x={120} y={76} size={22} />
      <g strokeWidth={2} strokeLinecap="round">
        <line
          x1="120"
          y1="76"
          x2="120"
          y2="34"
          className="stroke-emerald-500"
        />
        <line x1="120" y1="76" x2="160" y2="96" className="stroke-rose-500" />
        <line x1="120" y1="76" x2="80" y2="96" className="stroke-brand-600" />
      </g>
      <path d="M120 28l-5 8h10z" className="fill-emerald-500" />
      <path d="M166 99l-9.6-.6 4.5-8.9z" className="fill-rose-500" />
      <path d="M74 99l9.6-.6-4.5-8.9z" className="fill-brand-600" />
      <circle
        cx="120"
        cy="76"
        r="4"
        className="fill-white stroke-brand-700"
        strokeWidth={2}
      />
    </>
  );
}

/** Print-ready: a nozzle laying the model down layer by layer. */
function PrintScene() {
  return (
    <>
      <rect
        x="40"
        y="18"
        width="160"
        height="7"
        rx="3.5"
        className="fill-brand-200"
      />
      <rect
        x="106"
        y="14"
        width="28"
        height="18"
        rx="5"
        className="fill-brand-300"
      />
      <path d="M113 32h14l-4 12h-6z" className="fill-brand-500" />
      <Floor cx={120} y={104} width={160} />
      <Cube x={120} y={76} size={22} />
      <g className="stroke-white/45" strokeWidth={1}>
        {[84, 90, 96].map((y) => (
          <g key={y}>
            <line x1="98" y1={y} x2="120" y2={y + 11} />
            <line x1="120" y1={y + 11} x2="142" y2={y} />
          </g>
        ))}
      </g>
      <circle cx="120" cy="48" r="2" className="fill-brand-500" />
    </>
  );
}

const scenes: Record<string, () => React.JSX.Element> = {
  generation: GenerationScene,
  editing: EditingScene,
  modeling: ModelingScene,
  print: PrintScene,
};

/** Preview art for one AI workflow card, drawn in the same style as the storage cards. */
export function CopilotIllustration({ variant }: { variant: string }) {
  const Scene = scenes[variant] ?? GenerationScene;
  return (
    <svg viewBox="0 0 240 150" className="h-full w-full" aria-hidden="true">
      <Scene />
    </svg>
  );
}

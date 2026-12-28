"use client";

import { useEffect, useRef } from "react";
import { ChevronDownIcon, HouseIcon, OrbitIcon, VideoIcon, type LucideIcon } from "lucide-react";

import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { cn } from "@/lib/utils";

import { useEditorStore } from "../store/use-editor-store";
import type { CameraView } from "../types";

const CUBE_SIZE = 72;
const DRAG_SPEED = 0.6;

const FACES: { view: Exclude<CameraView, "home">; transform: string; tone: string }[] = [
  { view: "front", transform: "rotateY(0deg)", tone: "bg-card" },
  { view: "right", transform: "rotateY(90deg)", tone: "bg-[#EEF2F5] dark:bg-muted" },
  { view: "back", transform: "rotateY(180deg)", tone: "bg-[#F6F8FA] dark:bg-muted" },
  { view: "left", transform: "rotateY(-90deg)", tone: "bg-[#F6F8FA] dark:bg-muted" },
  { view: "top", transform: "rotateX(90deg)", tone: "bg-[#F9FBFC] dark:bg-card" },
  { view: "bottom", transform: "rotateX(-90deg)", tone: "bg-[#EEF2F5] dark:bg-muted" },
];

function CubeAction({
  label,
  icon: Icon,
  hasMenu,
  onClick,
  className,
}: {
  label: string;
  icon: LucideIcon;
  hasMenu?: boolean;
  onClick?: () => void;
  className?: string;
}) {
  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <button
          type="button"
          aria-label={label}
          aria-haspopup={hasMenu ? "menu" : undefined}
          onClick={onClick}
          className={cn(
            "absolute flex w-[34px] cursor-pointer flex-col items-center justify-center rounded-[8px] py-1.5 text-gray-500 transition-colors outline-none hover:bg-card/90 hover:text-foreground focus-visible:ring-[3px] focus-visible:ring-ring/50",
            className,
          )}
        >
          <Icon aria-hidden="true" className="size-5" strokeWidth={1.75} />
          {hasMenu && <ChevronDownIcon aria-hidden="true" className="-mt-0.5 size-3" />}
        </button>
      </TooltipTrigger>
      <TooltipContent side="right">{label}</TooltipContent>
    </Tooltip>
  );
}

/** Draggable navigation cube. Click a face to snap the camera; drag to orbit. */
export function ViewCube() {
  const camera = useEditorStore((state) => state.camera);
  const animate = useEditorStore((state) => state.animateCamera);
  const goToView = useEditorStore((state) => state.goToView);
  const rotateCamera = useEditorStore((state) => state.rotateCamera);

  const drag = useRef<{ x: number; y: number; start: typeof camera; moved: boolean } | null>(null);
  const justDragged = useRef(false);

  useEffect(() => {
    function onMove(event: PointerEvent) {
      const current = drag.current;
      if (!current) return;
      const dx = event.clientX - current.x;
      const dy = event.clientY - current.y;
      if (Math.abs(dx) + Math.abs(dy) > 3) current.moved = true;
      rotateCamera({ x: current.start.x - dy * DRAG_SPEED, y: current.start.y + dx * DRAG_SPEED });
    }
    function onUp() {
      if (drag.current?.moved) {
        justDragged.current = true;
        setTimeout(() => (justDragged.current = false), 0);
      }
      drag.current = null;
    }
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
    };
  }, [rotateCamera]);

  const snapTo = (view: CameraView) => {
    if (!justDragged.current) goToView(view);
  };

  return (
    <div className="absolute top-3 left-3 h-[176px] w-[196px] select-none">
      <CubeAction
        label="Home view"
        icon={HouseIcon}
        onClick={() => goToView("home")}
        className="top-0 left-0"
      />
      <CubeAction label="Camera: perspective" icon={VideoIcon} hasMenu className="top-0 right-0" />
      <CubeAction label="Orbit mode" icon={OrbitIcon} hasMenu className="top-[104px] left-0" />

      <div
        onPointerDown={(event) => {
          drag.current = { x: event.clientX, y: event.clientY, start: camera, moved: false };
        }}
        className="absolute top-3.5 left-[38px] flex h-[140px] w-32 cursor-grab touch-none items-center justify-center [perspective:480px] active:cursor-grabbing"
      >
        <span
          aria-hidden="true"
          className="absolute bottom-1.5 left-1/2 h-[22px] w-[110px] -translate-x-1/2 rounded-[50%] bg-[radial-gradient(ellipse_at_center,rgb(13_60_97/0.14),transparent_70%)]"
        />
        <div
          className="relative [transform-style:preserve-3d]"
          style={{
            width: CUBE_SIZE,
            height: CUBE_SIZE,
            transform: `rotateX(${camera.x}deg) rotateY(${camera.y}deg)`,
            transition: animate ? "transform 0.45s cubic-bezier(0.22, 1, 0.36, 1)" : "none",
          }}
        >
          {FACES.map((face) => (
            <button
              key={face.view}
              type="button"
              aria-label={`${face.view} view`}
              onClick={() => snapTo(face.view)}
              className={cn(
                "absolute inset-0 flex cursor-pointer items-center justify-center border border-[#C3CED8] text-[10.5px] font-bold tracking-[0.06em] text-gray-500 uppercase transition-colors outline-none [backface-visibility:hidden] hover:border-brand-400 hover:bg-brand-100 hover:text-brand-700 focus-visible:bg-brand-100 dark:border-input dark:text-muted-foreground",
                face.tone,
              )}
              style={{ transform: `${face.transform} translateZ(${CUBE_SIZE / 2}px)` }}
            >
              {face.view}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

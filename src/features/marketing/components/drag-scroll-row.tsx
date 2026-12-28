"use client";

import { useRef, type HTMLAttributes, type PointerEvent, type ReactNode } from "react";

import { cn } from "@/lib/utils";

interface DragScrollRowProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
}

/** Horizontal row with hidden scrollbar and mouse-drag scrolling. Touch keeps native swipe. */
export function DragScrollRow({ children, className, ...props }: DragScrollRowProps) {
  const rowRef = useRef<HTMLDivElement>(null);
  const dragRef = useRef({
    active: false,
    pointerId: -1,
    startX: 0,
    startScroll: 0,
    moved: false,
  });

  function onPointerDown(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerType !== "mouse" || event.button !== 0) return;
    const row = rowRef.current;
    if (!row || row.scrollWidth <= row.clientWidth + 1) return;

    dragRef.current = {
      active: true,
      pointerId: event.pointerId,
      startX: event.clientX,
      startScroll: row.scrollLeft,
      moved: false,
    };
    row.setPointerCapture(event.pointerId);
    row.classList.add("cursor-grabbing");
    row.classList.remove("cursor-grab");
  }

  function onPointerMove(event: PointerEvent<HTMLDivElement>) {
    const drag = dragRef.current;
    const row = rowRef.current;
    if (!drag.active || !row || event.pointerId !== drag.pointerId) return;

    const delta = event.clientX - drag.startX;
    if (Math.abs(delta) > 4) drag.moved = true;
    row.scrollLeft = drag.startScroll - delta;
  }

  function endDrag(event: PointerEvent<HTMLDivElement>) {
    const drag = dragRef.current;
    const row = rowRef.current;
    if (!drag.active || event.pointerId !== drag.pointerId) return;

    drag.active = false;
    row?.releasePointerCapture(event.pointerId);
    row?.classList.remove("cursor-grabbing");
    row?.classList.add("cursor-grab");
  }

  return (
    <div
      {...props}
      ref={rowRef}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={endDrag}
      onPointerCancel={endDrag}
      onClickCapture={(event) => {
        if (!dragRef.current.moved) return;
        event.preventDefault();
        event.stopPropagation();
        dragRef.current.moved = false;
      }}
      className={cn(
        "cursor-grab overflow-x-auto overscroll-x-contain select-none",
        "[-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden",
        className,
      )}
    >
      {children}
    </div>
  );
}

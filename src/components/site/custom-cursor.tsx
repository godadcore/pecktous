"use client";

import { useEffect, useRef, useState } from "react";

export function CustomCursor() {
  const [visible, setVisible] = useState(false);
  const [pressed, setPressed] = useState(false);
  const [hovering, setHovering] = useState(false);
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const pos = useRef({ x: -100, y: -100 });
  const ring = useRef({ x: -100, y: -100 });
  const raf = useRef<number | null>(null);

  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)").matches;
    if (!fine) return;

    document.body.classList.add("has-custom-cursor");
    setVisible(true);

    const move = (event: MouseEvent) => {
      pos.current.x = event.clientX;
      pos.current.y = event.clientY;

      // Dot snaps immediately — no spring lag.
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${event.clientX}px, ${event.clientY}px, 0) translate(-50%, -50%)`;
      }
    };

    const down = () => setPressed(true);
    const up = () => setPressed(false);
    const over = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null;
      setHovering(
        Boolean(
          target?.closest(
            "a, button, input, textarea, select, label, [role='button']",
          ),
        ),
      );
    };

    const tick = () => {
      // Ring catches up very quickly (almost 1:1).
      ring.current.x += (pos.current.x - ring.current.x) * 0.55;
      ring.current.y += (pos.current.y - ring.current.y) * 0.55;

      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ring.current.x}px, ${ring.current.y}px, 0) translate(-50%, -50%)`;
      }

      raf.current = window.requestAnimationFrame(tick);
    };

    window.addEventListener("mousemove", move, { passive: true });
    window.addEventListener("mousedown", down);
    window.addEventListener("mouseup", up);
    window.addEventListener("mouseover", over);
    raf.current = window.requestAnimationFrame(tick);

    return () => {
      document.body.classList.remove("has-custom-cursor");
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mousedown", down);
      window.removeEventListener("mouseup", up);
      window.removeEventListener("mouseover", over);
      if (raf.current != null) window.cancelAnimationFrame(raf.current);
    };
  }, []);

  if (!visible) return null;

  return (
    <>
      <div
        ref={dotRef}
        aria-hidden
        className="pointer-events-none fixed top-0 left-0 z-[9999] will-change-transform"
      >
        <div
          className="rounded-full border-2 border-white shadow-[0_0_0_1px_rgba(27,67,50,0.35),0_8px_20px_rgba(27,67,50,0.25)] transition-[width,height,background-color] duration-100"
          style={{
            width: pressed ? 12 : hovering ? 11 : 9,
            height: pressed ? 12 : hovering ? 11 : 9,
            background: hovering ? "#c9b1ff" : "#2f6b4f",
          }}
        />
      </div>
      <div
        ref={ringRef}
        aria-hidden
        className="pointer-events-none fixed top-0 left-0 z-[9998] will-change-transform"
      >
        <div
          className="rounded-full border-2 shadow-[0_8px_24px_rgba(27,67,50,0.18)] transition-[width,height,border-color,background-color] duration-100"
          style={{
            width: pressed ? 34 : hovering ? 56 : 40,
            height: pressed ? 34 : hovering ? 56 : 40,
            borderColor: hovering ? "#c9b1ff" : "#1b4332",
            background: hovering
              ? "rgba(201, 177, 255, 0.22)"
              : "rgba(255, 255, 255, 0.35)",
          }}
        />
      </div>
    </>
  );
}

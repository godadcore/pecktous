"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export function CustomCursor() {
  const [visible, setVisible] = useState(false);
  const [pressed, setPressed] = useState(false);
  const [hovering, setHovering] = useState(false);
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const springX = useSpring(x, { stiffness: 420, damping: 30, mass: 0.35 });
  const springY = useSpring(y, { stiffness: 420, damping: 30, mass: 0.35 });
  const ringX = useSpring(x, { stiffness: 200, damping: 24, mass: 0.5 });
  const ringY = useSpring(y, { stiffness: 200, damping: 24, mass: 0.5 });

  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)").matches;
    if (!fine) return;

    document.body.classList.add("has-custom-cursor");
    setVisible(true);

    const move = (event: MouseEvent) => {
      x.set(event.clientX);
      y.set(event.clientY);
    };
    const down = () => setPressed(true);
    const up = () => setPressed(false);
    const over = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null;
      const interactive = Boolean(
        target?.closest(
          "a, button, input, textarea, select, label, [role='button']",
        ),
      );
      setHovering(interactive);
    };

    window.addEventListener("mousemove", move);
    window.addEventListener("mousedown", down);
    window.addEventListener("mouseup", up);
    window.addEventListener("mouseover", over);

    return () => {
      document.body.classList.remove("has-custom-cursor");
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mousedown", down);
      window.removeEventListener("mouseup", up);
      window.removeEventListener("mouseover", over);
    };
  }, [x, y]);

  if (!visible) return null;

  return (
    <>
      <motion.div
        aria-hidden
        className="pointer-events-none fixed top-0 left-0 z-[9999]"
        style={{
          x: springX,
          y: springY,
          translateX: "-50%",
          translateY: "-50%",
        }}
      >
        <div
          className="rounded-full border-2 border-white shadow-[0_0_0_1px_rgba(27,67,50,0.35),0_8px_20px_rgba(27,67,50,0.25)] transition-all duration-200"
          style={{
            width: pressed ? 12 : hovering ? 11 : 9,
            height: pressed ? 12 : hovering ? 11 : 9,
            background: hovering ? "#c9b1ff" : "#2f6b4f",
          }}
        />
      </motion.div>
      <motion.div
        aria-hidden
        className="pointer-events-none fixed top-0 left-0 z-[9998]"
        style={{
          x: ringX,
          y: ringY,
          translateX: "-50%",
          translateY: "-50%",
        }}
      >
        <div
          className="rounded-full border-2 shadow-[0_8px_24px_rgba(27,67,50,0.18)] transition-all duration-300"
          style={{
            width: pressed ? 34 : hovering ? 58 : 42,
            height: pressed ? 34 : hovering ? 58 : 42,
            borderColor: hovering ? "#c9b1ff" : "#1b4332",
            background: hovering
              ? "rgba(201, 177, 255, 0.22)"
              : "rgba(255, 255, 255, 0.35)",
          }}
        />
      </motion.div>
    </>
  );
}

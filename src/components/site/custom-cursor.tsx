"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export function CustomCursor() {
  const [visible, setVisible] = useState(false);
  const [pressed, setPressed] = useState(false);
  const [hovering, setHovering] = useState(false);
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const springX = useSpring(x, { stiffness: 380, damping: 28, mass: 0.4 });
  const springY = useSpring(y, { stiffness: 380, damping: 28, mass: 0.4 });
  const ringX = useSpring(x, { stiffness: 180, damping: 22, mass: 0.55 });
  const ringY = useSpring(y, { stiffness: 180, damping: 22, mass: 0.55 });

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
        target?.closest("a, button, input, textarea, select, label, [role='button']"),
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
        className="pointer-events-none fixed top-0 left-0 z-[9999] mix-blend-difference"
        style={{
          x: springX,
          y: springY,
          translateX: "-50%",
          translateY: "-50%",
        }}
      >
        <div
          className="rounded-full bg-white transition-all duration-200"
          style={{
            width: pressed ? 10 : hovering ? 8 : 6,
            height: pressed ? 10 : hovering ? 8 : 6,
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
          className="rounded-full border transition-all duration-300"
          style={{
            width: pressed ? 28 : hovering ? 54 : 36,
            height: pressed ? 28 : hovering ? 54 : 36,
            borderColor: hovering
              ? "rgba(201, 177, 255, 0.95)"
              : "rgba(47, 107, 79, 0.75)",
            background: hovering
              ? "rgba(201, 177, 255, 0.18)"
              : "rgba(47, 107, 79, 0.08)",
          }}
        />
      </motion.div>
    </>
  );
}

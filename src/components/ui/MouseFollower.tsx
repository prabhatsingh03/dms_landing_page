"use client";
import { useEffect, useState } from "react";
import { motion, useSpring } from "framer-motion";

export default function MouseFollower() {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  const springConfig = { damping: 25, stiffness: 200 };
  const cursorX = useSpring(0, springConfig);
  const cursorY = useSpring(0, springConfig);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      cursorX.set(e.clientX - 16);
      cursorY.set(e.clientY - 16);
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [cursorX, cursorY]);

  return (
    <motion.div
      style={{
        translateX: cursorX,
        translateY: cursorY,
      }}
      className="fixed top-0 left-0 w-8 h-8 rounded-full border border-accent/50 pointer-events-none z-[9999] mix-blend-screen"
    >
      <div className="absolute inset-0 rounded-full bg-accent/20 blur-md" />
      <div className="absolute inset-[40%] rounded-full bg-accent shadow-[0_0_10px_var(--accent)]" />
    </motion.div>
  );
}

import { useEffect, useRef } from "react";

export default function CustomCursor() {
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const isFine = window.matchMedia("(pointer: fine)").matches;
    if (!isFine) return;

    let x = window.innerWidth / 2;
    let y = window.innerHeight / 2;
    let rx = x;
    let ry = y;
    let hovering = false;
    let raf = 0;

    const onMove = (e: MouseEvent) => {
      x = e.clientX;
      y = e.clientY;
      const t = e.target as HTMLElement | null;
      hovering = Boolean(
        t?.closest("a, button, input, textarea, select, [data-cursor='hover']")
      );
    };

    const loop = () => {
      rx += (x - rx) * 0.18;
      ry += (y - ry) * 0.18;
      if (dot.current) {
        dot.current.style.transform = `translate(${x - 3}px, ${y - 3}px)`;
      }
      if (ring.current) {
        const s = hovering ? 1.8 : 1;
        ring.current.style.transform = `translate(${rx - 16}px, ${ry - 16}px) scale(${s})`;
        ring.current.style.opacity = hovering ? "0.45" : "0.85";
      }
      raf = requestAnimationFrame(loop);
    };

    window.addEventListener("mousemove", onMove);
    raf = requestAnimationFrame(loop);
    return () => {
      window.removeEventListener("mousemove", onMove);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <>
      <div
        ref={dot}
        className="pointer-events-none fixed top-0 left-0 z-[90] hidden h-1.5 w-1.5 rounded-full bg-cocoa mix-blend-multiply md:block"
      />
      <div
        ref={ring}
        className="pointer-events-none fixed top-0 left-0 z-[90] hidden h-8 w-8 rounded-full border border-cocoa/50 md:block"
        style={{ transition: "opacity 0.2s ease" }}
      />
    </>
  );
}

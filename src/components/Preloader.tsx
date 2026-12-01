import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { isAppReady, markAppReady } from "../lib/ready";

export default function Preloader() {
  const [done, setDone] = useState(() => isAppReady());
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (done) {
      markAppReady();
      return;
    }
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        defaults: { ease: "power3.inOut" },
        onComplete: () => {
          markAppReady();
          setDone(true);
        },
      });
      tl.fromTo(
        ".pl-mark",
        { y: 40, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.7, ease: "power4.out" }
      )
        .fromTo(".pl-line", { scaleX: 0 }, { scaleX: 1, duration: 0.8 }, "-=0.2")
        .fromTo(".pl-sub", { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.45 }, "-=0.4")
        .to(".pl-drip", { height: 70, duration: 0.7, ease: "power2.in" }, "-=0.2")
        .to({}, { duration: 0.35 })
        .to(root.current, {
          yPercent: -100,
          duration: 0.9,
          ease: "power4.inOut",
        });
    }, root);
    return () => ctx.revert();
  }, [done]);

  if (done) return null;

  return (
    <div
      ref={root}
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-blush-200"
    >
      <p className="pl-mark font-script text-6xl text-cocoa md:text-7xl">Mercy</p>
      <div className="pl-line mt-3 h-px w-40 origin-left bg-cocoa/40" />
      <p className="pl-sub mt-3 font-sans text-[10px] tracking-[0.35em] text-rosewood uppercase">
        Beauty Studio
      </p>
      <div className="mt-8 flex flex-col items-center">
        <div className="h-2 w-6 rounded-sm bg-white/90" />
        <div className="h-8 w-5 rounded-b-sm bg-gradient-to-b from-white to-[#d9898a]" />
        <div className="pl-drip mt-0.5 w-[2px] rounded-full bg-[#c46b6e]" style={{ height: 0 }} />
      </div>
    </div>
  );
}

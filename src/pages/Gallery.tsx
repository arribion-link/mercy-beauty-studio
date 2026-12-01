import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { X } from "lucide-react";
import { gallery } from "../data/content";
import MagneticButton from "../components/MagneticButton";

export default function Gallery() {
  const root = useRef<HTMLElement>(null);
  const [active, setActive] = useState<number | null>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".g-hero", {
        y: 36,
        opacity: 0,
        duration: 0.9,
        stagger: 0.08,
        ease: "power3.out",
      });
      gsap.from(".g-item", {
        y: 40,
        opacity: 0,
        duration: 0.8,
        stagger: 0.07,
        ease: "power3.out",
        delay: 0.2,
      });
    }, root);
    return () => ctx.revert();
  }, []);

  useEffect(() => {
    document.body.style.overflow = active !== null ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [active]);

  return (
    <main ref={root} className="bg-blush-200 pt-28 pb-24">
      <header className="mx-auto max-w-3xl px-6 text-center">
        <p className="g-hero text-[11px] tracking-[0.32em] text-rosewood uppercase">The Work</p>
        <h1 className="g-hero font-script mt-2 text-6xl text-cocoa md:text-7xl">Recent Sets</h1>
        <p className="g-hero mx-auto mt-5 max-w-md text-sm text-cocoa/75">
          A handful of recent manicures — french, gel, chrome, and custom art. Tap any look to
          view it larger, then book the set you love.
        </p>
      </header>

      <div className="mx-auto mt-14 columns-1 gap-4 px-6 sm:columns-2 lg:columns-3 max-w-6xl">
        {gallery.map((g, i) => (
          <button
            key={g.src}
            type="button"
            onClick={() => setActive(i)}
            className="g-item img-zoom mb-4 block w-full overflow-hidden rounded-sm"
            data-cursor="hover"
          >
            <img
              src={g.src}
              alt={g.alt}
              className={`w-full object-cover ${g.tall ? "h-80 md:h-96" : "h-56 md:h-64"}`}
            />
            <span className="sr-only">{g.tag}</span>
          </button>
        ))}
      </div>

      <div className="mt-14 flex justify-center">
        <MagneticButton to="/book">Book this look</MagneticButton>
      </div>

      {active !== null && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-cocoa-dark/80 p-6 backdrop-blur-sm"
          onClick={() => setActive(null)}
        >
          <button
            type="button"
            className="absolute top-6 right-6 flex h-10 w-10 items-center justify-center rounded-full bg-blush-50 text-cocoa"
            aria-label="Close"
            onClick={() => setActive(null)}
          >
            <X className="h-5 w-5" />
          </button>
          <img
            src={gallery[active].src}
            alt={gallery[active].alt}
            className="max-h-[85vh] max-w-full rounded-sm object-contain shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          />
          <p className="absolute bottom-8 font-script text-3xl text-blush-50">
            {gallery[active].tag}
          </p>
        </div>
      )}
    </main>
  );
}

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Clock, Sparkles } from "lucide-react";
import MagneticButton from "../components/MagneticButton";
import { extraServices, services } from "../data/content";

gsap.registerPlugin(ScrollTrigger);

export default function Services() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".sv-hero", {
        y: 40,
        opacity: 0,
        duration: 1,
        stagger: 0.1,
        ease: "power3.out",
        delay: 0.15,
      });
      gsap.from(".sv-card", {
        y: 50,
        opacity: 0,
        duration: 0.9,
        stagger: 0.1,
        ease: "power3.out",
        scrollTrigger: { trigger: ".sv-grid", start: "top 80%" },
      });
    }, root);
    return () => ctx.revert();
  }, []);

  const all = [...services, ...extraServices];

  return (
    <main ref={root} className="bg-blush-200 pt-28 pb-24">
      <header className="mx-auto max-w-4xl px-6 text-center">
        <p className="sv-hero text-[11px] tracking-[0.32em] text-rosewood uppercase">The Menu</p>
        <h1 className="sv-hero font-script mt-2 text-6xl text-cocoa md:text-7xl">Nail Services</h1>
        <p className="sv-hero mx-auto mt-5 max-w-lg text-sm leading-relaxed text-cocoa/75">
          Every set is shaped, prepped and finished by hand. Choose a classic, go gel, or let me
          build something entirely yours — in studio or at your door.
        </p>
      </header>

      <div className="sv-grid mx-auto mt-16 grid max-w-6xl gap-6 px-6 sm:grid-cols-2">
        {all.map((s) => (
          <article
            key={s.id}
            className="sv-card group overflow-hidden rounded-sm bg-blush-50/50 shadow-sm"
          >
            <div className="img-zoom h-64 overflow-hidden md:h-72">
              <img src={s.image} alt={s.name} className="h-full w-full object-cover" />
            </div>
            <div className="flex items-start justify-between gap-4 p-5">
              <div>
                <h2 className="font-display text-2xl font-medium text-cocoa">{s.name}</h2>
                <p className="mt-2 max-w-sm text-sm leading-relaxed text-cocoa/70">{s.desc}</p>
                <p className="mt-3 flex items-center gap-1.5 text-[11px] tracking-wide text-rosewood uppercase">
                  <Clock className="h-3 w-3" />
                  {s.duration}
                </p>
              </div>
              <p className="shrink-0 font-display text-xl text-cocoa">{s.price}</p>
            </div>
          </article>
        ))}
      </div>

      <div className="mx-auto mt-16 max-w-3xl px-6">
        <div className="flex flex-col items-center gap-4 rounded-3xl bg-cocoa px-8 py-12 text-center text-blush-50">
          <Sparkles className="h-5 w-5 text-gold" />
          <h3 className="font-display text-3xl font-light italic">House calls available</h3>
          <p className="max-w-md text-sm text-blush-100/80">
            Can&apos;t make it to Kahawa West? I travel to you — same products, same care, plus a
            small travel fee. DM or call to arrange.
          </p>
          <MagneticButton to="/book" variant="light">
            Book a House Call
          </MagneticButton>
        </div>
      </div>
    </main>
  );
}

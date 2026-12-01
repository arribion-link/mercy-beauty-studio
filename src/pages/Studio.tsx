import { useEffect, useRef } from "react";
import gsap from "gsap";
import { Clock, Heart, MapPin, ShieldCheck, Sparkles, Home as HomeIcon } from "lucide-react";
import MagneticButton from "../components/MagneticButton";
import { LeafDecor } from "../components/LeafDecor";
import { STUDIO } from "../data/content";
import { imgs } from "../assets/imgs";

const values = [
  {
    icon: Sparkles,
    title: "Tailored to you",
    text: "Every set starts with a conversation — shape, length, colour, and how you actually live in your nails.",
  },
  {
    icon: ShieldCheck,
    title: "Clean, always",
    text: "Sterilised tools, fresh files, and professional hygiene at every appointment. Your hands are safe here.",
  },
  {
    icon: Heart,
    title: "A calm studio",
    text: "Soft light, unhurried appointments, and a space that feels like a pause in the day.",
  },
  {
    icon: HomeIcon,
    title: "House calls",
    text: "The same luxury, at your place. Perfect for bridesmaids, busy weeks, or a quiet night in.",
  },
];

export default function Studio() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".st-hero", {
        y: 36,
        opacity: 0,
        duration: 0.9,
        stagger: 0.1,
        ease: "power3.out",
      });
      gsap.from(".st-card", {
        y: 30,
        opacity: 0,
        duration: 0.8,
        stagger: 0.1,
        delay: 0.25,
        ease: "power3.out",
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <main ref={root} className="relative overflow-hidden bg-blush-200 pt-28 pb-24">
      <LeafDecor className="absolute top-32 right-8 hidden w-28 text-blush-400/60 lg:block" />

      <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 lg:grid-cols-2">
        <div>
          <p className="st-hero text-[11px] tracking-[0.32em] text-rosewood uppercase">The Studio</p>
          <h1 className="st-hero font-script mt-2 text-6xl text-cocoa md:text-7xl">Meet Mercy</h1>
          <div className="st-hero mt-6 space-y-4 text-sm leading-relaxed text-cocoa/80">
            <p>
              Mercy Beauty Studio is a one-woman luxury nail atelier in Kahawa West — opposite
              Quick Mart. I&apos;m Mercy, a certified nail technician who believes beautiful nails
              should feel as good as they look.
            </p>
            <p>
              From quiet french tips to sculpted art, every appointment is unhurried and made for
              you. If you can&apos;t come in, I come to you.
            </p>
          </div>
          <div className="st-hero mt-8">
            <MagneticButton to="/book">Book with Mercy</MagneticButton>
          </div>
        </div>
        <div className="st-hero img-zoom overflow-hidden rounded-sm border-4 border-white shadow-2xl">
          <img
            src={imgs.mercy}
            alt="Mercy"
            className="h-[460px] w-full object-cover object-top"
          />
        </div>
      </div>

      <div className="mx-auto mt-20 grid max-w-6xl gap-4 px-6 sm:grid-cols-2">
        {values.map((v) => (
          <article key={v.title} className="st-card rounded-2xl bg-blush-50/60 p-6">
            <v.icon className="h-5 w-5 text-rosewood" />
            <h3 className="font-display mt-4 text-2xl text-cocoa">{v.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-cocoa/70">{v.text}</p>
          </article>
        ))}
      </div>

      <div className="mx-auto mt-16 grid max-w-6xl overflow-hidden rounded-sm px-6 lg:grid-cols-2 lg:px-0">
        <div className="img-zoom min-h-[300px]">
          <img src={imgs.studio} alt="The studio" className="h-full w-full object-cover" />
        </div>
        <div className="flex flex-col justify-center bg-blush-100/60 px-8 py-12">
          <h2 className="font-script text-5xl text-cocoa">Visit us</h2>
          <div className="mt-6 space-y-4">
            <p className="flex items-start gap-3 text-sm">
              <MapPin className="mt-0.5 h-4 w-4 text-rosewood" />
              <span>
                {STUDIO.address}
                <br />
                {STUDIO.city}
              </span>
            </p>
            <div className="flex items-start gap-3 text-sm">
              <Clock className="mt-0.5 h-4 w-4 text-rosewood" />
              <div>
                {STUDIO.hours.map((h) => (
                  <p key={h.days}>
                    {h.days}: {h.time}
                  </p>
                ))}
              </div>
            </div>
          </div>
          <p className="mt-6 text-sm text-cocoa/70">
            Walk-ins are welcome when time allows — booking is always best. DM or call{" "}
            <a href={STUDIO.tel} className="link-underline font-medium text-cocoa">
              {STUDIO.phoneDisplay}
            </a>
            .
          </p>
        </div>
      </div>
    </main>
  );
}

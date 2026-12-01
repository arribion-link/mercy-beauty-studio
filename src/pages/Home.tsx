import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Clock, MapPin } from "lucide-react";
import { HangingBottles, Petals, StandingBottles } from "../components/PolishBottles";
import { LeafDecor } from "../components/LeafDecor";
import MagneticButton from "../components/MagneticButton";
import { customArt, gallery, services, STUDIO } from "../data/content";
import { imgs } from "../assets/imgs";
import { useReveal } from "../hooks/useReveal";
import { onAppReady } from "../lib/ready";

gsap.registerPlugin(ScrollTrigger);

export default function Home() {
  const heroRef = useRef<HTMLElement>(null);
  const aboutRef = useReveal<HTMLElement>();
  const svcRef = useReveal<HTMLElement>();
  const galRef = useReveal<HTMLElement>();
  const stuRef = useReveal<HTMLElement>();

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.set([".hero-char", ".hero-sub", ".hero-cta"], { opacity: 0 });
      gsap.to(".hero-bg", {
        yPercent: 18,
        ease: "none",
        scrollTrigger: {
          trigger: heroRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
    }, heroRef);

    const stop = onAppReady(() => {
      ctx.add(() => {
        gsap.fromTo(
          ".hero-char",
          { y: 80, opacity: 0, rotateX: -40 },
          {
            y: 0,
            opacity: 1,
            rotateX: 0,
            stagger: 0.028,
            duration: 1.05,
            ease: "power4.out",
          }
        );
        gsap.fromTo(
          ".hero-sub",
          { y: 24, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.9, ease: "power3.out", delay: 0.45 }
        );
        gsap.fromTo(
          ".hero-cta",
          { y: 16, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.8, delay: 0.65 }
        );
      });
    });

    return () => {
      stop();
      ctx.revert();
    };
  }, []);

  const title = "Mercy Beauty Studio";

  return (
    <main className="overflow-x-hidden bg-blush-200">
      {/* HERO */}
      <section
        ref={heroRef}
        className="grain relative flex min-h-svh items-center justify-center overflow-hidden"
      >
        <img
          src={imgs.hero}
          alt=""
          className="hero-bg absolute inset-0 h-[120%] w-full object-cover"
        />
        <div className="absolute inset-0 bg-linear-to-b from-[#e8b8bc]/35 via-[#f0c8c8]/45 to-blush-200" />
        <Petals />
        <HangingBottles />

        <div className="relative z-10 mx-auto max-w-4xl px-6 pt-36 pb-36 text-center md:pt-40">
          <p className="hero-cta mb-5 inline-flex items-center gap-2 rounded-full border border-white/40 bg-white/15 px-4 py-1 text-[10px] tracking-[0.28em] text-white uppercase backdrop-blur-sm">
            House calls available
          </p>
          <h1 className="font-display text-5xl leading-[0.95] font-light text-white drop-shadow-sm sm:text-6xl md:text-7xl lg:text-8xl">
            {title.split(" ").map((word, wi) => (
              <span key={wi} className="mr-[0.28em] inline-block whitespace-nowrap">
                {word.split("").map((ch, i) => (
                  <span key={i} className="hero-char inline-block" style={{ perspective: 400 }}>
                    {ch}
                  </span>
                ))}
              </span>
            ))}
          </h1>
          <p className="hero-sub mx-auto mt-6 max-w-lg text-sm leading-relaxed text-white/90 md:text-[15px]">
            {STUDIO.tagline}
          </p>
          <div className="hero-cta mt-8 flex flex-wrap justify-center gap-3">
            <MagneticButton to="/book">Book Appointment</MagneticButton>
            <MagneticButton href={STUDIO.tel} variant="light">
              Call {STUDIO.phoneDisplay}
            </MagneticButton>
          </div>
        </div>

        <StandingBottles />
      </section>

      {/* ABOUT */}
      <section
        id="about"
        ref={aboutRef}
        className="relative overflow-hidden bg-blush-200 px-6 py-24 md:px-10 md:py-32"
      >
        <LeafDecor className="absolute top-16 left-[8%] hidden w-28 text-blush-400/80 lg:block" />
        <LeafDecor
          flip
          className="absolute right-[12%] bottom-20 hidden w-24 text-blush-400/70 lg:block"
        />

        <div className="mx-auto grid max-w-5xl items-center gap-10 lg:grid-cols-[0.9fr_1.2fr_0.9fr]">
          <div data-clip className="img-zoom relative mx-auto w-48 overflow-hidden rounded-sm border-4 border-white shadow-xl md:w-56 lg:mt-24">
            <img src={imgs.handsCoffee} alt="Manicured hands" className="h-64 w-full object-cover md:h-72" />
          </div>

          <div className="text-center">
            <p data-reveal className="text-[11px] tracking-[0.32em] text-rosewood uppercase">
              About
            </p>
            <h2 data-reveal className="font-script mt-2 text-6xl text-cocoa md:text-7xl">
              About Me
            </h2>
            <div data-reveal className="mx-auto mt-8 max-w-md space-y-4 text-sm leading-relaxed text-cocoa/80">
              <p>
                Hi, I&apos;m <span className="font-medium text-cocoa">Mercy</span>, a certified nail
                technician passionate about creating beautiful nails that help you feel confident
                every day.
              </p>
              <p>
                I believe every appointment should be relaxing, personal, and tailored to your
                individual style.
              </p>
              <p>
                Whether you love elegant nude nails or bold nail art, my goal is to create a look
                you&apos;ll love.
              </p>
            </div>
            <div data-reveal className="mt-8 flex justify-center">
              <MagneticButton to="/book" variant="ghost">
                Book Appointment
              </MagneticButton>
            </div>
          </div>

          <div data-clip className="img-zoom relative mx-auto w-48 overflow-hidden rounded-sm border-4 border-white shadow-xl md:w-56 lg:-mt-16">
            <img
              src="/images/mercy-portrait.png"
              alt="Mercy, founder of Mercy Beauty Studio"
              className="h-64 w-full object-cover object-top md:h-80"
            />
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section ref={svcRef} className="bg-blush-200 px-6 pb-24 md:px-10">
        <div className="mx-auto max-w-6xl">
          <div className="mb-12 text-center">
            <p data-reveal className="text-[11px] tracking-[0.32em] text-rosewood uppercase">
              Service
            </p>
            <h2 data-reveal className="font-script mt-2 text-5xl text-cocoa md:text-6xl">
              Current Nail Service
            </h2>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((s) => (
              <Link
                key={s.id}
                to="/services"
                data-reveal
                className="group block overflow-hidden rounded-sm bg-blush-100/60"
              >
                <div className="img-zoom aspect-4/5 overflow-hidden">
                  <img src={s.image} alt={s.name} className="h-full w-full object-cover" />
                </div>
                <div className="flex items-start justify-between gap-2 px-3 py-3">
                  <div>
                    <h3 className="text-sm font-medium text-cocoa">{s.name}</h3>
                    <p className="mt-1 text-[11px] leading-snug text-rosewood/80">{s.desc}</p>
                  </div>
                  <span className="shrink-0 text-[12px] font-medium text-cocoa">{s.price}</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* MARQUEE */}
      <div className="border-y border-cocoa/10 bg-blush-100/40 py-3 overflow-hidden">
        <div className="animate-marquee flex w-max gap-10 whitespace-nowrap text-[11px] tracking-[0.35em] text-rosewood uppercase">
          {Array.from({ length: 2 }).map((_, k) => (
            <span key={k} className="flex gap-10">
              {[
                "Gel",
                "Acrylic",
                "Nail Art",
                "House Calls",
                "Manicure",
                "Pedicure",
                "Extensions",
                "Chrome",
                "French Tips",
              ].map((t) => (
                <span key={t + k} className="flex items-center gap-10">
                  {t}
                  <span className="text-blush-400">✦</span>
                </span>
              ))}
            </span>
          ))}
        </div>
      </div>

      {/* GALLERY */}
      <section ref={galRef} className="bg-blush-200 px-6 py-24 md:px-10 md:py-32">
        <div className="mx-auto grid max-w-6xl items-start gap-12 lg:grid-cols-[1fr_1.1fr]">
          <div>
            <p data-reveal className="text-[11px] tracking-[0.32em] text-rosewood uppercase">
              Gallery
            </p>
            <h2 data-reveal className="font-script mt-2 text-5xl text-cocoa md:text-6xl">
              Recent Manicures
            </h2>
            <p data-reveal className="mt-6 max-w-sm text-sm leading-relaxed text-cocoa/75">
              Looking for something unique? Order a custom set tailored to your style. Choose your
              colours, shapes, and designs to create a one-of-a-kind look.
            </p>

            <div
              data-reveal
              className="mt-10 max-w-xs overflow-hidden rounded-sm border border-cocoa/10 bg-blush-100/70"
            >
              <div className="grid grid-cols-2 bg-blush-300/40 px-4 py-2 text-[10px] tracking-widest text-rosewood uppercase">
                <span>Item</span>
                <span className="text-right">Price</span>
              </div>
              {customArt.map((row) => (
                <div
                  key={row.item}
                  className="grid grid-cols-2 border-t border-cocoa/10 px-4 py-2.5 text-sm text-cocoa"
                >
                  <span>{row.item}</span>
                  <span className="text-right">{row.price}</span>
                </div>
              ))}
            </div>

            <div data-reveal className="mt-8 flex flex-wrap gap-3">
              <MagneticButton to="/book">Book Appointment</MagneticButton>
              <MagneticButton href={STUDIO.tiktok} variant="light">
                My TikTok
              </MagneticButton>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            {gallery.slice(0, 6).map((g, i) => (
              <Link
                to="/gallery"
                key={g.src}
                data-clip
                className={`img-zoom overflow-hidden rounded-sm ${
                  i === 1 || i === 4 ? "sm:translate-y-6" : ""
                } ${i === 0 ? "col-span-1 row-span-1" : ""}`}
              >
                <img src={g.src} alt={g.alt} className="h-40 w-full object-cover sm:h-48" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* STUDIO */}
      <section ref={stuRef} className="bg-blush-200 px-6 pb-24 md:px-10">
        <div className="mx-auto grid max-w-6xl overflow-hidden rounded-sm lg:grid-cols-2">
          <div data-clip className="img-zoom min-h-80">
            <img
              src={imgs.studio}
              alt="Inside Mercy Beauty Studio"
              className="h-full w-full object-cover"
            />
          </div>
          <div className="flex flex-col justify-center bg-blush-100/50 px-8 py-12 md:px-12">
            <p data-reveal className="text-[11px] tracking-[0.32em] text-rosewood uppercase">
              Studio
            </p>
            <h2 data-reveal className="font-script mt-2 text-5xl text-cocoa">
              Why Choose My Studio
            </h2>
            <div data-reveal className="mt-6 space-y-3 text-sm leading-relaxed text-cocoa/80">
              <p>We would love to welcome you to our shop.</p>
              <p>
                Every appointment is tailored to your style, we only use high-quality products, and
                we clean tools and professional hygiene standards.
              </p>
              <p>Enjoy a calm and welcoming studio experience — or book a house call.</p>
            </div>

            <div data-reveal className="mt-8 space-y-3">
              <div className="flex items-start gap-3 rounded-2xl bg-blush-50/80 px-4 py-3">
                <MapPin className="mt-0.5 h-4 w-4 text-rosewood" />
                <p className="text-sm">
                  {STUDIO.address}
                  <br />
                  {STUDIO.city}
                </p>
              </div>
              <div className="flex items-start gap-3 rounded-2xl bg-blush-50/80 px-4 py-3">
                <Clock className="mt-0.5 h-4 w-4 text-rosewood" />
                <div className="text-sm">
                  {STUDIO.hours.map((h) => (
                    <p key={h.days}>
                      {h.days}: {h.time}
                    </p>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

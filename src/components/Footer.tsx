import { Link } from "react-router-dom";
import { Mail, MapPin, Phone } from "lucide-react";
import { STUDIO } from "../data/content";

function TikTokIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden>
      <path d="M14.5 3c.4 2.4 1.7 4.2 4.1 4.6v2.4c-1.4 0-2.7-.4-3.9-1.2v6.7c0 3.6-2.8 6.3-6.5 6.3S1.7 19.1 1.7 15.5 4.6 9.2 8.2 9.2c.4 0 .8 0 1.2.1v2.6c-.4-.1-.8-.2-1.2-.2-2.1 0-3.8 1.8-3.8 3.8s1.7 3.8 3.8 3.8 3.8-1.7 3.8-3.8V3h2.7z" />
    </svg>
  );
}

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-[#c9a0a4] text-cocoa-dark">
      <div className="mx-auto grid max-w-6xl gap-10 px-6 py-14 md:grid-cols-[1.4fr_0.8fr] md:px-10">
        <div>
          <h2 className="font-display text-4xl font-light italic md:text-5xl">Nail Appointment</h2>
          <p className="mt-4 max-w-md text-sm leading-relaxed text-cocoa/80">
            Ready for your next nail appointment or have any questions? You are more than welcome
            to contact us and we&apos;ll be happy to help. House calls available.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              to="/book"
              className="rounded-full bg-cocoa px-5 py-2.5 text-[12px] text-blush-50"
            >
              Book Appointment →
            </Link>
            <a
              href={STUDIO.tiktok}
              target="_blank"
              rel="noreferrer"
              className="rounded-full border border-cocoa/30 px-5 py-2.5 text-[12px]"
            >
              TikTok {STUDIO.tiktokHandle} →
            </a>
          </div>
        </div>

        <div className="flex flex-col justify-center gap-4 border-cocoa/20 md:border-l md:pl-10">
          <a href={STUDIO.tel} className="link-underline flex items-center gap-3 text-sm">
            <Phone className="h-4 w-4" />
            {STUDIO.phoneDisplay}
          </a>
          <a
            href={`mailto:${STUDIO.email}`}
            className="link-underline flex items-center gap-3 text-sm"
          >
            <Mail className="h-4 w-4" />
            Email Us →
          </a>
          <a
            href={STUDIO.tiktok}
            target="_blank"
            rel="noreferrer"
            className="link-underline flex items-center gap-3 text-sm"
          >
            <TikTokIcon className="h-4 w-4" />
            TikTok →
          </a>
          <p className="flex items-start gap-3 text-sm">
            <MapPin className="mt-0.5 h-4 w-4 shrink-0" />
            <span>
              {STUDIO.address}
              <br />
              {STUDIO.city}
            </span>
          </p>
        </div>
      </div>

      <div className="pointer-events-none select-none overflow-hidden leading-none">
        <p className="font-display -mb-8 translate-y-4 text-center text-[22vw] font-light text-[#b88e92] md:-mb-14 md:text-[18vw]">
          Manicure
        </p>
      </div>
    </footer>
  );
}

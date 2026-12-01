import { FormEvent, useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { Calendar, Check, Home as HomeIcon, Phone } from "lucide-react";
import MagneticButton from "../components/MagneticButton";
import { extraServices, services, STUDIO } from "../data/content";
import { imgs } from "../assets/imgs";

const allNames = [...services, ...extraServices].map((s) => s.name);

export default function Book() {
  const root = useRef<HTMLElement>(null);
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({
    name: "",
    phone: "",
    service: allNames[0],
    date: "",
    time: "",
    house: false,
    note: "",
  });

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".bk-hero", {
        y: 32,
        opacity: 0,
        duration: 0.9,
        stagger: 0.08,
        ease: "power3.out",
      });
    }, root);
    return () => ctx.revert();
  }, []);

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    const msg = [
      `Hi Mercy, I'd like to book an appointment.`,
      `Name: ${form.name}`,
      `Phone: ${form.phone}`,
      `Service: ${form.service}`,
      `Date: ${form.date || "flexible"}`,
      `Time: ${form.time || "flexible"}`,
      `House call: ${form.house ? "Yes" : "No"}`,
      form.note ? `Note: ${form.note}` : "",
    ]
      .filter(Boolean)
      .join("\n");
    window.open(`${STUDIO.whatsapp}?text=${encodeURIComponent(msg)}`, "_blank");
    setSent(true);
  };

  const field =
    "w-full rounded-xl border border-cocoa/15 bg-blush-50/70 px-4 py-3 text-sm text-cocoa outline-none transition focus:border-rosewood focus:ring-2 focus:ring-rosewood/20";

  return (
    <main ref={root} className="bg-blush-200 pt-28 pb-24">
      <div className="mx-auto grid max-w-6xl gap-12 px-6 lg:grid-cols-[1fr_1.1fr]">
        <div>
          <p className="bk-hero text-[11px] tracking-[0.32em] text-rosewood uppercase">
            Appointments
          </p>
          <h1 className="bk-hero font-script mt-2 text-6xl text-cocoa">Book with Mercy</h1>
          <p className="bk-hero mt-5 max-w-md text-sm leading-relaxed text-cocoa/75">
            Send a request and I&apos;ll confirm on WhatsApp. Prefer to call or DM? Use the details
            below — house calls welcome.
          </p>

          <ul className="bk-hero mt-10 space-y-4">
            <li className="flex items-center gap-3 rounded-2xl bg-blush-50/70 px-4 py-3 text-sm">
              <Phone className="h-4 w-4 text-rosewood" />
              <a href={STUDIO.tel}>{STUDIO.phoneDisplay}</a>
            </li>
            <li className="flex items-center gap-3 rounded-2xl bg-blush-50/70 px-4 py-3 text-sm">
              <Calendar className="h-4 w-4 text-rosewood" />
              {STUDIO.hours[0].days}: {STUDIO.hours[0].time}
            </li>
            <li className="flex items-center gap-3 rounded-2xl bg-blush-50/70 px-4 py-3 text-sm">
              <HomeIcon className="h-4 w-4 text-rosewood" />
              House calls across Kahawa West + nearby
            </li>
          </ul>

          <div className="bk-hero mt-8 overflow-hidden rounded-sm">
            <img
              src={imgs.studio}
              alt="Booking a set at the studio"
              className="h-56 w-full object-cover"
            />
          </div>
        </div>

        <div className="bk-hero rounded-3xl bg-blush-50/60 p-6 shadow-sm md:p-10">
          {sent ? (
            <div className="flex min-h-[360px] flex-col items-center justify-center text-center">
              <span className="flex h-14 w-14 items-center justify-center rounded-full bg-cocoa text-blush-50">
                <Check className="h-6 w-6" />
              </span>
              <h2 className="font-script mt-6 text-5xl text-cocoa">Request sent</h2>
              <p className="mt-3 max-w-sm text-sm text-cocoa/70">
                WhatsApp should be open with your details. If it didn&apos;t, call or DM me and
                I&apos;ll lock in your time.
              </p>
              <button
                type="button"
                className="mt-8 text-sm underline"
                onClick={() => setSent(false)}
              >
                Send another
              </button>
            </div>
          ) : (
            <form onSubmit={onSubmit} className="space-y-4">
              <div>
                <label className="mb-1.5 block text-[11px] tracking-widest text-rosewood uppercase">
                  Name
                </label>
                <input
                  required
                  className={field}
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Your name"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-[11px] tracking-widest text-rosewood uppercase">
                  Phone
                </label>
                <input
                  required
                  className={field}
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  placeholder="07xx xxx xxx"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-[11px] tracking-widest text-rosewood uppercase">
                  Service
                </label>
                <select
                  className={field}
                  value={form.service}
                  onChange={(e) => setForm({ ...form, service: e.target.value })}
                >
                  {allNames.map((n) => (
                    <option key={n}>{n}</option>
                  ))}
                </select>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-[11px] tracking-widest text-rosewood uppercase">
                    Preferred date
                  </label>
                  <input
                    type="date"
                    className={field}
                    value={form.date}
                    onChange={(e) => setForm({ ...form, date: e.target.value })}
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-[11px] tracking-widest text-rosewood uppercase">
                    Preferred time
                  </label>
                  <input
                    type="time"
                    className={field}
                    value={form.time}
                    onChange={(e) => setForm({ ...form, time: e.target.value })}
                  />
                </div>
              </div>
              <label className="flex items-center gap-3 rounded-xl bg-blush-100/80 px-4 py-3 text-sm text-cocoa">
                <input
                  type="checkbox"
                  checked={form.house}
                  onChange={(e) => setForm({ ...form, house: e.target.checked })}
                  className="accent-cocoa"
                />
                I&apos;d like a house call
              </label>
              <div>
                <label className="mb-1.5 block text-[11px] tracking-widest text-rosewood uppercase">
                  Notes
                </label>
                <textarea
                  rows={3}
                  className={field}
                  value={form.note}
                  onChange={(e) => setForm({ ...form, note: e.target.value })}
                  placeholder="Shape, colours, inspiration…"
                />
              </div>
              <MagneticButton type="submit" className="mt-2 w-full justify-center">
                Send via WhatsApp
              </MagneticButton>
            </form>
          )}
        </div>
      </div>
    </main>
  );
}

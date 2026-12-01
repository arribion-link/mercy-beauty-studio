import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import gsap from "gsap";
import { navLinks } from "../data/content";
import MagneticButton from "./MagneticButton";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const loc = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [loc.pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    gsap.fromTo(
      ".mnav-item",
      { y: 40, opacity: 0 },
      { y: 0, opacity: 1, stagger: 0.08, duration: 0.55, ease: "power3.out", delay: 0.1 }
    );
  }, [open]);

  return (
    <>
      <header className="fixed top-0 right-0 left-0 z-40 flex justify-center px-4 pt-4 md:pt-6">
        <nav
          className={`flex w-full max-w-5xl items-center justify-between rounded-full px-3 py-2 transition-all duration-500 md:px-5 ${
            scrolled
              ? "bg-blush-100/80 shadow-lg shadow-cocoa/10 backdrop-blur-xl"
              : "bg-blush-50/40 backdrop-blur-md"
          }`}
        >
          <Link to="/" className="flex items-baseline gap-1.5 pl-2">
            <span className="font-script text-2xl leading-none text-cocoa">Mercy</span>
            <span className="hidden font-sans text-[9px] tracking-[0.28em] text-rosewood uppercase sm:inline">
              Studio
            </span>
          </Link>

          <ul className="hidden items-center gap-1 md:flex">
            {navLinks.map((l) => (
              <li key={l.label}>
                <NavLink
                  to={l.to}
                  end={l.to === "/"}
                  className={({ isActive }) =>
                    `link-underline px-4 py-1.5 text-[12px] tracking-wide text-cocoa/80 ${
                      isActive ? "nav-link-active text-cocoa" : ""
                    }`
                  }
                >
                  {l.label}
                </NavLink>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2">
            <MagneticButton to="/book" className="hidden sm:inline-flex">
              Contact
            </MagneticButton>
            <button
              type="button"
              className="flex h-10 w-10 items-center justify-center rounded-full text-cocoa md:hidden"
              onClick={() => setOpen(true)}
              aria-label="Open menu"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </nav>
      </header>

      {open && (
        <div className="fixed inset-0 z-50 flex flex-col bg-blush-200 md:hidden">
          <div className="flex items-center justify-between px-6 pt-6">
            <span className="font-script text-3xl text-cocoa">Mercy</span>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="flex h-10 w-10 items-center justify-center rounded-full bg-cocoa text-blush-50"
              aria-label="Close menu"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
          <ul className="flex flex-1 flex-col justify-center gap-2 px-8">
            {navLinks.map((l) => (
              <li key={l.label} className="mnav-item">
                <NavLink
                  to={l.to}
                  end={l.to === "/"}
                  className="font-display block text-5xl font-light text-cocoa"
                >
                  {l.label}
                </NavLink>
              </li>
            ))}
            <li className="mnav-item mt-6">
              <MagneticButton to="/book">Book Appointment</MagneticButton>
            </li>
          </ul>
        </div>
      )}
    </>
  );
}

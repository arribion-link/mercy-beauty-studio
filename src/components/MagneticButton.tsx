import { useRef, type ReactNode, type MouseEvent } from "react";
import { Link } from "react-router-dom";
import gsap from "gsap";
import { ArrowRight } from "lucide-react";
import { cn } from "../utils/cn";

type Props = {
  to?: string;
  href?: string;
  children: ReactNode;
  variant?: "dark" | "light" | "ghost";
  className?: string;
  onClick?: () => void;
  type?: "button" | "submit";
};

export default function MagneticButton({
  to,
  href,
  children,
  variant = "dark",
  className,
  onClick,
  type = "button",
}: Props) {
  const ref = useRef<HTMLAnchorElement | HTMLButtonElement>(null);

  const onMove = (e: MouseEvent) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    gsap.to(el, {
      x: (e.clientX - r.left - r.width / 2) * 0.28,
      y: (e.clientY - r.top - r.height / 2) * 0.28,
      duration: 0.35,
      ease: "power3.out",
    });
  };
  const onLeave = () => {
    gsap.to(ref.current, {
      x: 0,
      y: 0,
      duration: 0.7,
      ease: "elastic.out(1, 0.45)",
    });
  };

  const styles = {
    dark: "bg-cocoa text-blush-50 hover:bg-cocoa-dark",
    light: "bg-blush-50/80 text-cocoa border border-cocoa/20 hover:bg-white",
    ghost: "bg-transparent text-cocoa border border-cocoa/30 hover:bg-cocoa hover:text-blush-50",
  }[variant];

  const cls = cn(
    "btn-shine group inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-[12px] font-medium tracking-wide transition-colors",
    styles,
    className
  );

  const inner = (
    <>
      <span>{children}</span>
      <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5" />
    </>
  );

  if (to) {
    return (
      <Link
        to={to}
        ref={ref as React.RefObject<HTMLAnchorElement>}
        className={cls}
        onMouseMove={onMove}
        onMouseLeave={onLeave}
        onClick={onClick}
      >
        {inner}
      </Link>
    );
  }
  if (href) {
    return (
      <a
        href={href}
        ref={ref as React.RefObject<HTMLAnchorElement>}
        className={cls}
        onMouseMove={onMove}
        onMouseLeave={onLeave}
        target={href.startsWith("http") ? "_blank" : undefined}
        rel={href.startsWith("http") ? "noreferrer" : undefined}
      >
        {inner}
      </a>
    );
  }
  return (
    <button
      type={type}
      ref={ref as React.RefObject<HTMLButtonElement>}
      className={cls}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      onClick={onClick}
    >
      {inner}
    </button>
  );
}

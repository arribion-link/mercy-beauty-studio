type DripProps = {
  color: string;
  delay?: string;
  className?: string;
};

function Drip({ color, delay = "0s", className = "" }: DripProps) {
  return (
    <div className={`relative mx-auto ${className}`}>
      <div
        className="animate-drip mx-auto w-[3px] origin-top rounded-full"
        style={{
          background: `linear-gradient(${color}, ${color}00)`,
          height: 90,
          animationDelay: delay,
        }}
      />
      <span
        className="animate-drop absolute left-1/2 top-[70px] h-2.5 w-2.5 -translate-x-1/2 rounded-full"
        style={{ background: color, animationDelay: delay }}
      />
    </div>
  );
}

export function HangingBottles() {
  const bottles = [
    { liquid: "#f7f1ea", accent: "#e8ddd0", delay: "0s" },
    { liquid: "#f3c6ce", accent: "#e8a8b4", delay: "0.9s" },
    { liquid: "#d9898a", accent: "#c46b6e", delay: "0.4s" },
  ];

  return (
    <div className="pointer-events-none absolute left-1/2 top-0 z-20 flex -translate-x-1/2 gap-16 sm:gap-24 md:gap-32">
      {bottles.map((b, i) => (
        <div key={i} className="animate-sway flex flex-col items-center" style={{ animationDelay: `${i * 0.4}s` }}>
          <div className="flex h-16 w-10 flex-col items-center sm:h-20 sm:w-12">
            <div className="h-3 w-7 rounded-sm bg-white/90 shadow-sm sm:h-3.5 sm:w-8" />
            <div className="h-2 w-4 bg-white/80" />
            <div
              className="relative h-10 w-8 overflow-hidden rounded-b-md border border-white/50 sm:h-12 sm:w-9"
              style={{
                background: `linear-gradient(180deg, ${b.liquid} 0%, ${b.accent} 100%)`,
                boxShadow: "inset 0 0 8px rgba(255,255,255,0.5)",
              }}
            >
              <div className="absolute left-1 top-1 h-6 w-1.5 rounded-full bg-white/40" />
            </div>
          </div>
          <div className="mt-0.5 h-5 w-[2px] bg-white/70" />
          <div className="h-2 w-2.5 rounded-sm" style={{ background: b.accent }} />
          <Drip color={b.accent} delay={b.delay} />
        </div>
      ))}
    </div>
  );
}

export function StandingBottles() {
  const bottles = [
    { liquid: "#f7f1ea", cap: "#f4f0ea" },
    { liquid: "#f4c9d1", cap: "#f4c9d1" },
    { liquid: "#c97b7e", cap: "#c97b7e" },
  ];

  return (
    <div className="pointer-events-none absolute bottom-6 left-1/2 z-20 flex -translate-x-1/2 items-end gap-10 sm:bottom-10 sm:gap-16 md:gap-24">
      {bottles.map((b, i) => (
        <div
          key={i}
          className="flex flex-col items-center"
          style={{
            animation: "rise-in 1.2s cubic-bezier(0.22,1,0.36,1) both",
            animationDelay: `${0.5 + i * 0.12}s`,
          }}
        >
          <div className="mb-1 h-7 w-[2px] rounded-full bg-white/80 sm:h-9" />
          <div className="h-2 w-2.5 rounded-[1px]" style={{ background: b.cap }} />
          <div
            className="h-14 w-8 rounded-sm border border-white/40 sm:h-16 sm:w-9"
            style={{
              background: `linear-gradient(180deg, #fff 0%, ${b.liquid} 38%, ${b.liquid} 100%)`,
              boxShadow: "0 10px 24px rgba(90,50,55,0.18), inset 2px 0 6px rgba(255,255,255,0.45)",
            }}
          />
          <div className="h-3 w-8 rounded-b-sm bg-white/90 sm:w-9" />
        </div>
      ))}
    </div>
  );
}

export function Petals() {
  const petals = Array.from({ length: 10 });
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {petals.map((_, i) => (
        <span
          key={i}
          className="animate-petal absolute top-[-8%] block h-3 w-5 rounded-[70%_20%_70%_20%] bg-rose-200/70"
          style={{
            left: `${8 + i * 9}%`,
            animationDuration: `${10 + (i % 5) * 2.4}s`,
            animationDelay: `${i * 1.1}s`,
            transform: `rotate(${i * 24}deg)`,
            filter: "blur(0.2px)",
          }}
        />
      ))}
    </div>
  );
}

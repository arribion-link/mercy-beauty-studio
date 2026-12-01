type Props = {
  className?: string;
  flip?: boolean;
};

export function LeafDecor({ className = "", flip }: Props) {
  return (
    <svg
      viewBox="0 0 180 260"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`${className} ${flip ? "-scale-x-100" : ""}`}
      aria-hidden
    >
      <path
        d="M90 250 C88 180 40 140 28 88 C20 52 48 18 90 8"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      <path
        d="M90 210 C120 190 148 150 152 110 C156 72 130 48 90 70"
        stroke="currentColor"
        strokeWidth="1.1"
        strokeLinecap="round"
      />
      <path
        d="M90 170 C58 150 36 118 40 86 C44 54 70 48 90 78"
        stroke="currentColor"
        strokeWidth="1.1"
        strokeLinecap="round"
      />
      <path
        d="M90 130 C118 112 138 88 132 62 C126 38 104 42 90 64"
        stroke="currentColor"
        strokeWidth="1"
        strokeLinecap="round"
      />
      <ellipse cx="52" cy="92" rx="22" ry="10" transform="rotate(-28 52 92)" stroke="currentColor" strokeWidth="1" />
      <ellipse cx="128" cy="118" rx="24" ry="11" transform="rotate(22 128 118)" stroke="currentColor" strokeWidth="1" />
      <ellipse cx="58" cy="148" rx="18" ry="8" transform="rotate(-34 58 148)" stroke="currentColor" strokeWidth="1" />
      <ellipse cx="122" cy="78" rx="16" ry="7" transform="rotate(18 122 78)" stroke="currentColor" strokeWidth="1" />
    </svg>
  );
}

export function MiniSprig({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 80 40" fill="none" className={className} aria-hidden>
      <path d="M4 22 C28 22 40 10 76 12" stroke="currentColor" strokeWidth="1" strokeLinecap="round" />
      <path d="M22 22 C24 14 30 8 38 6" stroke="currentColor" strokeWidth="1" strokeLinecap="round" />
      <path d="M40 18 C44 12 52 8 60 8" stroke="currentColor" strokeWidth="1" strokeLinecap="round" />
      <ellipse cx="38" cy="8" rx="7" ry="3.5" transform="rotate(-20 38 8)" stroke="currentColor" strokeWidth="0.9" />
      <ellipse cx="58" cy="10" rx="7" ry="3.2" transform="rotate(10 58 10)" stroke="currentColor" strokeWidth="0.9" />
      <ellipse cx="26" cy="16" rx="6" ry="2.8" transform="rotate(-30 26 16)" stroke="currentColor" strokeWidth="0.9" />
    </svg>
  );
}

import { STUDIO } from "../data/content";

export default function WhatsAppFloat() {
  return (
    <a
      href={`${STUDIO.whatsapp}?text=${encodeURIComponent("Hi Mercy, I'd like to book an appointment.")}`}
      target="_blank"
      rel="noreferrer"
      data-cursor="hover"
      className="fixed right-5 bottom-5 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg shadow-cocoa/20 transition-transform duration-300 hover:scale-110 md:right-8 md:bottom-8"
      aria-label="Chat on WhatsApp"
    >
      <svg viewBox="0 0 24 24" className="h-7 w-7 fill-current" aria-hidden>
        <path d="M20.5 3.5A11 11 0 0 0 2.1 16.7L1 23l6.5-1.1A11 11 0 0 0 12 23a11 11 0 0 0 8.5-19.5zM12 21a9 9 0 0 1-4.6-1.3l-.3-.2-3.9.7.7-3.8-.2-.3A9 9 0 1 1 12 21zm5-6.7c-.3-.1-1.6-.8-1.9-.9s-.4-.1-.6.1-.7.9-.8 1-.3.2-.6.1a7.4 7.4 0 0 1-2.2-1.4 8.2 8.2 0 0 1-1.5-1.9c-.2-.3 0-.4.1-.6l.5-.6.3-.4v-.4l-.9-2.2c-.2-.6-.5-.5-.6-.5h-.6c-.2 0-.5.1-.8.4s-1 1-1 2.4 1 2.8 1.2 3 .9 1.9 3.3 3.2a14 14 0 0 0 1.4.5 3.4 3.4 0 0 0 1.5.1c.5-.1 1.6-.6 1.8-1.3s.2-1.1.2-1.2-.2-.2-.5-.3z" />
      </svg>
    </a>
  );
}

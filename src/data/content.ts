import { imgs } from "../assets/imgs";

export const STUDIO = {
  name: "Mercy Beauty Studio",
  short: "Mercy",
  tagline:
    "Professional manicure and nail extensions in a relaxing studio where every appointment is tailored to your unique style.",
  phone: "0143107024",
  phoneDisplay: "0143 107 024",
  tel: "tel:0143107024",
  whatsapp: "https://wa.me/254143107024",
  tiktok: "https://www.tiktok.com/@mercy_beautystudio",
  tiktokHandle: "@mercy_beautystudio",
  email: "hello@mercybeautystudio.com",
  address: "Kahawa West, Opp. Quick Mart",
  city: "Nairobi, Kenya",
  hours: [
    { days: "Monday – Saturday", time: "09:00 – 19:00" },
    { days: "Sunday", time: "10:00 – 16:00" },
  ],
};

export type Service = {
  id: string;
  name: string;
  price: string;
  desc: string;
  image: string;
  duration: string;
};

export const services: Service[] = [
  {
    id: "classic",
    name: "Classic Manicure",
    price: "KES 1,200",
    desc: "Clean, elegant nails with a timeless finish — shape, cuticle care and polish.",
    image: imgs.french,
    duration: "45 min",
  },
  {
    id: "gel",
    name: "Gel Nails",
    price: "KES 1,800",
    desc: "Long-lasting gel polish in a wide range of colours and high-shine finishes.",
    image: imgs.gel,
    duration: "60 min",
  },
  {
    id: "extensions",
    name: "Nail Extensions",
    price: "KES 2,500",
    desc: "Durable, natural-looking extensions customised to your preferred shape and length.",
    image: imgs.extensions,
    duration: "90 min",
  },
  {
    id: "art",
    name: "Nail Art",
    price: "KES 300 – 1,500",
    desc: "From minimal designs to detailed artwork — every set is created with precision.",
    image: imgs.art,
    duration: "30–90 min",
  },
];

export const extraServices: Service[] = [
  {
    id: "pedi",
    name: "Classic Pedicure",
    price: "KES 1,500",
    desc: "A full foot ritual — soak, exfoliate, cuticle care and a flawless polish.",
    image: imgs.chrome,
    duration: "60 min",
  },
  {
    id: "gel-pedi",
    name: "Gel Pedicure",
    price: "KES 2,200",
    desc: "Salon-lasting gel colour for toes that stay glossy for weeks.",
    image: imgs.red,
    duration: "75 min",
  },
  {
    id: "combo",
    name: "Mani + Pedi Combo",
    price: "KES 2,400",
    desc: "Hands and feet, finished together — our most-loved full refresh.",
    image: imgs.handsCoffee,
    duration: "100 min",
  },
  {
    id: "house",
    name: "House Call",
    price: "+ KES 500",
    desc: "The studio comes to you. Available across Kahawa West and nearby estates.",
    image: imgs.studio,
    duration: "By appointment",
  },
];

export const customArt = [
  { item: "Design on 1 nail", price: "KES 300" },
  { item: "Design on 2 nails", price: "KES 500" },
  { item: "Design on all nails", price: "KES 1,500" },
];

export type GalleryItem = {
  src: string;
  alt: string;
  tag: string;
  tall?: boolean;
};

export const gallery: GalleryItem[] = [
  { src: imgs.french, alt: "Classic French tips", tag: "French", tall: true },
  { src: imgs.gel, alt: "Blush gel nails", tag: "Gel" },
  { src: imgs.art, alt: "Burgundy stiletto art", tag: "Art", tall: true },
  { src: imgs.chrome, alt: "Chrome champagne nails", tag: "Chrome" },
  { src: imgs.red, alt: "Classic red manicure", tag: "Classic" },
  { src: imgs.handsCoffee, alt: "Everyday French set", tag: "Everyday" },
  { src: imgs.extensions, alt: "Extensions in the studio", tag: "Extensions" },
  { src: imgs.studio, alt: "At the studio", tag: "Studio" },
];

export const navLinks = [
  { to: "/", label: "About" },
  { to: "/services", label: "Services" },
  { to: "/gallery", label: "Gallery" },
  { to: "/studio", label: "Studio" },
];

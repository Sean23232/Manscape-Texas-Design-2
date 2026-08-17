export interface Testimonial {
  quote: string;
  name: string;
  detail: string;
}

// Structured for easy editing — add, remove, or reorder freely.
export const TESTIMONIALS: Testimonial[] = [
  {
    quote:
      "I've been a client for over five years and wouldn't trust anyone else. The technique is precise, the results are consistent, and I always leave feeling like a new man.",
    name: "Michael R.",
    detail: "Client of 5 years",
  },
  {
    quote:
      "Spotless, professional, and completely discreet. From the moment you walk in, everything is calm and dialed in. Easily the cleanest studio I've ever been to.",
    name: "David L.",
    detail: "Regular client",
  },
  {
    quote:
      "As a competitive bodybuilder, precision matters. ManScape Texas delivers stage-ready results with total professionalism. Nothing missed, every time.",
    name: "Anthony G.",
    detail: "Competitive bodybuilder",
  },
  {
    quote:
      "Professional, discreet, and genuinely relaxing. It's more than an appointment — it's the reset I look forward to. Highly recommend to any guy on the fence.",
    name: "Chris T.",
    detail: "Verified client",
  },
];

export interface Service {
  name: string;
  description: string;
  duration?: string;
  price: string; // placeholders for the studio to fill in
}

export interface ServiceCategory {
  id: string;
  title: string;
  intro: string;
  services: Service[];
}

// Repeatable structure — edit categories & services here.
export const SERVICE_MENU: ServiceCategory[] = [
  {
    id: "face",
    title: "Face & Neck",
    intro: "Clean, defined, and precise work for the areas seen most.",
    services: [
      {
        name: "Eyebrow Shaping",
        description: "Refined clean-up and shaping for a sharp, natural brow line.",
        duration: "15 min",
        price: "[$XX]",
      },
      {
        name: "Ears & Nose",
        description: "Quick, comfortable removal of unwanted hair.",
        duration: "15 min",
        price: "[$XX]",
      },
      {
        name: "Full Face & Neck",
        description: "Complete facial and neckline hair removal for a smooth finish.",
        duration: "30 min",
        price: "[$XX]",
      },
    ],
  },
  {
    id: "body",
    title: "Body",
    intro: "Targeted treatment for chest, back, shoulders, arms, and legs.",
    services: [
      {
        name: "Chest",
        description: "Smooth, even removal across the chest.",
        duration: "30–45 min",
        price: "[$XX]",
      },
      {
        name: "Back & Shoulders",
        description: "Full back and shoulder coverage with precise technique.",
        duration: "45 min",
        price: "[$XX]",
      },
      {
        name: "Arms & Underarms",
        description: "Clean, consistent results for arms and underarms.",
        duration: "30 min",
        price: "[$XX]",
      },
      {
        name: "Legs",
        description: "Full or partial leg treatment tailored to you.",
        duration: "45–60 min",
        price: "[$XX]",
      },
    ],
  },
  {
    id: "full-body",
    title: "Full Body Packages",
    intro: "Comprehensive head-to-toe grooming, tailored to each client.",
    services: [
      {
        name: "Manscape Signature",
        description: "Our most requested full-body package. Chest, back, shoulders, and more.",
        duration: "90 min",
        price: "[$XX]",
      },
      {
        name: "Full Body Complete",
        description: "Total-body hair removal from face to legs, done with refined technique.",
        duration: "2 hrs",
        price: "[$XX]",
      },
    ],
  },
];

// Related upsells shown on the services page.
export const ADD_ONS: Service[] = [
  {
    name: "Signature Men's Facial",
    description: "Deep-cleansing, hydrating facial tailored to men's skin.",
    duration: "45 min",
    price: "[$XX]",
  },
  {
    name: "Targeted Body Treatment",
    description: "Exfoliation and skin-conditioning for a smoother, healthier finish.",
    duration: "30 min",
    price: "[$XX]",
  },
  {
    name: "Beard Care & Detailing",
    description: "Line-up, conditioning, and shaping for a sharp beard.",
    duration: "30 min",
    price: "[$XX]",
  },
];

export interface FaqItem {
  q: string;
  a: string;
}

export const FAQ: FaqItem[] = [
  {
    q: "Do I need an appointment?",
    a: "Yes — all services are by appointment only to ensure you get our full attention and a private, unhurried experience. We do accept walk-ins from 11:00 AM to 2:00 PM, however scheduled appointments always take priority.",
  },
  {
    q: "Can I book a same-day appointment?",
    a: "Same-day requests are welcome via text. Send us a message and we'll do our best to fit you in around the day's schedule.",
  },
  {
    q: "What should I expect at my first visit?",
    a: "The treatment begins the moment you arrive — soft lighting, quiet calm, and a professional consultation. Your licensed specialist will walk you through the service, answer questions, and tailor the treatment to your body and comfort.",
  },
  {
    q: "Is my visit discreet and private?",
    a: "Absolutely. Discretion is a cornerstone of everything we do. Your comfort, privacy, and confidentiality are always respected in a clean, professional environment.",
  },
  {
    q: "How long do services take?",
    a: "Service times are approximate and tailored to each client. We'll give you a clear estimate when you book so you can plan your visit.",
  },
];

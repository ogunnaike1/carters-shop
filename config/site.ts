// Central site configuration. Values marked SAMPLE are placeholders to replace before launch.
export const site = {
  name: "Carter's Shop",
  wordmark: "CARTER'S SHOP",
  tagline: "Premium home accessories",
  description: "Thoughtfully selected home accessories that bring warmth, character and quiet beauty to everyday spaces.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  currency: process.env.NEXT_PUBLIC_CURRENCY ?? "USD",
  announcement: "Thoughtful pieces for a more beautiful home.",
  shipping: {
    flatRate: 1200, // minor units
    freeOver: 15000, // minor units
  },
  // SAMPLE contact details: replace before launch.
  contact: {
    email: "hello@cartersshop.example",
    phone: "+1 (555) 010-0199",
    hours: "Mon–Fri, 9am–5pm",
    address: "12 Studio Lane, Example City",
  },
  // SAMPLE social links: replace with the brand's real profiles.
  social: [
    { label: "Instagram", href: "https://www.instagram.com/" },
    { label: "Pinterest", href: "https://www.pinterest.com/" },
    { label: "Facebook", href: "https://www.facebook.com/" },
  ],
} as const;

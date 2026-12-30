// ---------------------------------------------------------------
// DEMO SITE. Edit this file to change any text, pricing or details.
// ---------------------------------------------------------------

export const site = {
  name: "Salon Mara",
  short: "Mara",
  tagline: "Find your shade.",
  subhead:
    "A small hair studio in Newtown for cuts and colour. Tap a lock of hair to see the shade.",

  stylist: "Mara Osei",
  suburb: "Newtown",
  city: "Sydney",

  phoneDisplay: "(02) 5550 0148",
  phoneE164: "+61255500148",
  email: "hello@salonmara.example",

  address: {
    street: "King Street",
    suburb: "Newtown NSW 2042",
  },
  mapsLink: "https://www.google.com/maps/search/?api=1&query=King+Street+Newtown+NSW+2042",

  instagram: "https://www.instagram.com/",

  hours: [
    { day: "Tuesday", open: "9:00am", close: "6:00pm" },
    { day: "Wednesday", open: "9:00am", close: "6:00pm" },
    { day: "Thursday", open: "9:00am", close: "8:00pm" },
    { day: "Friday", open: "9:00am", close: "6:00pm" },
    { day: "Saturday", open: "8:30am", close: "5:00pm" },
  ],
  closedNote: "Closed Sunday and Monday",
  // Paste a Web3Forms key to receive real booking requests by email.
  formAccessKey: "3778005f-9eff-4e8b-958f-69984f040ba2",
} as const;

export const nav = [
  { href: "/", label: "Home" },
  { href: "/services/", label: "Services" },
  { href: "/about/", label: "About" },
  { href: "/visit/", label: "Visit" },
] as const;

// The locks of hair on the home page. `service` must match a name in `pricing`.
// wave = how curly the lock is, length = how far it hangs.
export const shades = [
  {id: "cherry", name: "Cherry", line: "Deep red with a cool edge.", service: "Full head colour", hair: ["#4A0719","#7C0F2E","#AE1D45","#DB5577"], wave: 9, turns: 3.2, length: 710},
  {id: "copper", name: "Copper", line: "Warm, bright and a bit brave.", service: "Full head colour", hair: ["#7A2606","#B4410F","#DD6A22","#F59A54"], wave: 14, turns: 5, length: 610},
  {id: "honey", name: "Honey", line: "Golden pieces, brightest near the face.", service: "Balayage", hair: ["#8A5410","#C08324","#E5AE48","#F8D886"], wave: 11, turns: 3.6, length: 760},
  {id: "ice", name: "Ice", line: "Pale blonde with the yellow taken out.", service: "Full head foils", hair: ["#8D8C99","#BDBBC4","#E2DFE3","#FBF9F8"], wave: 3, turns: 1.6, length: 660},
  {id: "plum", name: "Plum", line: "Dark until the light hits it.", service: "Toner or gloss", hair: ["#260A3E","#4B1874","#7433A6","#A66AD3"], wave: 10, turns: 2.8, length: 730},
  {id: "espresso", name: "Espresso", line: "Rich brown, roots covered.", service: "Root touch-up", hair: ["#1E0D07","#3D1D10","#643420","#96583A"], wave: 6, turns: 2.2, length: 590},
];

export const highlights = [
  {
    title: "One stylist per visit",
    body: "The person you talk to first is the person who cuts, colours and finishes. Nobody hands you over halfway through.",
  },
  {
    title: "Unhurried appointments",
    body: "Appointments are spaced so nothing gets rushed. A colour takes as long as a colour takes.",
  },
  {
    title: "A consultation first, always",
    body: "Every visit starts with a proper conversation about what you want, what will suit you, and what it will cost.",
  },
];

/** "from $95" becomes 95. */
export const dollars = (price: string) => Number(price.replace(/\D/g, ""));
export const priceOf = (name: string) => pricing.flatMap((g) => g.items).find((i) => i.name === name)?.price ?? "";

export type PriceItem = { name: string; note?: string; price: string };
export type PriceGroup = { title: string; blurb?: string; items: PriceItem[] };

export const pricing: PriceGroup[] = [
  {
    title: "Cutting",
    blurb: "All cuts include a wash, head massage and finish.",
    items: [
      { name: "Women's cut and finish", price: "from $95" },
      { name: "Men's cut", price: "from $55" },
      { name: "Fringe trim", note: "Between full appointments", price: "$15" },
      { name: "Restyle consultation", note: "45 minutes, redeemable against your first service", price: "$40" },
    ],
  },
  {
    title: "Colour",
    blurb: "A patch test is required at least 48 hours before any colour service.",
    items: [
      { name: "Root touch-up", price: "from $130" },
      { name: "Full head colour", price: "from $180" },
      { name: "Half head foils", price: "from $195" },
      { name: "Full head foils", price: "from $260" },
      { name: "Balayage", note: "Includes toner and finish", price: "from $290" },
      { name: "Toner or gloss", price: "from $75" },
    ],
  },
  {
    title: "Treatments",
    items: [
      { name: "Deep conditioning treatment", price: "$45" },
      { name: "Bond repair treatment", price: "$65" },
      { name: "Keratin smoothing", note: "Allow three hours", price: "from $350" },
      { name: "Scalp treatment", price: "$55" },
    ],
  },
  {
    title: "Styling",
    items: [
      { name: "Blow dry", price: "from $65" },
      { name: "Blow dry with curls or waves", price: "from $85" },
      { name: "Occasion styling", price: "from $130" },
      { name: "Bridal styling", note: "Includes a trial", price: "from $320" },
    ],
  },
];

// ---------------------------------------------------------------
// PHOTOS
// Every image on the site is listed here. To add a real photo:
//   1. Put the file in /public/photos/  (e.g. hero.jpg)
//   2. Set src below, e.g. src: "/photos/hero.jpg"
// ---------------------------------------------------------------

export const photos = {
  interior: { src: "/photos/interior.webp", alt: "Salon chairs and mirrors inside Salon Mara" },
  stylist: { src: "/photos/stylist.webp", alt: "Stylist blow drying a short cut" },
  portrait: { src: "/photos/portrait.webp", alt: "Mara Osei holding a comb" },
  shopfront: { src: "/photos/shopfront.webp", alt: "The Salon Mara shopfront, with stylists at work behind the windows and flowers by the door" },
};

// `service` links a photo to its price. `area` places it in the home page layout.
export const gallery = [
  { src: "/photos/hero.jpg", label: "Balayage", service: "Balayage", alt: "Long blonde balayage from behind", area: "col-span-2 aspect-[4/5] lg:col-span-5 lg:row-span-2 lg:aspect-auto" },
  { src: "/photos/gallery-3.jpg", label: "Cut and finish", service: "Women's cut and finish", alt: "Blonde bob being styled", area: "aspect-[3/4] lg:col-span-4 lg:aspect-auto" },
  { src: "/photos/gallery-1.jpg", label: "Waves", service: "Blow dry with curls or waves", alt: "Loose waves on brown hair", area: "aspect-[3/4] lg:col-span-3 lg:aspect-auto" },
  { src: "/photos/gallery-6.webp", label: "Foils", service: "Full head foils", alt: "Foils being painted onto long hair", area: "aspect-[3/4] lg:col-span-3 lg:aspect-auto" },
  { src: "/photos/gallery-4.webp", label: "Men's cut", service: "Men's cut", alt: "Men's haircut with a comb and scissors", area: "aspect-[3/4] lg:col-span-4 lg:aspect-auto" },
];

export const about = {
  heading: "Fifteen years behind the chair.",
  paragraphs: [
    "Mara Osei trained in London and spent a decade working in busy city salons before opening Salon Mara in 2021. The move was deliberate: fewer appointments, and more time in each one.",
    "The studio on King Street is small on purpose. Mara works alongside a handful of stylists she trained, and each of them looks after their own clients from start to finish.",
    "Mara specialises in colour, particularly balayage and lived-in blondes, and in cuts that still look good three months later when life gets busy and the salon visit gets pushed back.",
  ],
  credentials: [
    "Wella Master Colour Expert",
    "Fifteen years cutting and colouring",
    "Trained in London, working in Sydney since 2016",
  ],
};

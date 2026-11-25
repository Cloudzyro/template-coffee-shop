// Everything the site says lives in this file: change the text, menu, hours,
// coffees and events here and every page follows.

export const site = {
  name: "Lantern Street Coffee",
  short: "Lantern Street",
  tagline: "Two cafes and a small roastery in Halverton",
  description:
    "Lantern Street Coffee roasts in small batches on Millrace Yard and pours it at two neighborhood cafes in Halverton. Menu, hours, coffees and events.",
  email: "hello@lanternstreetcoffee.example",
  wholesaleEmail: "wholesale@lanternstreetcoffee.example",
  phone: "(555) 014-2290",
  // Used to work out "open now". Use your cafes' IANA time zone.
  timeZone: "America/Chicago",
  // Order-ahead page. PUBLIC_ORDER_URL wins if it's set. Leave both empty to hide the buttons.
  orderUrl: "",
  instagram: "https://instagram.com/",
  nav: [
    { label: "Menu", href: "/menu" },
    { label: "Locations", href: "/locations" },
    { label: "Roastery", href: "/roastery" },
    { label: "Events", href: "/events" },
  ],
  hero: {
    title: "Coffee roasted down the street, poured by people who know your order",
    intro:
      "Two cafes in Halverton and a roaster the size of a washing machine. We roast on Tuesdays and Fridays, so the beans in your cup are rarely more than a week old.",
  },
  story: {
    title: "A corner shop that started roasting",
    body: [
      "Lantern Street opened in 2014 in what used to be a hardware store, with a borrowed espresso machine and the shelves still on the walls. The shelves are full of books now, and you're welcome to read them.",
      "In 2019 we bought a 12 kilo roaster and moved it into an old millworks on Millrace Yard. We roast four or five coffees at a time, buy from the same farms year after year, and print the roast date on every bag by hand.",
    ],
  },
  wholesale: {
    title: "Coffee for your cafe, office or restaurant",
    body: "We roast for a handful of cafes, bakeries and offices in Halverton and deliver on Fridays by van. We'll set up a grinder, train your team for an afternoon and come back when something tastes off.",
  },
};

export type Hours = { day: string; open?: string; close?: string };

export const locations = [
  {
    slug: "lantern-street",
    name: "Lantern Street",
    note: "The original. Books, a long window bar and the quiet room in the back.",
    street: "212 Lantern Street",
    city: "Halverton",
    region: "MN",
    postal: "55409",
    phone: "(555) 014-2290",
    seats: "34 seats, outlets along the window bar",
    // Sunday first. Leave open/close out for a closed day. 24-hour times.
    hours: [
      { day: "Sunday", open: "08:00", close: "15:00" },
      { day: "Monday", open: "06:30", close: "17:00" },
      { day: "Tuesday", open: "06:30", close: "17:00" },
      { day: "Wednesday", open: "06:30", close: "17:00" },
      { day: "Thursday", open: "06:30", close: "19:00" },
      { day: "Friday", open: "06:30", close: "19:00" },
      { day: "Saturday", open: "07:30", close: "17:00" },
    ] as Hours[],
  },
  {
    slug: "millrace",
    name: "Millrace Yard",
    note: "Our roastery cafe. Watch the roaster through the glass and buy beans the day they're roasted.",
    street: "48 Millrace Yard, Unit 3",
    city: "Halverton",
    region: "MN",
    postal: "55414",
    phone: "(555) 014-2291",
    seats: "18 seats and a bench outside by the canal",
    hours: [
      { day: "Sunday" },
      { day: "Monday" },
      { day: "Tuesday", open: "07:00", close: "15:00" },
      { day: "Wednesday", open: "07:00", close: "15:00" },
      { day: "Thursday", open: "07:00", close: "15:00" },
      { day: "Friday", open: "07:00", close: "15:00" },
      { day: "Saturday", open: "08:00", close: "14:00" },
    ] as Hours[],
  },
];

// Dietary marks shown beside menu items and explained under the menu.
export const dietary = {
  v: "Vegetarian",
  vg: "Vegan",
  gf: "Made without gluten",
  n: "Contains nuts",
} as const;

export type MenuItem = {
  name: string;
  note?: string;
  // One price, or a price per size.
  price?: string;
  sizes?: { label: string; price: string }[];
  tags?: (keyof typeof dietary)[];
  highlight?: boolean;
};

export const menu: { title: string; note?: string; items: MenuItem[] }[] = [
  {
    title: "Espresso",
    note: "A double shot of the house blend, Lamplighter, unless you ask for the single origin on the grinder that week. Oat, almond and whole milk at no extra cost.",
    items: [
      { name: "Espresso", price: "$3.25" },
      { name: "Macchiato", price: "$3.75" },
      { name: "Cortado", price: "$4.25", highlight: true, note: "Equal parts espresso and steamed milk" },
      { name: "Flat white", price: "$4.75" },
      { name: "Cappuccino", sizes: [{ label: "8 oz", price: "$4.50" }, { label: "12 oz", price: "$5.25" }] },
      { name: "Latte", sizes: [{ label: "12 oz", price: "$5.00" }, { label: "16 oz", price: "$5.75" }] },
      { name: "Maple cardamom latte", note: "Our maple syrup, ground cardamom, no whipped anything", sizes: [{ label: "12 oz", price: "$5.75" }, { label: "16 oz", price: "$6.50" }], highlight: true },
      { name: "Mocha", note: "Made with 70% chocolate from Fenwick Chocolate Works", sizes: [{ label: "12 oz", price: "$5.50" }, { label: "16 oz", price: "$6.25" }] },
    ],
  },
  {
    title: "Filter",
    note: "Batch brew changes daily. Pour over is made to order from any coffee on the roastery shelf.",
    items: [
      { name: "Batch brew", sizes: [{ label: "12 oz", price: "$3.00" }, { label: "16 oz", price: "$3.50" }] },
      { name: "Pour over", note: "About five minutes, worth it", price: "$5.50", highlight: true },
      { name: "Cold brew", note: "Steeped 18 hours, served over one big cube", sizes: [{ label: "12 oz", price: "$4.75" }, { label: "16 oz", price: "$5.50" }] },
      { name: "Refill", note: "Batch brew, same visit", price: "$1.00" },
    ],
  },
  {
    title: "Tea and not coffee",
    items: [
      { name: "Loose-leaf pot", note: "Assam, sencha, chamomile or rooibos", price: "$4.00" },
      { name: "Chai latte", note: "Brewed from whole spices, not a syrup", sizes: [{ label: "12 oz", price: "$5.25" }, { label: "16 oz", price: "$6.00" }] },
      { name: "Hot chocolate", sizes: [{ label: "8 oz", price: "$4.00" }, { label: "12 oz", price: "$4.75" }] },
      { name: "Steamer", note: "Steamed milk with vanilla or maple", price: "$3.50" },
    ],
  },
  {
    title: "From the pastry case",
    note: "Baked each morning by Juniper Bakehouse two blocks over. When it's gone, it's gone.",
    items: [
      { name: "Butter croissant", price: "$4.25", tags: ["v"] },
      { name: "Cardamom bun", price: "$4.75", tags: ["v"], highlight: true },
      { name: "Morning glory muffin", price: "$4.00", tags: ["v", "n"] },
      { name: "Olive oil orange cake", price: "$4.50", tags: ["v", "gf"] },
      { name: "Oat and date bar", price: "$3.75", tags: ["vg", "n"] },
      { name: "Egg and cheddar biscuit", price: "$6.50", tags: ["v"] },
      { name: "Toast and jam", note: "Sourdough, salted butter, whatever jam we have", price: "$4.00", tags: ["v"] },
    ],
  },
];

export type Coffee = {
  slug: string;
  name: string;
  origin: string;
  producer: string;
  process: string;
  altitude: string;
  notes: string[];
  roast: "Light" | "Medium" | "Medium-dark";
  // ISO date, printed on the roast stamp.
  roasted: string;
  price: string;
  weight: string;
  // Colors for the drawn bag label: a band and the label paper.
  band: string;
  blurb: string;
};

export const coffees: Coffee[] = [
  {
    slug: "lamplighter",
    name: "Lamplighter",
    origin: "Brazil and Colombia",
    producer: "Fazenda Serra Alta and the Los Naranjos growers",
    process: "Natural and washed",
    altitude: "1,100 to 1,750 m",
    notes: ["Milk chocolate", "Toasted almond", "Red apple"],
    roast: "Medium",
    roasted: "2026-11-20",
    price: "$17",
    weight: "12 oz",
    band: "#2f5a4c",
    blurb: "Our house blend and the espresso in every milk drink. Sweet, round and forgiving in a home machine.",
  },
  {
    slug: "kiruga",
    name: "Kiruga AA",
    origin: "Nyeri, Kenya",
    producer: "Kiruga Farmers Cooperative",
    process: "Washed",
    altitude: "1,800 m",
    notes: ["Blackcurrant", "Grapefruit", "Brown sugar"],
    roast: "Light",
    roasted: "2026-11-20",
    price: "$22",
    weight: "12 oz",
    band: "#8a3b3b",
    blurb: "Bright and juicy. Our favorite pour over this month, and a surprising cold brew.",
  },
  {
    slug: "los-pinos",
    name: "Los Pinos",
    origin: "Huila, Colombia",
    producer: "Marisol Quintero",
    process: "Honey",
    altitude: "1,650 m",
    notes: ["Panela", "Plum", "Cocoa nib"],
    roast: "Medium",
    roasted: "2026-11-17",
    price: "$19",
    weight: "12 oz",
    band: "#b07a2a",
    blurb: "Third year buying from Marisol. Syrupy and easy, good any way you brew it.",
  },
  {
    slug: "night-shift",
    name: "Night Shift Decaf",
    origin: "Sidama, Ethiopia",
    producer: "Bensa washing station",
    process: "Washed, sugarcane decaf",
    altitude: "1,950 m",
    notes: ["Black tea", "Stone fruit", "Honey"],
    roast: "Medium",
    roasted: "2026-11-17",
    price: "$18",
    weight: "12 oz",
    band: "#3d4a63",
    blurb: "A decaf that still tastes like Ethiopia. For the 4pm cup and the one after dinner.",
  },
];

export type CafeEvent = {
  title: string;
  date: string; // ISO date
  start: string; // 24-hour
  end: string;
  where: string; // a location slug
  price: string;
  body: string;
  rsvp?: boolean;
};

export const events: CafeEvent[] = [
  {
    title: "Saturday public cupping",
    date: "2026-12-05",
    start: "09:00",
    end: "10:00",
    where: "millrace",
    price: "Free",
    body: "Taste this week's four coffees side by side with the roasting team. Slurping encouraged. Twelve places, first come.",
  },
  {
    title: "Latte art throwdown",
    date: "2026-12-11",
    start: "18:30",
    end: "21:00",
    where: "lantern-street",
    price: "$10 to pour, free to watch",
    body: "Sixteen baristas from around town, one machine, three rounds. Bring your own pitcher. The winner gets a bag of coffee every week for a year.",
    rsvp: true,
  },
  {
    title: "Brewing at home: pour over basics",
    date: "2026-12-13",
    start: "10:30",
    end: "12:00",
    where: "millrace",
    price: "$35, beans to take home",
    body: "Grind size, water, ratio and the pour itself. Ninety minutes, six people, and a 12 oz bag of whatever you liked best.",
    rsvp: true,
  },
  {
    title: "Book swap and slow morning",
    date: "2026-12-20",
    start: "08:00",
    end: "12:00",
    where: "lantern-street",
    price: "Free",
    body: "Bring a book, take a book. Batch brew refills are free all morning.",
  },
  {
    title: "Saturday public cupping",
    date: "2027-01-09",
    start: "09:00",
    end: "10:00",
    where: "millrace",
    price: "Free",
    body: "The first new-crop coffees of the year on the table, including a washed Guatemala we haven't roasted before.",
  },
];

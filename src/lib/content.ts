// Everything in this file is derived from the "Eupho Connects" Google Drive
// archive (client folders, monthly delivery folders, file names).
// Nothing here is a performance claim: the Drive holds no results data.

export type Client = {
  slug: string;
  name: string;
  category: string;
  summary: string;
  tags: string[];
  period: string;
  accent: string;
};

export const clients: Client[] = [
  {
    slug: "darsa",
    name: "Darsa Fine Jewellery",
    category: "Jewellery",
    summary:
      "Monthly social retainer: reels, shoot days, event coverage and print, every month since April 2025.",
    tags: ["Social retainer", "Reels", "Shoots", "Event coverage"],
    period: "Apr 2025 — now",
    accent: "#E8C27A",
  },
  {
    slug: "narayani-silks",
    name: "Narayani Silks",
    category: "Silk & sarees",
    summary:
      "Festive campaigns for Varalakshmi and Navratri, plus month-on-month social content and product pictures.",
    tags: ["Festive campaigns", "Social content", "Photography"],
    period: "Jul 2025 — Jan 2026",
    accent: "#EC6A9C",
  },
  {
    slug: "kings-pickle",
    name: "Kings Pickle",
    category: "Food",
    summary: "Recurring monthly content drops for a pickle brand.",
    tags: ["Social content"],
    period: "May 2025 — Jan 2026",
    accent: "#A3D55D",
  },
  {
    slug: "rk-sweets",
    name: "RK Sweets",
    category: "Sweets · Masulipatnam",
    summary:
      "Packaging system taken through nine design rounds to press: small and 1 kg boxes, carry bags, review QR.",
    tags: ["Packaging design", "Print-ready files"],
    period: "Dec 2025 — Jul 2026",
    accent: "#F4A640",
  },
  {
    slug: "crumb-and-co",
    name: "Crumb & Co",
    category: "Food",
    summary: "Photo and video production with a full set of edited exports and open source files.",
    tags: ["Photography", "Video"],
    period: "Dec 2025",
    accent: "#DDB08A",
  },
  {
    slug: "jubilee-arena",
    name: "Jubilee Arena",
    category: "Venue",
    summary: "Two on-location shoots, a month apart.",
    tags: ["Shoot days"],
    period: "Apr — May 2026",
    accent: "#5CC8F5",
  },
  {
    slug: "kk-swara",
    name: "KK Swara",
    category: "Healthcare",
    summary: "A numbered video series including a hospital tour, from first draft to final masters.",
    tags: ["Video production"],
    period: "Jan — Feb 2026",
    accent: "#8FA8FF",
  },
  {
    slug: "logo-suite",
    name: "Ten-mark logo suite",
    category: "Food & hospitality",
    summary:
      "Ten logos built as one family: Paradise, Kitchen, Bakers, Cafe, Chinese Bandi, Sweets and four more.",
    tags: ["Logo design", "Identity"],
    period: "Aug 2025",
    accent: "#C4B5FD",
  },
  {
    slug: "neev-realty",
    name: "Neev Realty",
    category: "Real estate",
    summary: "Content production for a real-estate brand.",
    tags: ["Social content"],
    period: "Sep 2025",
    accent: "#5EEAD4",
  },
  {
    slug: "arsha-vidyaniketan",
    name: "Arsha Vidyaniketan",
    category: "Education",
    summary: "Campus and event photography.",
    tags: ["Photography"],
    period: "Aug 2025",
    accent: "#FBBF24",
  },
  {
    slug: "eagle-tours",
    name: "Eagle Tours & Travels",
    category: "Travel",
    summary: "Brand asset kit for a tours and travels operator.",
    tags: ["Brand assets"],
    period: "Aug 2025",
    accent: "#60A5FA",
  },
];

export type Service = {
  num: string;
  title: string;
  description: string;
  bullets: string[];
  proof: string;
};

export const services: Service[] = [
  {
    num: "01",
    title: "Social & content",
    description: "Your feed, planned and produced every month, so it never goes quiet.",
    bullets: ["Monthly calendars and ideas banks", "Posts and stories", "Festive campaigns"],
    proof: "Darsa Fine Jewellery: 20 months running",
  },
  {
    num: "02",
    title: "Reels & video",
    description: "Short-form built for the first three seconds, edited to master quality.",
    bullets: ["Reels and product films", "Brand films and tours", "Invitation films"],
    proof: "Master reels, sale reels, product reels",
  },
  {
    num: "03",
    title: "Photography",
    description: "Products, people and places, shot for where the pictures will actually run.",
    bullets: ["Product and jewellery", "Portrait and event", "Drone"],
    proof: "Shoot days for six of our brands",
  },
  {
    num: "04",
    title: "Web design",
    description: "Sites that look like the brand and load fast, designed and built in-house.",
    bullets: ["Marketing sites", "Landing pages", "3D and motion"],
    proof: "You are scrolling one right now",
  },
  {
    num: "05",
    title: "Packaging & print",
    description: "From first sketch to the file the printer needs, with nothing lost in between.",
    bullets: ["Boxes and carry bags", "Print-ready artwork", "QR and inserts"],
    proof: "RK Sweets: nine rounds to press",
  },
  {
    num: "06",
    title: "Logo & identity",
    description: "Marks that hold together as a family across every size and surface.",
    bullets: ["Logo design", "Colour and type", "Asset kits"],
    proof: "Ten marks delivered as one suite",
  },
];

// Darsa Fine Jewellery has one delivery folder per month, without a gap.
export const retainerMonths: string[] = [
  "Apr 25", "May 25", "Jun 25", "Jul 25", "Aug 25", "Sep 25", "Oct 25",
  "Nov 25", "Dec 25", "Jan 26", "Feb 26", "Mar 26", "Apr 26", "May 26",
  "Jun 26", "Jul 26", "Aug 26", "Sep 26", "Oct 26", "Nov 26",
];

export const proofStats = [
  { value: 20, suffix: "", label: "consecutive months delivered for one client" },
  { value: 26, suffix: "", label: "reel concepts in a single ideas bank" },
  { value: 10, suffix: "", label: "logos designed as one family" },
  { value: 9, suffix: "", label: "packaging rounds before going to press" },
];

export const heroStats = [
  { value: "10+", label: "brands in the archive" },
  { value: "6", label: "industries" },
  { value: "20 mo", label: "longest retainer, still running" },
];

export const processSteps = [
  {
    num: "01",
    title: "Listen",
    description: "One call. We learn the product, the customer and what the month has to achieve.",
  },
  {
    num: "02",
    title: "Plan",
    description: "A calendar and an ideas bank you approve before anything is filmed.",
  },
  {
    num: "03",
    title: "Produce",
    description: "Shoot days, edits and design run side by side, with drafts shared as they land.",
  },
  {
    num: "04",
    title: "Publish, repeat",
    description: "Finals delivered and scheduled. Then we plan the next month with what we learned.",
  },
];

export const navLinks = [
  { href: "#work", label: "Work" },
  { href: "#reels", label: "Showreel" },
  { href: "#services", label: "Services" },
  { href: "#proof", label: "Proof" },
  { href: "#process", label: "Process" },
  { href: "#contact", label: "Contact" },
];

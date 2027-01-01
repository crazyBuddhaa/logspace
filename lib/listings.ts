export type ListingFormat = "PRINT" | "SLIDE" | "PASS";
export type ListingRegion = "GLOBAL" | "EUROPE" | "AMERICAS" | "MULTI-HOP";

export type Listing = {
  id: string;
  provider: string;
  title: string;
  format: ListingFormat;
  region: ListingRegion;
  term: string;
  devices: string;
  protocol: string;
  jurisdiction: string;
  price: string;
  status: string;
  isNew?: boolean;
  /** Logical archival print dimensions (px) used for proportional scaling. */
  width: number;
  height: number;
  /** Display ratio label printed above the specimen edge. */
  image: string;
  note: string;
  archiveNote: string;
  interaction: "flip" | "project";
};

export const listings: Listing[] = [
  {
    id: "010",
    provider: "NordVPN",
    title: "The quiet route",
    format: "PRINT",
    region: "GLOBAL",
    term: "12 months",
    devices: "Up to 10",
    protocol: "NordLynx / WireGuard",
    jurisdiction: "Panama",
    price: "₦—",
    status: "Coming soon",
    isNew: true,
    width: 1560,
    height: 2080,
    image: "/images/alpine-pass.jpg",
    note: "A private connection for everyday browsing, travel, and quiet remote work.",
    archiveNote: "Pending provider distribution verification and NGN pricing.",
    interaction: "flip",
  },
  {
    id: "009",
    provider: "Surfshark",
    title: "Across the water",
    format: "PRINT",
    region: "GLOBAL",
    term: "12 months",
    devices: "Unlimited*",
    protocol: "WireGuard / OpenVPN",
    jurisdiction: "Netherlands",
    price: "₦—",
    status: "Coming soon",
    width: 2160,
    height: 1440,
    image: "/images/northern-sea.jpg",
    note: "One subscription shared across the phones, laptops, and tablets that move with you.",
    archiveNote: "*Fair-use terms apply; reseller transfer approval pending.",
    interaction: "flip",
  },
  {
    id: "008",
    provider: "ExpressVPN",
    title: "A little further",
    format: "PRINT",
    region: "MULTI-HOP",
    term: "6 months",
    devices: "Up to 8",
    protocol: "Lightway / OpenVPN",
    jurisdiction: "British Virgin Islands",
    price: "₦—",
    status: "Coming soon",
    width: 2120,
    height: 1413,
    image: "/images/coastal-highway.jpg",
    note: "A considered short-term option tuned for consistent speed while crossing networks.",
    archiveNote: "Six-month seat allocation not yet open for purchase.",
    interaction: "flip",
  },
  {
    id: "007",
    provider: "Proton VPN",
    title: "Night relay",
    format: "SLIDE",
    region: "EUROPE",
    term: "12 months",
    devices: "Up to 10",
    protocol: "WireGuard / Stealth",
    jurisdiction: "Switzerland",
    price: "₦—",
    status: "Coming soon",
    isNew: true,
    width: 1380,
    height: 1380,
    image: "/images/twilight-relay.jpg",
    note: "Open-source, audited privacy infrastructure framed as a mounted transparency slide.",
    archiveNote: "Click to project in darkroom mode. Swiss privacy posture.",
    interaction: "project",
  },
  {
    id: "006",
    provider: "Mullvad",
    title: "Birch threshold",
    format: "PASS",
    region: "EUROPE",
    term: "1 month",
    devices: "Up to 5",
    protocol: "WireGuard",
    jurisdiction: "Sweden",
    price: "₦—",
    status: "Coming soon",
    isNew: true,
    width: 1530,
    height: 2040,
    image: "/images/nordic-birch.jpg",
    note: "Account-number access with minimal metadata — built for short, deliberate stays online.",
    archiveNote: "Monthly voucher model subject to official partner eligibility.",
    interaction: "flip",
  },
  {
    id: "005",
    provider: "Windscribe",
    title: "Concrete skylight",
    format: "PRINT",
    region: "AMERICAS",
    term: "12 months",
    devices: "Unlimited*",
    protocol: "WireGuard / IKEv2",
    jurisdiction: "Canada",
    price: "₦—",
    status: "Coming soon",
    width: 1480,
    height: 2220,
    image: "/images/concrete-stair.jpg",
    note: "Clear, modular routing paired with built-in tracker filtering across desktop and mobile.",
    archiveNote: "Pro tier specification placeholder pending catalogue confirmation.",
    interaction: "flip",
  },
  {
    id: "004",
    provider: "NordVPN",
    title: "Valley meridian",
    format: "PRINT",
    region: "EUROPE",
    term: "24 months",
    devices: "Up to 10",
    protocol: "NordLynx / WireGuard",
    jurisdiction: "Panama",
    price: "₦—",
    status: "Coming soon",
    width: 2080,
    height: 1420,
    image: "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=1200&q=85",
    note: "Long-horizon coverage designed for steady European gateways and low-latency hops.",
    archiveNote: "Two-year allocation draft; awaiting final provider terms.",
    interaction: "flip",
  },
  {
    id: "003",
    provider: "Surfshark",
    title: "Open corridor",
    format: "PASS",
    region: "MULTI-HOP",
    term: "24 months",
    devices: "Unlimited*",
    protocol: "WireGuard / MultiHop",
    jurisdiction: "Netherlands",
    price: "₦—",
    status: "Coming soon",
    width: 1620,
    height: 1980,
    image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=1200&q=85",
    note: "Paired entry and exit relays for households running multiple concurrent connections.",
    archiveNote: "Archive specimen placeholder; remote artwork to be replaced.",
    interaction: "flip",
  },
  {
    id: "002",
    provider: "ExpressVPN",
    title: "Mirror crossing",
    format: "SLIDE",
    region: "GLOBAL",
    term: "12 months",
    devices: "Up to 8",
    protocol: "Lightway",
    jurisdiction: "British Virgin Islands",
    price: "₦—",
    status: "Coming soon",
    width: 1420,
    height: 1340,
    image: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=1200&q=85",
    note: "A quiet full-year allocation presented as a darkroom-ready slide frame.",
    archiveNote: "Click to project. Authorised route verification required.",
    interaction: "project",
  },
  {
    id: "001",
    provider: "Proton VPN",
    title: "First ridge",
    format: "PRINT",
    region: "GLOBAL",
    term: "6 months",
    devices: "Up to 10",
    protocol: "WireGuard / OpenVPN",
    jurisdiction: "Switzerland",
    price: "₦—",
    status: "Coming soon",
    width: 2140,
    height: 1460,
    image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=1200&q=85",
    note: "The earliest entry in the Logspace index — privacy-forward routing with clear documentation.",
    archiveNote: "Entry #001. Sample listing retained from initial scaffold.",
    interaction: "flip",
  },
];

export const FORMAT_OPTIONS: ("ALL" | ListingFormat)[] = ["ALL", "PRINT", "SLIDE", "PASS"];
export const REGION_OPTIONS: ("ALL" | ListingRegion)[] = [
  "ALL",
  "GLOBAL",
  "EUROPE",
  "AMERICAS",
  "MULTI-HOP",
];

export function getListingById(id: string): Listing | undefined {
  return listings.find((item) => item.id === id);
}

export function getAdjacentListings(id: string): { prev: Listing; next: Listing } {
  const index = listings.findIndex((item) => item.id === id);
  const safeIndex = index === -1 ? 0 : index;
  const prev = listings[(safeIndex - 1 + listings.length) % listings.length];
  const next = listings[(safeIndex + 1) % listings.length];
  return { prev, next };
}

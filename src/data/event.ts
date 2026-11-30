// 2026 agenda and speakers are frozen in git tag `v2026-final` and served at /2026.

export type SessionRoomId = "main" | "room-a" | "room-b";
export type RoomId = SessionRoomId | "all";

export type SocialLink = {
  label: string;
  url: string;
};

export type SpeakerCategory = "comite" | "keynote" | "sponsor" | "accepted";

export type Speaker = {
  id: string;
  category: SpeakerCategory;
  name: string;
  role: string;
  photo: string;
  socials: SocialLink[];
  banner?: string;
  company?: string;
  companyLogo?: string;
};

export type AgendaItem = {
  id?: string;
  time: string;
  title: string;
  speakerIds?: string[];
  host?: string;
  type: string;
  room: RoomId;
  description?: string;
  topics?: string[];
  durationSlots?: number;
};

export type Status = "soon" | "open" | "closed";

/** Single source for everything about the 2027 edition. Flip a status here and every section follows. */
export const event2027 = {
  date: "Viernes 3 de septiembre, 2027",
  dayLabel: "3 de septiembre",
  dateShort: "3 Sept 2027",
  hours: "8:00 – 18:00",
  startsAt: "2027-09-03T08:00:00-04:00",
  venue: "Centro de Extensión UC",
  address: "Av. Alameda Libertador Bernardo O'Higgins 390, 8331150 Santiago, Región Metropolitana",
  mapsUrl: "https://maps.app.goo.gl/sZCydBh2ycoQvyxH8",
  seats: 700,
  /** Hidden until the ticket process is defined: removes the navbar ticket CTA and the home tickets section. */
  ticketsVisible: false,
  tickets: "soon" as Status,
  ticketsApplyUrl: "",
  ticketsRulesUrl: "",
  cfp: "soon" as Status,
  cfpUrl: "https://sessionize.com/devopsdays-santiago-2027",
  cfpOpens: "1 de enero de 2027",
  cfpCloses: "1 de agosto de 2027",
  /** Sponsor sign-up. Internal paths render as router links; swap for an external form URL when it exists. */
  sponsorFormUrl: "/contacto?asunto=Patrocinio",
  recapVideoId: "a69mWcLuZEs",
  youtubeChannel: "https://www.youtube.com/@DevOpsDaysSantiago",
  instagram: "https://www.instagram.com/devopsdayssantiago",
  linkedin: "https://www.linkedin.com/company/devopsdayschile",
};

export type SponsorTierId = "platinum" | "gold" | "silver" | "comunidad";
export type PaidSponsorTierId = Exclude<SponsorTierId, "comunidad">;

export type SponsorTier = {
  id: SponsorTierId;
  name: string;
  emoji: string;
  slots: number;
  /** CLP. Undefined while the price is not published. */
  price?: number;
  earlyBirdPrice?: number;
  benefits: string[];
};

export const sponsorTiers: SponsorTier[] = [
  { id: "platinum", name: "Platinum", emoji: "💎", slots: 3, price: 8_000_000, earlyBirdPrice: 7_500_000, benefits: [] },
  { id: "gold", name: "Gold", emoji: "🥇", slots: 6, price: 5_000_000, earlyBirdPrice: 4_500_000, benefits: [] },
  { id: "silver", name: "Silver", emoji: "🥈", slots: 4, price: 3_000_000, earlyBirdPrice: 2_500_000, benefits: [] },
  {
    id: "comunidad",
    name: "Comunidades y Training",
    emoji: "🤝",
    slots: 6,
    benefits: ["Presencia en redes sociales y página web"],
  },
];

/** `true` = included, `false` = not included, string = included with that detail. */
export type BenefitValue = boolean | string;

export type SponsorBenefitGroup = {
  title: string;
  rows: { label: string; values: Record<PaidSponsorTierId, BenefitValue> }[];
};

export const sponsorBenefitGroups: SponsorBenefitGroup[] = [
  {
    title: "Visibilidad y networking",
    rows: [
      { label: "Ubicación en Plaza Central", values: { platinum: "Premium", gold: "Preferente", silver: "General" } },
      { label: "Dimensiones del stand", values: { platinum: "4 × 2 m", gold: "3 × 2 m", silver: "2 × 2 m" } },
      { label: "Stand multimarcas", values: { platinum: true, gold: false, silver: false } },
      { label: "Logo en lanyard", values: { platinum: true, gold: false, silver: false } },
      { label: "Entradas VIP", values: { platinum: "20", gold: "10", silver: "5" } },
    ],
  },
  {
    title: "Evento principal",
    rows: [
      { label: "Presentación oficial", values: { platinum: "10 min", gold: "5 min", silver: false } },
      { label: "Sorteo en escenario principal", values: { platinum: true, gold: true, silver: true } },
      { label: "Charla en escenario central", values: { platinum: "25 min*", gold: false, silver: false } },
      { label: "Taller en sala de 100 personas", values: { platinum: "50 min*", gold: false, silver: false } },
      { label: "Minicharla VIP o video promocional", values: { platinum: true, gold: false, silver: false } },
    ],
  },
  {
    title: "Pre-evento",
    rows: [
      { label: "Charla en escenario central", values: { platinum: "25 min", gold: false, silver: false } },
      { label: "Charla en sala de 40 personas", values: { platinum: false, gold: "25 min", silver: false } },
      { label: "Presentación de empresa", values: { platinum: false, gold: false, silver: "5 min" } },
      { label: "Espacio para pendones", values: { platinum: true, gold: true, silver: false } },
      { label: "Mesa alta y dos sillas", values: { platinum: true, gold: false, silver: false } },
    ],
  },
];

export const sponsorNotes = [
  "Valores en pesos chilenos (CLP).",
  "Early Bird sujeto a firma de contrato antes del 31 de enero de 2027.",
  "(*) Platinum puede elegir entre charla de 25 minutos o taller de 50 minutos.",
];

export const agendaItems: AgendaItem[] = [];

export const speakers: Speaker[] = [];

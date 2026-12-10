export type LanguageCode = "vi" | "en";

export interface LocalizedText {
  vi: string;
  en: string;
}

export function pickLang(text: LocalizedText, lang: string): string {
  return lang.startsWith("en") ? text.en : text.vi;
}

export interface ContactPerson {
  name: LocalizedText;
  phone?: string;
  coContacts?: { name: LocalizedText; phone?: string; separator?: LocalizedText }[];
}

export interface GroupPhoto {
  src: string;
  caption?: LocalizedText;
}

export interface DocumentSubsection {
  heading: LocalizedText;
  paragraphs?: LocalizedText[];
  bullets?: LocalizedText[];
  orderedItems?: LocalizedText[];
}

export interface DocumentContact {
  name: LocalizedText;
  phone: string;
  email?: string;
}

export interface DocumentSection {
  heading?: LocalizedText;
  paragraphs?: LocalizedText[];
  bullets?: LocalizedText[];
  orderedItems?: LocalizedText[];
  subsections?: DocumentSubsection[];
  quote?: LocalizedText;
  contacts?: DocumentContact[];
}

export interface NestedGroupItem {
  slug: string;
  category:
    | "hoi-doan"
    | "ban-nganh"
    | "parish-council"
    | "cac-khoi"
    | "ca-doan"
    | "mau-don";
  name: LocalizedText;
  contacts?: ContactPerson[];
  members?: LocalizedText[];
  showMembersLabel?: boolean;
  images?: GroupPhoto[];
  note?: LocalizedText;
  closingNote?: LocalizedText;
  documentTitle?: {
    title: LocalizedText;
    subtitle?: LocalizedText;
  };
  documentSections?: DocumentSection[];
  externalLinks?: { label: LocalizedText; url: string }[];
  pdfUrl?: string;
}

export interface MassScheduleGroup {
  id: string;
  day: LocalizedText;
  times: {
    time: string;
    note?: LocalizedText;
  }[];
}

export interface SacramentItem {
  id: string;
  name: LocalizedText;
  detail: LocalizedText;
}

export interface DailyReadingItem {
  id: string;
  title: LocalizedText;
}

export interface AnnouncementItem {
  id: string;
  tag: LocalizedText;
  dateRange: LocalizedText;
  title: LocalizedText;
  subtitle?: LocalizedText;
  image: string;
  highlightTone: "advent" | "pope" | "sacrament";
}

export interface FeedPostItem {
  id: string;
  section:
    | "bulletin"
    | "parish-news"
    | "church-news"
    | "contributions"
    | "marriage"
    | "divine-mercy";
  title: LocalizedText;
  date: string;
  url?: string;
}

export interface CampaignBannerItem {
  slug: string;
  title: LocalizedText;
  subtitle?: LocalizedText;
  image?: string;
  theme:
    | "paypal"
    | "christmas"
    | "building"
    | "candle"
    | "brick"
    | "pledge"
    | "parking"
    | "venue"
    | "school";
}

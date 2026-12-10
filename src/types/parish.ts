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
  phone: string;
}

export interface GroupPhoto {
  src: string;
  caption?: LocalizedText;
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
  images?: GroupPhoto[];
  note?: LocalizedText;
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
}

export interface CampaignBannerItem {
  slug: string;
  title: LocalizedText;
  subtitle?: LocalizedText;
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

export const PARISH_EXTERNAL_LINKS = {
  facebook: "https://www.facebook.com/ThanhTamDallas",
  youtube: "https://www.youtube.com/channel/UCwXZhlYZMHoKjanH-gXlrQg",
  paypalCharity: "https://www.paypal.com/fundraiser/charity/1599412",
  paypalCapitalCampaign: "https://www.paypal.com/cgi-bin/webscr",
  paypalCapitalCampaignButtonId: "RMQU594TE9GDQ",
  stJosephHall: "https://stjosephhall.thanhtamdallas.org/",
  googleMapsOpen:
    "https://maps.google.com/?cid=14816204101808294273&g_mp=CiVnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLkdldFBsYWNlEAMYASAF",
  googleMapsEmbed:
    "https://maps.google.com/maps?q=2121+N+Denton+Dr,+Carrollton,+TX+75006&t=&z=15&ie=UTF8&iwloc=&output=embed",
  dailyReflectionEn:
    "https://catholic-daily-reflections.com/2026/12/09/entering-the-kingdom-of-heaven-2/",
} as const;

const VI_WEEKDAYS = [
  "Chúa Nhật",
  "Thứ Hai",
  "Thứ Ba",
  "Thứ Tư",
  "Thứ Năm",
  "Thứ Sáu",
  "Thứ Bảy",
];

export interface DynamicDailyLinks {
  isoDate: string;
  viFormattedDate: string;
  enFormattedDate: string;
  baiDocUrl: string;
  phucAmUrl: string;
  suyNiemUrl: string;
  saintPrimaryUrl: string;
  saintSecondaryUrl: string;
  usccbEnUrl: string;
  lectioApiUrl: string;
  liturgicalCalendarApiUrl: string;
}

export function getClientDailyLiturgicalLinks(date: Date = new Date()): DynamicDailyLinks {
  const year = date.getFullYear();
  const month = date.getMonth() + 1;
  const day = date.getDate();

  const mm = String(month).padStart(2, "0");
  const dd = String(day).padStart(2, "0");
  const yy = String(year).slice(-2);
  const isoDate = `${year}-${mm}-${dd}`;

  const weekdayVi = VI_WEEKDAYS[date.getDay()];
  const viFormattedDate = `${weekdayVi}, Ngày ${dd} Tháng ${mm}, ${year}`;
  const enFormattedDate = new Intl.DateTimeFormat("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
  }).format(date);

  // nguoitinhuu.org uses sn1..sn7 for Sunday..Saturday (Wed = 4 -> sn4.html)
  const snIndex = date.getDay() + 1;

  return {
    isoDate,
    viFormattedDate,
    enFormattedDate,
    baiDocUrl: "https://kpv.vn/liturgy/mass-readings#:~:text=B%C3%A0i%20%C4%90%E1%BB%8Dc%20I",
    phucAmUrl: "https://kpv.vn/liturgy/mass-readings#:~:text=Tin%20M%E1%BB%ABng",
    suyNiemUrl: `https://www.nguoitinhuu.org/suyniem/sn${snIndex}.html`,
    saintPrimaryUrl: `https://www.nguoitinhuu.org/saints/allsaints/${month}-${day}.html`,
    saintSecondaryUrl: `https://www.nguoitinhuu.org/saints/allsaints/${month}-${day}b.html`,
    usccbEnUrl: `https://bible.usccb.org/bible/readings/${mm}${dd}${yy}.cfm`,
    lectioApiUrl: `https://lectio-api.org/api/v1/readings?date=${isoDate}&tradition=catholic&tz=America/Chicago`,
    liturgicalCalendarApiUrl: `https://calapi.inadiutorium.cz/api/v0/en/calendars/default/${year}/${month}/${day}`,
  };
}

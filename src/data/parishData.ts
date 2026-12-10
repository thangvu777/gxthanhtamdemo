import honPhoiImg from "@/resources/images/homepage/2026-12/center/HonPhoi.jpg";
import muaVongImg from "@/resources/images/homepage/2026-12/center/MuaVong.jpg";
import thang12Img from "@/resources/images/homepage/2026-12/center/thang12.jpg";
import celebrationVenuImg from "@/resources/images/homepage/2026-12/right/CelebrationVenu.jpg";
import chungTayImg from "@/resources/images/homepage/2026-12/right/chungtay.jpg";
import ctParkingImg from "@/resources/images/homepage/2026-12/right/CT-Parking.jpg";
import ctXayCatTdImg from "@/resources/images/homepage/2026-12/right/CT_XayCatTD.jpg";
import nenTyImg from "@/resources/images/homepage/2026-12/right/Nen_TY.jpg";
import quyGdCamKetImg from "@/resources/images/homepage/2026-12/right/Quy_gdcamket.jpg";
import schoolImg from "@/resources/images/homepage/2026-12/right/School.jpg";
import xianGachNcImg from "@/resources/images/homepage/2026-12/right/XianGachNC.jpg";
import marriageViPdf from "@/resources/guidelines/HƯỚNG DẪN THỦ TỤC HÔN PHỐI Vietnamese.pdf";
import marriageEnPdf from "@/resources/guidelines/Marriage Preparationo Guidlines Eng.pdf";
import type {
  AnnouncementItem,
  CampaignBannerItem,
  DailyReadingItem,
  FeedPostItem,
  MassScheduleGroup,
  SacramentItem,
} from "@/types/parish";

export const DAILY_READINGS: DailyReadingItem[] = [
  {
    id: "reading-1",
    title: { vi: "Bài Đọc", en: "First Reading" },
  },
  {
    id: "gospel",
    title: { vi: "Phúc Âm", en: "Gospel" },
  },
  {
    id: "reflection",
    title: { vi: "Suy Niệm", en: "Daily Reflection" },
  },
];

export const SAINTS_TODAY = [
  {
    id: "saint-1",
    name: { vi: "Cp. Gabriel Ferretti", en: "Bl. Gabriel Ferretti" },
  },
  {
    id: "saint-2",
    name: { vi: "Cp. Juan Diego", en: "St. Juan Diego" },
  },
];

export const MASS_SCHEDULE: MassScheduleGroup[] = [
  {
    id: "sunday",
    day: { vi: "Chúa Nhật", en: "Sunday" },
    times: [
      { time: "7:30 AM" },
      { time: "9:00 AM" },
      { time: "11:00 AM" },
      { time: "12:30 PM", note: { vi: "Lễ Thiếu Nhi", en: "Children's Mass" } },
    ],
  },
  {
    id: "saturday",
    day: { vi: "Thứ Bảy", en: "Saturday" },
    times: [
      { time: "8:00 AM" },
      { time: "5:30 PM", note: { vi: "Lễ Vọng", en: "Vigil" } },
    ],
  },
  {
    id: "weekday",
    day: { vi: "Thứ Ba – Thứ Sáu", en: "Tuesday – Friday" },
    times: [{ time: "8:00 AM" }, { time: "6:30 PM" }],
  },
  {
    id: "holy-day",
    day: { vi: "Ngày Lễ Buộc", en: "Holy Day of Obligation" },
    times: [
      { time: "8:00 AM" },
      { time: "6:30 PM" },
      { time: "8:00 PM" },
      { time: "6:30 PM", note: { vi: "Lễ Vọng", en: "Vigil" } },
    ],
  },
];

export const SACRAMENTS: SacramentItem[] = [
  {
    id: "confession",
    name: { vi: "Giải Tội", en: "Confession" },
    detail: {
      vi: "30 phút trước mỗi Thánh Lễ",
      en: "30 minutes before each Mass",
    },
  },
  {
    id: "baptism",
    name: { vi: "Rửa Tội", en: "Baptism" },
    detail: {
      vi: "3:30 PM Thứ Bảy đầu tháng",
      en: "3:30 PM every First Saturday",
    },
  },
  {
    id: "matrimony",
    name: { vi: "Lễ Thành Hôn", en: "Holy Matrimony" },
    detail: {
      vi: "Cần hoàn tất lớp Dự Bị Hôn Nhân và liên hệ Cha Chánh Xứ 6 tháng trước",
      en: "Must have completed marriage preparatory classes and contact pastor 6 months prior",
    },
  },
  {
    id: "anointing",
    name: { vi: "Xức Dầu", en: "Anointment of the Sick" },
    detail: {
      vi: "Xin liên hệ Cha Chánh Xứ",
      en: "Please contact the pastor",
    },
  },
];

export const ANNOUNCEMENTS: AnnouncementItem[] = [
  {
    id: "advent-retreat",
    tag: { vi: "Mùa Vọng", en: "Advent" },
    dateRange: {
      vi: "Ngày 15, 16 và 17 Tháng 12 • 6:00 PM – 9:00 PM",
      en: "Dec 15, 16 & 17 • 6:00 PM – 9:00 PM",
    },
    title: {
      vi: "Tĩnh Tâm Mùa Vọng",
      en: "Advent Retreat",
    },
    image: muaVongImg,
    highlightTone: "advent",
  },
  {
    id: "pope-intention",
    tag: { vi: "Tháng Mười Hai", en: "December" },
    dateRange: { vi: "Ý Cầu Nguyện Của Đức Thánh Cha", en: "Pope's Prayer Intention" },
    title: {
      vi: "Cho các gia đình đơn thân",
      en: "For single-parent families",
    },
    image: thang12Img,
    highlightTone: "pope",
  },
  {
    id: "wedding-anniversary",
    tag: { vi: "Lễ Thánh Gia", en: "Holy Family Feast" },
    dateRange: { vi: "26/12/2026", en: "Dec 26, 2026" },
    title: {
      vi: "Mừng Kỷ Niệm Hôn Phối Các Gia Đình",
      en: "Family Wedding Anniversary Celebration",
    },
    image: honPhoiImg,
    highlightTone: "sacrament",
  },
];

export const FEED_POSTS: FeedPostItem[] = [
  {
    id: "bul-1",
    section: "bulletin",
    title: {
      vi: "Chúa Nhật 1 Mùa Vọng - Năm B (Ngày 29/11/2026)",
      en: "1st Sunday of Advent – Year B (Nov 29, 2026)",
    },
    date: "2026-11-29",
    url: "http://thanhtam.dmhcg.org/data/Sites/1/Docs/UploadFiles/Documents/BTMV/ht_261129.pdf?h=745",
  },
  {
    id: "bul-2",
    section: "bulletin",
    title: {
      vi: "Chúa Nhật 34 Thường Niên (Ngày 22/11/2026)",
      en: "34th Sunday in Ordinary Time (Nov 22, 2026)",
    },
    date: "2026-11-22",
    url: "http://thanhtam.dmhcg.org/data/Sites/1/Docs/UploadFiles/Documents/BTMV/ht_261122.pdf?h=745",
  },
  {
    id: "bul-3",
    section: "bulletin",
    title: {
      vi: "Chúa Nhật 33 Thường Niên (Ngày 15/11/2026)",
      en: "33rd Sunday in Ordinary Time (Nov 15, 2026)",
    },
    date: "2026-11-15",
    url: "http://thanhtam.dmhcg.org/data/Sites/1/Docs/UploadFiles/Documents/BTMV/ht_261115.pdf?h=745",
  },
  {
    id: "bul-4",
    section: "bulletin",
    title: {
      vi: "Chúa Nhật 32 Thường Niên (Ngày 08/11/2026)",
      en: "32nd Sunday in Ordinary Time (Nov 08, 2026)",
    },
    date: "2026-11-08",
    url: "http://thanhtam.dmhcg.org/data/Sites/1/Docs/UploadFiles/Documents/BTMV/ht_261108.pdf?h=745",
  },
  {
    id: "bul-5",
    section: "bulletin",
    title: {
      vi: "Chúa Nhật 31 Thường Niên (Ngày 01/11/2026)",
      en: "31st Sunday in Ordinary Time (Nov 01, 2026)",
    },
    date: "2026-11-01",
    url: "http://thanhtam.dmhcg.org/data/Sites/1/Docs/UploadFiles/Documents/BTMV/ht_261101%20(1).pdf?h=745",
  },
  {
    id: "bul-6",
    section: "bulletin",
    title: {
      vi: "Chúa Nhật 29 Thường Niên (Ngày 25/10/2026)",
      en: "29th Sunday in Ordinary Time (Oct 25, 2026)",
    },
    date: "2026-10-25",
    url: "http://thanhtam.dmhcg.org/data/Sites/1/Docs/UploadFiles/Documents/BTMV/ht_261025.pdf?h=745",
  },
  {
    id: "bul-7",
    section: "bulletin",
    title: {
      vi: "Chúa Nhật 28 Thường Niên (Ngày 11/10/2026)",
      en: "28th Sunday in Ordinary Time (Oct 11, 2026)",
    },
    date: "2026-10-11",
    url: "http://thanhtam.dmhcg.org/data/Sites/1/Docs/UploadFiles/Documents/BTMV/ht_261011.pdf?h=745",
  },
  {
    id: "bul-8",
    section: "bulletin",
    title: {
      vi: "Chúa Nhật 27 Thường Niên (Ngày 04/10/2026)",
      en: "27th Sunday in Ordinary Time (Oct 04, 2026)",
    },
    date: "2026-10-04",
    url: "http://thanhtam.dmhcg.org/data/Sites/1/Docs/UploadFiles/Documents/BTMV/ht_261004.pdf?h=745",
  },
  {
    id: "bul-9",
    section: "bulletin",
    title: {
      vi: "Chúa Nhật 26 Thường Niên (Ngày 27/09/2026)",
      en: "26th Sunday in Ordinary Time (Sep 27, 2026)",
    },
    date: "2026-09-27",
    url: "http://thanhtam.dmhcg.org/data/Sites/1/Docs/UploadFiles/Documents/BTMV/ht_260927.pdf?h=745",
  },
  {
    id: "bul-10",
    section: "bulletin",
    title: {
      vi: "Chúa Nhật 25 Thường Niên (Ngày 20/09/2026)",
      en: "25th Sunday in Ordinary Time (Sep 20, 2026)",
    },
    date: "2026-09-20",
    url: "http://thanhtam.dmhcg.org/data/Sites/1/Docs/UploadFiles/Documents/BTMV/ht_260920.pdf?h=745",
  },
  {
    id: "bul-11",
    section: "bulletin",
    title: {
      vi: "Chúa Nhật 24 Thường Niên (Ngày 13/09/2026)",
      en: "24th Sunday in Ordinary Time (Sep 13, 2026)",
    },
    date: "2026-09-13",
    url: "http://thanhtam.dmhcg.org/data/Sites/1/Docs/UploadFiles/Documents/BTMV/ht_260913%20(1).pdf?h=745",
  },
  {
    id: "bul-12",
    section: "bulletin",
    title: {
      vi: "Chúa Nhật 23 Thường Niên (Ngày 06/09/2026)",
      en: "23rd Sunday in Ordinary Time (Sep 06, 2026)",
    },
    date: "2026-09-06",
    url: "http://thanhtam.dmhcg.org/data/Sites/1/Docs/UploadFiles/Documents/BTMV/ht_260906.pdf?h=745",
  },
  {
    id: "bul-13",
    section: "bulletin",
    title: {
      vi: "Chúa Nhật 22 Thường Niên (Ngày 30/08/2026)",
      en: "22nd Sunday in Ordinary Time (Aug 30, 2026)",
    },
    date: "2026-08-30",
    url: "http://thanhtam.dmhcg.org/data/Sites/1/Docs/UploadFiles/Documents/BTMV/ht_260830.pdf?h=745",
  },
  {
    id: "bul-14",
    section: "bulletin",
    title: {
      vi: "Chúa Nhật 21 Thường Niên (Ngày 23/08/2026)",
      en: "21st Sunday in Ordinary Time (Aug 23, 2026)",
    },
    date: "2026-08-23",
    url: "http://thanhtam.dmhcg.org/data/Sites/1/Docs/UploadFiles/Documents/BTMV/ht_260823.pdf?h=745",
  },
  {
    id: "bul-15",
    section: "bulletin",
    title: {
      vi: "Chúa Nhật 20 Thường Niên (Ngày 16/08/2026)",
      en: "20th Sunday in Ordinary Time (Aug 16, 2026)",
    },
    date: "2026-08-16",
    url: "http://thanhtam.dmhcg.org/data/Sites/1/Docs/UploadFiles/Documents/BTMV/ht_260816.pdf?h=745",
  },
  {
    id: "bul-16",
    section: "bulletin",
    title: {
      vi: "Chúa Nhật 19 Thường Niên (Ngày 09/08/2026)",
      en: "19th Sunday in Ordinary Time (Aug 09, 2026)",
    },
    date: "2026-08-09",
    url: "http://thanhtam.dmhcg.org/data/Sites/1/Docs/UploadFiles/Documents/BTMV/ht_260809.pdf?h=745",
  },
  {
    id: "bul-17",
    section: "bulletin",
    title: {
      vi: "Chúa Nhật 18 Thường Niên (Ngày 02/08/2026)",
      en: "18th Sunday in Ordinary Time (Aug 02, 2026)",
    },
    date: "2026-08-02",
    url: "http://thanhtam.dmhcg.org/data/Sites/1/Docs/UploadFiles/Documents/BTMV/ht_260802%20(1).pdf?h=745",
  },
  {
    id: "bul-18",
    section: "bulletin",
    title: {
      vi: "Chúa Nhật 17 Thường Niên (Ngày 26/07/2026)",
      en: "17th Sunday in Ordinary Time (Jul 26, 2026)",
    },
    date: "2026-07-26",
    url: "http://thanhtam.dmhcg.org/data/Sites/1/Docs/UploadFiles/Documents/BTMV/ht_260726.pdf?h=745",
  },
  {
    id: "bul-19",
    section: "bulletin",
    title: {
      vi: "Chúa Nhật 16 Thường Niên (Ngày 19/07/2026)",
      en: "16th Sunday in Ordinary Time (Jul 19, 2026)",
    },
    date: "2026-07-19",
    url: "http://thanhtam.dmhcg.org/data/Sites/1/Docs/UploadFiles/Documents/BTMV/ht_260719.pdf?h=745",
  },
  {
    id: "bul-20",
    section: "bulletin",
    title: {
      vi: "Chúa Nhật 15 Thường Niên (Ngày 12/07/2026)",
      en: "15th Sunday in Ordinary Time (Jul 12, 2026)",
    },
    date: "2026-07-12",
    url: "http://thanhtam.dmhcg.org/data/Sites/1/Docs/UploadFiles/Documents/BTMV/ht_260712.pdf?h=745",
  },
  {
    id: "bul-21",
    section: "bulletin",
    title: {
      vi: "Chúa Nhật 14 Thường Niên (Ngày 05/07/2026)",
      en: "14th Sunday in Ordinary Time (Jul 05, 2026)",
    },
    date: "2026-07-05",
    url: "http://thanhtam.dmhcg.org/data/Sites/1/Docs/UploadFiles/Documents/BTMV/ht_260705.pdf?h=745",
  },
  {
    id: "mar-1",
    section: "marriage",
    title: {
      vi: "Hướng Dẫn Thủ Tục Hôn Phối (Tiếng Anh)",
      en: "Marriage Preparation Guidelines (English)",
    },
    date: "2026-10-15",
    url: marriageEnPdf,
  },
  {
    id: "mar-2",
    section: "marriage",
    title: {
      vi: "Hướng Dẫn Thủ Tục Hôn Phối (Tiếng Việt)",
      en: "Marriage Preparation Guidelines (Vietnamese)",
    },
    date: "2026-10-15",
    url: marriageViPdf,
  },
  {
    id: "dm-1",
    section: "divine-mercy",
    title: {
      vi: "Nội Quy Hội Lòng Chúa Thương Xót",
      en: "Divine Mercy Association Guidelines",
    },
    date: "2026-11-01",
  },
];

export const CAMPAIGN_BANNERS: CampaignBannerItem[] = [
  {
    slug: "donate-online",
    title: { vi: "Dâng Hiến Trực Tuyến", en: "Donate Online" },
    subtitle: { vi: "PayPal", en: "PayPal" },
    theme: "paypal",
  },
  {
    slug: "christmas-giving",
    title: { vi: "Chung Tay Đóng Góp", en: "Come Together and Give" },
    subtitle: { vi: "Từ ngày 01 – 31/12/2026", en: "Dec 01 – 31, 2026" },
    image: chungTayImg,
    theme: "christmas",
  },
  {
    slug: "hoan-thanh-thanh-duong",
    title: {
      vi: "Chương Trình Hoàn Thành Ngôi Thánh Đường",
      en: "Sanctuary Completion Program",
    },
    image: ctXayCatTdImg,
    theme: "building",
  },
  {
    slug: "candle-of-love",
    title: { vi: "Ngọn Nến Tình Yêu", en: "Candle of Love" },
    image: nenTyImg,
    theme: "candle",
  },
  {
    slug: "vien-gach-vuon-duc-me",
    title: {
      vi: "Viên Gạch Nhà Chúa, Vườn Đức Mẹ",
      en: "Church Brick & Our Lady's Garden",
    },
    image: xianGachNcImg,
    theme: "brick",
  },
  {
    slug: "family-pledge-fund",
    title: { vi: "Quỹ Gia Đình Cam Kết", en: "Family Pledge Fund" },
    image: quyGdCamKetImg,
    theme: "pledge",
  },
  {
    slug: "reserved-parking",
    title: {
      vi: "Chương Trình Tri Ân – Chỗ Đậu Xe Ưu Tiên",
      en: "Appreciation Program – Reserved Parking",
    },
    image: ctParkingImg,
    theme: "parking",
  },
  {
    slug: "celebration-venue",
    title: {
      vi: "Cho Thuê Chỗ Đám Cưới Sinh Nhật",
      en: "Celebration Venue",
    },
    image: celebrationVenuImg,
    theme: "venue",
  },
  {
    slug: "parish-school",
    title: {
      vi: "Trường Giáo Lý & Việt Ngữ",
      en: "Parish School",
    },
    image: schoolImg,
    theme: "school",
  },
];

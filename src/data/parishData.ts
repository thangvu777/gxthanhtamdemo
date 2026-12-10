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
      { time: "9:30 AM" },
      { time: "11:30 AM" },
      { time: "12:00 PM", note: { vi: "Lễ Thiếu Nhi", en: "Children's Mass" } },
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
    times: [{ time: "8:00 AM" }, { time: "6:00 PM" }],
  },
  {
    id: "holy-day",
    day: { vi: "Ngày Lễ Buộc", en: "Holy Day of Obligation" },
    times: [
      { time: "8:00 AM" },
      { time: "5:30 PM" },
      { time: "6:00 PM" },
      { time: "8:00 PM", note: { vi: "Lễ Vọng", en: "Vigil" } },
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
      vi: "2:00 PM Thứ Bảy đầu tháng",
      en: "2:00 PM every First Saturday",
    },
  },
  {
    id: "matrimony",
    name: { vi: "Lễ Thành Hôn", en: "Holy Matrimony" },
    detail: {
      vi: "Cần hoàn tất lớp Dự Bị Hôn Nhân và liên hệ giáo xứ 6 tháng trước",
      en: "Must have completed marriage preparation classes and contact church 6 months prior",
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
    highlightTone: "pope",
  },
  {
    id: "schedule-registration",
    tag: { vi: "Thông Báo", en: "Notice" },
    dateRange: { vi: "Giáo Xứ Thánh Tâm", en: "Sacred Heart Parish" },
    title: {
      vi: "Đăng Ký Sắp Xếp Thời Khóa Biểu",
      en: "Schedule & Class Registration",
    },
    highlightTone: "sacrament",
  },
];

export const FEED_POSTS: FeedPostItem[] = [
  {
    id: "bul-1",
    section: "bulletin",
    title: {
      vi: "Chúa Nhật II Mùa Vọng - Năm B",
      en: "2nd Sunday of Advent",
    },
    date: "2026-12-06",
  },
  {
    id: "bul-2",
    section: "bulletin",
    title: {
      vi: "Chúa Nhật 34 Thường Niên",
      en: "34th Sunday in Ordinary Time",
    },
    date: "2026-11-22",
  },
  {
    id: "pn-1",
    section: "parish-news",
    title: {
      vi: "Những hình ảnh xây dựng Ngôi Thánh Đường",
      en: "Sanctuary Construction Photos",
    },
    date: "2026-12-03",
  },
  {
    id: "pn-2",
    section: "parish-news",
    title: {
      vi: "Hình ảnh sinh hoạt giáo xứ",
      en: "Parish Community Photos",
    },
    date: "2026-11-24",
  },
  {
    id: "cn-1",
    section: "church-news",
    title: {
      vi: "Tin Tức Giáo Hội 12/01/2026",
      en: "Church News 12/01/2026",
    },
    date: "2026-12-01",
  },
  {
    id: "cn-2",
    section: "church-news",
    title: {
      vi: "Tin Tức Giáo Hội 11/18/2026",
      en: "Church News 11/18/2026",
    },
    date: "2026-11-18",
  },
  {
    id: "contrib-1",
    section: "contributions",
    title: {
      vi: "Danh sách đóng góp tuần",
      en: "Weekly Contribution List",
    },
    date: "2026-12-07",
  },
  {
    id: "contrib-2",
    section: "contributions",
    title: {
      vi: "Danh sách đóng góp tháng",
      en: "Monthly Contribution List",
    },
    date: "2026-11-30",
  },
  {
    id: "mar-1",
    section: "marriage",
    title: {
      vi: "Hướng Dẫn Thủ Tục Hôn Phối",
      en: "Marriage Preparation Guidelines",
    },
    date: "2026-10-15",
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
    theme: "christmas",
  },
  {
    slug: "hoan-thanh-thanh-duong",
    title: {
      vi: "Chương Trình Hoàn Thành Ngôi Thánh Đường",
      en: "Sanctuary Completion Program",
    },
    theme: "building",
  },
  {
    slug: "candle-of-love",
    title: { vi: "Ngọn Nến Tình Yêu", en: "Candle of Love" },
    theme: "candle",
  },
  {
    slug: "vien-gach-vuon-duc-me",
    title: {
      vi: "Viên Gạch Nhà Chúa, Vườn Đức Mẹ",
      en: "Church Brick & Our Lady's Garden",
    },
    theme: "brick",
  },
  {
    slug: "family-pledge-fund",
    title: { vi: "Quỹ Gia Đình Cam Kết", en: "Family Pledge Fund" },
    theme: "pledge",
  },
  {
    slug: "reserved-parking",
    title: {
      vi: "Chương Trình Tri Ân – Chỗ Đậu Xe Ưu Tiên",
      en: "Appreciation Program – Reserved Parking",
    },
    theme: "parking",
  },
  {
    slug: "celebration-venue",
    title: {
      vi: "Cho Thuê Chỗ Đám Cưới Sinh Nhật",
      en: "Celebration Venue",
    },
    theme: "venue",
  },
  {
    slug: "parish-school",
    title: {
      vi: "Trường Giáo Lý & Việt Ngữ",
      en: "Parish School",
    },
    theme: "school",
  },
];

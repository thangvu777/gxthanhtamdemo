import amThanhImg from "@/resources/images/parish/amthanh.jpg";
import baMeCgImg from "@/resources/images/parish/BaMeCG.jpg";
import fiatImg from "@/resources/images/parish/fiat.jpg";
import mattaImg from "@/resources/images/parish/matta.jpg";
import nhaBepImg from "@/resources/images/parish/nhabep.jpg";
import xd1Img from "@/resources/images/parish/XD1.jpg";
import xd2Img from "@/resources/images/parish/XD2.jpg";
import type { ContactPerson, GroupPhoto, LocalizedText, NestedGroupItem } from "@/types/parish";

function banNganh(
  slug: string,
  vi: string,
  en: string,
  contacts?: ContactPerson[],
  images?: GroupPhoto[],
  note?: LocalizedText
): NestedGroupItem {
  return {
    slug,
    category: "ban-nganh",
    name: { vi, en },
    contacts,
    images,
    note,
  };
}

export const HOI_DOAN_ITEMS: NestedGroupItem[] = [
  {
    slug: "doan-lien-minh-thanh-tam",
    category: "hoi-doan",
    name: { vi: "Đoàn Liên Minh Thánh Tâm", en: "Sacred Heart League" },
    contacts: [{ name: { vi: "Ông Minh", en: "Mr. Minh" }, phone: "(972) 567-6207" }],
  },
  {
    slug: "hoi-cac-ba-me-cong-giao",
    category: "hoi-doan",
    name: { vi: "Hội Các Bà Mẹ Công Giáo", en: "Catholic Mothers Association" },
    contacts: [{ name: { vi: "Cô Tuyết", en: "Mrs. Tuyết" }, phone: "(214) 616-9365" }],
    images: [{ src: baMeCgImg }],
  },
  {
    slug: "pt-cursillo",
    category: "hoi-doan",
    name: { vi: "PT Cursillo", en: "Cursillo Movement" },
    contacts: [{ name: { vi: "Chị Tố Hà", en: "Ms. Tố Hà" }, phone: "(214) 206-7320" }],
  },
  {
    slug: "hoi-legio-mariae",
    category: "hoi-doan",
    name: { vi: "Hội Legio Mariae", en: "Legion of Mary" },
    contacts: [{ name: { vi: "Chị Phượng Liên", en: "Ms. Phượng Liên" }, phone: "(214) 458-2302" }],
  },
  {
    slug: "hoi-long-chua-thuong-xot",
    category: "hoi-doan",
    name: { vi: "Hội Lòng Chúa Thương Xót", en: "Divine Mercy Association" },
    contacts: [{ name: { vi: "Ông Điều", en: "Mr. Điều" }, phone: "(832) 269-4588" }],
  },
];

export const BAN_NGANH_ITEMS: NestedGroupItem[] = [
  banNganh(
    "ban-am-thanh-anh-sang",
    "Ban Âm Thanh và Ánh Sáng",
    "Audio & Lighting Ministry",
    [
      { name: { vi: "Anh Tiến", en: "Mr. Tiến" }, phone: "(214) 402-8975" },
      { name: { vi: "Anh Hùng", en: "Mr. Hùng" }, phone: "(214) 392-0922" },
    ],
    [{ src: amThanhImg }]
  ),
  banNganh("ban-bao-tri", "Ban Bảo Trì", "Maintenance Ministry", [
    { name: { vi: "Anh Xếp", en: "Mr. Xếp" }, phone: "(214) 763-5554" },
    { name: { vi: "Anh Khiêm", en: "Mr. Khiêm" }, phone: "(214) 693-6435" },
  ]),
  banNganh("ban-don-dep-hoi-truong", "Ban Dọn Dẹp Hội Trường", "Hall Cleaning Ministry", [
    { name: { vi: "Anh Phi", en: "Mr. Phi" }, phone: "(469) 463-4912" },
  ]),
  banNganh("ban-don-dep-nha-tho", "Ban Dọn Dẹp Nhà Thờ", "Church Cleaning Ministry", [
    { name: { vi: "Anh Trọng Nghĩa", en: "Mr. Trọng Nghĩa" }, phone: "(206) 953-4343" },
    { name: { vi: "Chị Thủy", en: "Mrs. Thủy" }, phone: "(469) 348-6975" },
  ]),
  banNganh("ban-layout-to-hiep-thong", "Ban Layout tờ Hiệp Thông", "Bulletin Layout Ministry", [
    { name: { vi: "Anh Tuấn", en: "Mr. Tuấn" }, phone: "(214) 534-2126" },
  ]),
  banNganh("ban-livestream", "Ban LiveStream", "Livestream Ministry", [
    { name: { vi: "Anh Huy", en: "Mr. Huy" }, phone: "(469) 422-9566" },
    { name: { vi: "Anh Sỹ", en: "Mr. Sỹ" }, phone: "(214) 317-5920" },
  ]),
  banNganh("ban-muc-vu-gia-dinh", "Ban Mục Vụ Gia Đình", "Family Ministry", [
    {
      name: {
        vi: "Phụ trách Tiêu Hôn: Thầy Minh",
        en: "Annulment Coordinator: Deacon Minh",
      },
      phone: "(972) 814-1046",
    },
  ]),
  banNganh("ban-muc-vu-gioi-tre", "Ban Mục Vụ Giới Trẻ", "Youth Ministry", [
    { name: { vi: "Chị Mỹ Hương", en: "Ms. Mỹ Hương" }, phone: "(315) 935-6282" },
  ]),
  banNganh(
    "ban-nha-bep",
    "Ban Nhà Bếp",
    "Kitchen Ministry",
    [
      { name: { vi: "Chị Liên", en: "Mrs. Liên" }, phone: "(253) 203-5003" },
      { name: { vi: "Chị Mai Le", en: "Mrs. Mai Le" }, phone: "(469) 212-6165" },
    ],
    [{ src: nhaBepImg }]
  ),
  banNganh("ban-nhac-angel-heart", "Ban Nhạc Angel Heart", "Angel Heart Band", [
    { name: { vi: "Anh Khanh", en: "Mr. Khanh" }, phone: "(469) 371-3988" },
  ]),
  banNganh("ban-on-goi", "Ban Ơn Gọi", "Vocations Ministry", [
    { name: { vi: "Anh Trung", en: "Mr. Trung" }, phone: "(214) 713-7809" },
  ]),
  banNganh("ban-phat-trien-giao-xu", "Ban Phát Triển Giáo Xứ", "Parish Development Ministry", [
    { name: { vi: "Anh Hùng", en: "Mr. Hùng" }, phone: "(214) 926-9443" },
    { name: { vi: "Anh Peter", en: "Mr. Peter" }, phone: "(214) 797-5617" },
  ]),
  banNganh("ban-phim-anh", "Ban Phim Ảnh", "Media & Photography Ministry", [
    { name: { vi: "Anh Hùng", en: "Mr. Hùng" }, phone: "(214) 392-0922" },
  ]),
  banNganh(
    "ban-quang-cao-to-hiep-thong",
    "Ban Quảng Cáo tờ Hiệp Thông",
    "Bulletin Advertising Ministry",
    [{ name: { vi: "Chị Annie", en: "Ms. Annie" }, phone: "(214) 470-3509" }]
  ),
  banNganh("ban-thue-muon-hoi-truong", "Ban Thuê Mướn Hội Trường", "Hall Rental Ministry", [
    { name: { vi: "Chị Thu Thủy", en: "Mrs. Thu Thủy" }, phone: "(214) 403-7560" },
    { name: { vi: "Chị Bạch Phương", en: "Mrs. Bạch Phương" }, phone: "(469) 363-3650" },
    { name: { vi: "Chị Annie", en: "Ms. Annie" }, phone: "(214) 470-3509" },
  ]),
  banNganh("ban-trat-tu", "Ban Trật Tự", "Security Ministry", [
    { name: { vi: "Anh Hoàng", en: "Mr. Hoàng" }, phone: "(972) 948-3288" },
    { name: { vi: "Anh An", en: "Mr. An" }, phone: "(214) 404-0635" },
  ]),
  banNganh(
    "ban-xay-dung",
    "Ban Xây Dựng",
    "Building Committee",
    [{ name: { vi: "Anh Tuấn", en: "Mr. Tuấn" }, phone: "(214) 534-2126" }],
    [
      { src: xd1Img },
      {
        src: xd2Img,
        caption: {
          vi: "Anh Tuấn (trưởng ban) và Cha Dũng",
          en: "Mr. Tuấn (Chair) and Fr. Dũng",
        },
      },
    ],
    {
      vi: "Ban Xây Dựng, gồm các anh: anh Tuấn (trưởng ban), anh Thomas Thành, anh Xếp, anh Trung, anh Danh, anh Tiến, anh Đoan, đã miệt mài trong những năm qua để chuẩn bị cho công trình xây dựng.",
      en: "The Building Committee—Mr. Tuấn (Chair), Mr. Thomas Thành, Mr. Xếp, Mr. Trung, Mr. Danh, Mr. Tiến, and Mr. Đoan—has worked tirelessly over the years preparing for our parish construction.",
    }
  ),
  banNganh(
    "gia-dinh-chi-em-matta",
    "Gia Đình Chị Em Matta",
    "St. Martha Sisters",
    [{ name: { vi: "Chị Thuỷ", en: "Mrs. Thuỷ" }, phone: "(940) 395-9033" }],
    [{ src: mattaImg }]
  ),
  banNganh(
    "nhom-fiat",
    "Nhóm Fiat",
    "Fiat Group",
    [
      { name: { vi: "Chị Hiền", en: "Mrs. Hiền" }, phone: "(214) 536-7705" },
      { name: { vi: "Chị Mẫn", en: "Mrs. Mẫn" }, phone: "(469) 684-4683" },
    ],
    [{ src: fiatImg }]
  ),
  banNganh("nhom-thanh-giuse-tho", "Nhóm Thánh Giuse Thợ", "St. Joseph the Worker Group", [
    { name: { vi: "Anh Nam", en: "Mr. Nam" }, phone: "(214) 991-6863" },
  ]),
];

export const PARISH_COUNCIL_ITEMS: NestedGroupItem[] = [
  {
    slug: "ban-business-operations",
    category: "parish-council",
    name: { vi: "Ban Điều Hành Kinh Doanh", en: "Business Operations (BBO)" },
  },
  {
    slug: "capital-campaign-committee",
    category: "parish-council",
    name: { vi: "Ban Vận Động Xây Dựng", en: "Capital Campaign Committee (CCC)" },
  },
  {
    slug: "hoi-dong-muc-vu",
    category: "parish-council",
    name: { vi: "Hội Đồng Mục Vụ", en: "Pastoral Council" },
  },
  {
    slug: "hoi-dong-tai-chanh",
    category: "parish-council",
    name: { vi: "Hội Đồng Tài Chánh", en: "Finance Council" },
  },
  {
    slug: "hoi-dong-thuong-vu",
    category: "parish-council",
    name: { vi: "Hội Đồng Thường Vụ", en: "Executive Board" },
  },
];

export const CAC_KHOI_ITEMS: NestedGroupItem[] = [
  {
    slug: "khoi-phung-vu",
    category: "cac-khoi",
    name: { vi: "Khối Phụng Vụ", en: "Liturgy Division" },
  },
  {
    slug: "khoi-giao-duc",
    category: "cac-khoi",
    name: { vi: "Khối Giáo Dục", en: "Education Division" },
  },
  {
    slug: "doan-thanh-nien",
    category: "cac-khoi",
    name: { vi: "Đoàn Thanh Niên", en: "Youth Division" },
  },
  {
    slug: "khoi-hanh-dao",
    category: "cac-khoi",
    name: { vi: "Khối Hành Đạo", en: "Pastoral Action Division" },
  },
];

export const CA_DOAN_ITEMS: NestedGroupItem[] = [
  {
    slug: "ca-doan-phuc-sinh",
    category: "ca-doan",
    name: { vi: "Ca Đoàn Phục Sinh", en: "Resurrection Choir" },
  },
  {
    slug: "ca-doan-ngoi-loi",
    category: "ca-doan",
    name: { vi: "Ca Đoàn Ngôi Lời", en: "The Word Choir" },
  },
  {
    slug: "ca-doan-thanh-gia",
    category: "ca-doan",
    name: { vi: "Ca Đoàn Thánh Gia", en: "Holy Family Choir" },
  },
  {
    slug: "ca-doan-seraphim",
    category: "ca-doan",
    name: { vi: "Ca Đoàn Seraphim", en: "Seraphim Choir" },
  },
  {
    slug: "ca-doan-thanh-tam",
    category: "ca-doan",
    name: { vi: "Ca Đoàn Thánh Tâm", en: "Sacred Heart Choir" },
  },
];

export const MAU_DON_ITEMS: NestedGroupItem[] = [
  {
    slug: "don-gia-nhap-giao-xu",
    category: "mau-don",
    name: { vi: "Đơn Gia Nhập Giáo Xứ", en: "Parish Registration Form" },
  },
  {
    slug: "don-xin-phep-le-cuoi",
    category: "mau-don",
    name: { vi: "Đơn Xin Phép Lễ Cưới", en: "Wedding Request Form" },
  },
  {
    slug: "don-chuong-trinh-an-tang",
    category: "mau-don",
    name: { vi: "Đơn - Chương Trình Ân Tặng", en: "Benefactor Gift Program Form" },
  },
  {
    slug: "phieu-ghi-danh-lien-minh-thanh-tam",
    category: "mau-don",
    name: {
      vi: "Phiếu Ghi Danh Đoàn Liên Minh Thánh Tâm",
      en: "Sacred Heart League Registration Form",
    },
  },
  {
    slug: "member-info-change-address",
    category: "mau-don",
    name: {
      vi: "Cập Nhật Thông Tin / Đổi Địa Chỉ",
      en: "Member Info / Change of Address",
    },
  },
];

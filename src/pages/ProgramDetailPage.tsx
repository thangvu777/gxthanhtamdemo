import { Link, Navigate, useParams } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { ExternalLink, Phone, Sparkles } from "lucide-react";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import brickFormPdf from "@/resources/forms/Phieu_Bao_Tro_Vien_Gach_Cho_Nha_Chua.pdf";
import hoanThanhImg from "@/resources/images/parish/Chuong trinh hoan thanh.png";
import nenTtGif from "@/resources/images/parish/NenTT.gif";
import brickSampleGif from "@/resources/images/parish/Viengachsample.gif";
import zellGif from "@/resources/images/parish/zell.gif";
import type { LocalizedText } from "@/types/parish";
import { pickLang } from "@/types/parish";

export interface ParishProgramSection {
  heading?: LocalizedText;
  body: LocalizedText;
}

export interface ParishProgramDetail {
  slug: string;
  title: LocalizedText;
  subtitle?: LocalizedText;
  topImages?: { src: string; alt: LocalizedText }[];
  paragraphs: LocalizedText[];
  sections?: ParishProgramSection[];
  highlightQuote?: LocalizedText;
  waysToGive?: {
    heading: LocalizedText;
    paypalUrl?: string;
    zelleEmail?: string;
    checkPayableTo?: string;
    image?: { src: string; alt: LocalizedText };
  };
  contactsHeading?: LocalizedText;
  contacts?: { name: LocalizedText; phone?: string }[];
  closingParagraph?: LocalizedText;
  pdfForm?: { label: LocalizedText; url: string };
  externalLinks?: { label: LocalizedText; url: string }[];
  images?: { src: string; alt: LocalizedText }[];
}

export const PARISH_PROGRAMS: ParishProgramDetail[] = [
  {
    slug: "reserved-parking",
    title: {
      vi: "CHƯƠNG TRÌNH TRI ÂN – RESERVED PARKING",
      en: "APPRECIATION PROGRAM – RESERVED PARKING",
    },
    subtitle: {
      vi: "Chương Trình Tri Ân",
      en: "Appreciation Program",
    },
    paragraphs: [
      {
        vi: "Dành 3 chỗ đậu xe gần nhà thờ trong 1 năm cho 3 gia đình dâng cúng $20,000+.",
        en: "3 reserved parking spaces near the church for 1 year for 3 families contributing $20,000+.",
      },
    ],
    highlightQuote: {
      vi: "Có bảng ghi: “Reserved – Gia đình …” như dấu chỉ tri ân.",
      en: "Includes a plaque reading: “Reserved – Gia đình …” as a sign of appreciation.",
    },
  },
  {
    slug: "family-pledge-fund",
    title: {
      vi: "QUỸ GIA ĐÌNH CAM KẾT",
      en: "FAMILY PLEDGE FUND",
    },
    subtitle: {
      vi: "Quỹ Gia Đình Cam Kết",
      en: "Family Pledge Fund",
    },
    paragraphs: [
      {
        vi: "Mỗi gia đình vào tùy khả năng, hoặc đóng góp $3.30/ngày (trong vòng 5 năm) để giúp giáo xứ trả nợ cho công trình xây dựng Tân Thánh Đường.",
        en: "Each family contributes according to their means, or $3.30/day (over 5 years) to help the parish pay down the debt for the New Sanctuary construction.",
      },
      {
        vi: "Có thể đóng góp một lần hoặc nhiều lần.",
        en: "Contributions may be made in one lump sum or in multiple installments.",
      },
    ],
    highlightQuote: {
      vi: "Ủng Hộ: $6,000.00 / Gia Đình",
      en: "Suggested Pledge: $6,000.00 / Family",
    },
  },
  {
    slug: "vien-gach-vuon-duc-me",
    title: {
      vi: "VIÊN GẠCH CHO NHÀ CHÚA & VƯỜN ĐỨC MẸ",
      en: "A BRICK FOR GOD'S HOUSE & MARY'S GARDEN",
    },
    sections: [
      {
        heading: {
          vi: "VIÊN GẠCH CHO NHÀ CHÚA",
          en: "A BRICK FOR GOD'S HOUSE",
        },
        body: {
          vi: "Hai lối hành lang vào Nhà Thờ Mới sẽ dùng để khắc tên các Ân Nhân ủng hộ “Một Viên Gạch Cho Nhà Chúa”, như phần nào nhắc nhớ mọi người khi bước vào Nhà Thờ với tâm tình tri ân và cầu nguyện dành cho quý Ân Nhân xây dựng Ngôi Thánh Đường. Xin quý anh chị em trợ giúp Giáo Xứ ít là “Một Viên Gạch Cho Nhà Chúa.” Mỗi ‘viên gạch’ là $1,000.00 Mỹ kim. Phiếu bảo trợ ngay trước văn phòng Cha Xứ.",
          en: "The two walkways leading into the New Church will be engraved with the names of Benefactors who support “A Brick for God's House,” reminding everyone who enters the Church to pray with gratitude for the Benefactors who helped build our Sanctuary. Please support the Parish with at least “A Brick for God's House.” Each brick is $1,000.00 USD. Sponsorship forms are available in front of the Pastor's office.",
        },
      },
      {
        heading: {
          vi: "VIÊN GẠCH VƯỜN ĐỨC MẸ",
          en: "A BRICK FOR MARY'S GARDEN",
        },
        body: {
          vi: "Ghi khắc tên tại Vườn Cầu Nguyện Đức Mẹ – mỗi viên gạch là một lời cầu nguyện dâng lên Mẹ. Ủng Hộ: $1,000 / viên.",
          en: "Engrave your name at Our Lady's Prayer Garden – each brick is a prayer offered up to Our Mother. Donation: $1,000 / brick.",
        },
      },
    ],
    paragraphs: [
      {
        vi: "Xin vui lòng liên lạc để bảo trợ cho chương trình này:",
        en: "Please contact us to sponsor this program:",
      },
    ],
    contacts: [
      { name: { vi: "Chị Dung", en: "Ms. Dung" }, phone: "(972) 822-9062" },
      { name: { vi: "Cha Xứ Anthony", en: "Pastor Fr. Anthony" }, phone: "425-212-7144" },
    ],
    pdfForm: {
      label: {
        vi: "PHIẾU BẢO TRỢ - VIÊN GẠCH CHO NHÀ CHÚA (PDF)",
        en: "DONATION FORM - A BRICK FOR GOD'S HOUSE (PDF)",
      },
      url: brickFormPdf,
    },
    images: [
      {
        src: brickSampleGif,
        alt: {
          vi: "Mẫu Viên Gạch Cho Nhà Chúa",
          en: "Brick Sample for God's House",
        },
      },
    ],
  },
  {
    slug: "hoan-thanh-thanh-duong",
    title: {
      vi: "CHƯƠNG TRÌNH HOÀN THÀNH NGÔI THÁNH ĐƯỜNG",
      en: "SANCTUARY COMPLETION PROGRAM",
    },
    topImages: [
      {
        src: hoanThanhImg,
        alt: {
          vi: "Chương Trình Hoàn Thành Ngôi Thánh Đường",
          en: "Sanctuary Completion Program",
        },
      },
    ],
    paragraphs: [
      {
        vi: "Kính mời quý ông bà và anh chị em quảng đại chung tay hoàn trả khoản nợ xây dựng Tân Thánh Đường. Mỗi đóng góp là một dấu chỉ đức tin và tình yêu dành cho Nhà Chúa.",
        en: "We warmly invite all parishioners to generously join hands in paying down the construction debt of our New Sanctuary. Every contribution is a sign of faith and love for the House of God.",
      },
    ],
    highlightQuote: {
      vi: "“Mỗi đóng góp là một lời cầu nguyện – một dấu yêu thương – một chứng tích đức tin còn mãi.”",
      en: "“Every contribution is a prayer – a mark of love – an enduring testament of faith.”",
    },
    waysToGive: {
      heading: { vi: "Cách thức đóng góp:", en: "Ways to Give:" },
      paypalUrl: "https://www.paypal.com/fundraiser/charity/1599412",
      zelleEmail: "gxtt@thanhtamdallas.org",
      checkPayableTo: "The Sacred Heart of Jesus Catholic Church",
      image: {
        src: zellGif,
        alt: {
          vi: "Mã QR đóng góp qua Zelle",
          en: "Zelle QR Code",
        },
      },
    },
    contactsHeading: {
      vi: "Mọi thắc mắc xin liên lạc:",
      en: "For any questions, please contact:",
    },
    contacts: [
      { name: { vi: "Cha Xứ", en: "Pastor" } },
      { name: { vi: "Anh Trần Tế Long", en: "Mr. Trần Tế Long" }, phone: "(469) 682-7611" },
      { name: { vi: "Chị Dung Cecilia", en: "Ms. Dung Cecilia" }, phone: "(972) 822-9062" },
    ],
    closingParagraph: {
      vi: "Nguyện xin Chúa chúc lành và trả công bội hậu cho lòng quảng đại của quý ông bà và anh chị em.",
      en: "May God bless and abundantly reward the generosity of all parishioners.",
    },
    externalLinks: [
      {
        label: {
          vi: "PHIẾU TRỢ GIÚP GIÁO XỨ TRẢ NỢ TÂN THÁNH ĐƯỜNG",
          en: "NEW SANCTUARY DEBT REDUCTION PLEDGE FORM",
        },
        url: "http://thanhtam.dmhcg.org/data/Sites/1/Docs/UploadFiles/images/Phieu_trano.jpg",
      },
    ],
  },
  {
    slug: "candle-of-love",
    title: {
      vi: "NGỌN NẾN TÌNH YÊU",
      en: "CANDLE OF LOVE",
    },
    subtitle: {
      vi: "Ngọn Nến Tình Yêu",
      en: "Candle of Love",
    },
    paragraphs: [
      {
        vi: "Thắp sáng vĩnh viễn trước Thánh Tâm Chúa Giêsu, mang tên người hoặc gia đình bảo trợ – biểu tượng của lời cầu nguyện không ngừng.",
        en: "Perpetually lit before the Sacred Heart of Jesus, bearing the name of the sponsor or sponsoring family – a symbol of unceasing prayer.",
      },
    ],
    highlightQuote: {
      vi: "Ủng Hộ: $2,000 / ngọn",
      en: "Donation: $2,000 / candle",
    },
    images: [
      {
        src: nenTtGif,
        alt: {
          vi: "Ngọn Nến Tình Yêu",
          en: "Candle of Love",
        },
      },
    ],
  },
];

export function ProgramDetailPage() {
  const { slug } = useParams();
  const { t, i18n } = useTranslation();
  const lang = i18n.language;

  const program = PARISH_PROGRAMS.find((p) => p.slug === slug);
  if (!program) {
    return <Navigate to="/" replace />;
  }

  return (
    <div className="space-y-5">
      <Breadcrumb>
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink render={<Link to="/" />}>{t("nav.home")}</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>{pickLang(program.title, lang)}</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      <Card className="overflow-hidden pt-0">
        <CardHeader className="border-b-2 border-[var(--parish-gold)] bg-[var(--parish-bar-bg)] py-3 text-center text-stone-100">
          <CardTitle className="flex items-center justify-center gap-2 text-base font-bold tracking-wider uppercase sm:text-lg">
            <Sparkles className="size-4 text-[var(--parish-gold-light)]" />
            <span>{pickLang(program.title, lang)}</span>
          </CardTitle>
        </CardHeader>

        <CardContent className="space-y-5 bg-[var(--parish-ivory)] p-4 text-center sm:p-8">
          {program.subtitle && (
            <p className="text-xs font-semibold tracking-wider text-muted-foreground uppercase sm:text-sm">
              {pickLang(program.subtitle, lang)}
            </p>
          )}

          <div className="mx-auto max-w-xl space-y-4">
            {program.topImages?.map((img, idx) => (
              <figure
                key={idx}
                className="overflow-hidden rounded-lg border border-border bg-card shadow-xs"
              >
                <img
                  src={img.src}
                  alt={pickLang(img.alt, lang)}
                  className="block h-auto w-full object-cover"
                />
              </figure>
            ))}

            {program.sections?.map((sec, idx) => (
              <div key={idx} className="space-y-1.5 text-left">
                {sec.heading && (
                  <h2 className="text-sm font-bold tracking-wide text-primary uppercase sm:text-base">
                    {pickLang(sec.heading, lang)}
                  </h2>
                )}
                <p className="text-sm leading-relaxed text-foreground sm:text-base">
                  {pickLang(sec.body, lang)}
                </p>
              </div>
            ))}

            {program.paragraphs.map((p, idx) => (
              <p
                key={idx}
                className="text-base leading-relaxed font-medium text-foreground sm:text-lg"
              >
                {pickLang(p, lang)}
              </p>
            ))}

            {program.highlightQuote && (
              <blockquote className="rounded-lg border-l-4 border-[var(--parish-gold)] bg-card px-4 py-3 text-sm font-bold text-primary shadow-2xs sm:text-base">
                {pickLang(program.highlightQuote, lang)}
              </blockquote>
            )}

            {program.waysToGive && (
              <div className="space-y-3 rounded-lg border border-border bg-card p-4 text-left text-sm shadow-2xs sm:text-base">
                <h2 className="text-sm font-bold tracking-wide text-primary uppercase sm:text-base">
                  {pickLang(program.waysToGive.heading, lang)}
                </h2>
                <ul className="list-disc space-y-1.5 pl-5">
                  {program.waysToGive.paypalUrl && (
                    <li>
                      <span className="font-semibold">PayPal: </span>
                      <a
                        href={program.waysToGive.paypalUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="break-all text-primary underline hover:opacity-85"
                      >
                        {program.waysToGive.paypalUrl}
                      </a>
                    </li>
                  )}
                  {program.waysToGive.zelleEmail && (
                    <li>
                      <span className="font-semibold">Zelle: </span>
                      <span className="font-medium text-foreground">
                        {program.waysToGive.zelleEmail}
                      </span>
                    </li>
                  )}
                </ul>
                {program.waysToGive.image && (
                  <figure className="mx-auto max-w-[220px] overflow-hidden rounded-lg border border-border bg-white p-1.5 shadow-2xs">
                    <img
                      src={program.waysToGive.image.src}
                      alt={pickLang(program.waysToGive.image.alt, lang)}
                      className="block h-auto w-full object-contain"
                    />
                  </figure>
                )}
                {program.waysToGive.checkPayableTo && (
                  <p className="font-medium text-foreground">
                    <span className="font-bold">Check: </span>
                    {program.waysToGive.checkPayableTo}
                  </p>
                )}
              </div>
            )}

            {program.contacts && program.contacts.length > 0 && (
              <div className="space-y-2.5">
                {program.contactsHeading && (
                  <h2 className="text-sm font-bold tracking-wide text-primary uppercase sm:text-base">
                    {pickLang(program.contactsHeading, lang)}
                  </h2>
                )}
                <div className="flex flex-wrap justify-center gap-3">
                  {program.contacts.map((contact, idx) =>
                    contact.phone ? (
                      <Button
                        key={idx}
                        variant="outline"
                        className="min-h-11 gap-2 bg-card"
                        render={<a href={`tel:${contact.phone.replace(/\D/g, "")}`} />}
                      >
                        <Phone className="size-4 text-primary" />
                        <span>
                          {pickLang(contact.name, lang)}: {contact.phone}
                        </span>
                      </Button>
                    ) : (
                      <Button
                        key={idx}
                        variant="outline"
                        className="min-h-11 gap-2 bg-card"
                        render={<Link to="/lien-lac" />}
                      >
                        <Phone className="size-4 text-primary" />
                        <span>{pickLang(contact.name, lang)}</span>
                      </Button>
                    )
                  )}
                </div>
              </div>
            )}

            {program.closingParagraph && (
              <p className="text-sm leading-relaxed font-semibold text-primary italic sm:text-base">
                {pickLang(program.closingParagraph, lang)}
              </p>
            )}

            {program.externalLinks?.map((extLink, idx) => (
              <div key={idx} className="flex justify-center pt-1">
                <Button
                  className="min-h-11 gap-2"
                  render={<a href={extLink.url} target="_blank" rel="noreferrer" />}
                >
                  <ExternalLink className="size-4" />
                  <span>{pickLang(extLink.label, lang)}</span>
                </Button>
              </div>
            ))}

            {program.pdfForm && (
              <div className="flex justify-center pt-2">
                <Button
                  className="min-h-11 gap-2"
                  render={
                    <a href={program.pdfForm.url} target="_blank" rel="noreferrer" />
                  }
                >
                  <ExternalLink className="size-4" />
                  <span>{pickLang(program.pdfForm.label, lang)}</span>
                </Button>
              </div>
            )}

            {program.images?.map((img, idx) => (
              <figure
                key={idx}
                className="overflow-hidden rounded-lg border border-border bg-card shadow-xs"
              >
                <img
                  src={img.src}
                  alt={pickLang(img.alt, lang)}
                  className="block h-auto w-full object-cover"
                />
              </figure>
            ))}
          </div>

          <Separator className="mx-auto max-w-xl" />

          <div className="flex justify-center">
            <Button
              variant="outline"
              className="min-h-11 gap-2"
              render={<Link to="/lien-lac" />}
            >
              <Phone className="size-4 text-primary" />
              <span>{t("sections.parishOffice")}</span>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

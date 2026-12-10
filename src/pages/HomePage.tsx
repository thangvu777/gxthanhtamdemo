import { useState } from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import {
  BookOpen,
  Building2,
  ChevronRight,
  Church,
  CreditCard,
  ExternalLink,
  FileText,
  Flame,
  Gift,
  GraduationCap,
  Heart,
  HeartHandshake,
  Mail,
  MapPin,
  Music,
  Newspaper,
  ParkingSquare,
  PartyPopper,
  Phone,
  ShieldAlert,
  Sparkles,
  Users,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";
import { Separator } from "@/components/ui/separator";
import { Table, TableBody, TableCell, TableRow } from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  CAC_KHOI_ITEMS,
  CA_DOAN_ITEMS,
  MAU_DON_ITEMS,
  PARISH_COUNCIL_ITEMS,
} from "@/data/groupsData";
import {
  ANNOUNCEMENTS,
  CAMPAIGN_BANNERS,
  DAILY_READINGS,
  FEED_POSTS,
  MASS_SCHEDULE,
  SACRAMENTS,
  SAINTS_TODAY,
} from "@/data/parishData";
import {
  getClientDailyLiturgicalLinks,
  PARISH_EXTERNAL_LINKS,
} from "@/lib/liturgicalDate";
import cacChaBanner from "@/resources/images/parish/CacCha.jpg";
import { pickLang } from "@/types/parish";

const ITEMS_PER_PAGE = 2;

function SectionBarHeader({
  title,
  icon,
}: {
  title: string;
  icon?: React.ReactNode;
}) {
  return (
    <CardHeader className="border-b-2 border-[#c4922b] bg-linear-to-r from-[#6a1525] to-[#7d1b2d] px-4 py-2.5 text-white">
      <CardTitle className="flex items-center gap-2 text-xs font-bold tracking-wider uppercase sm:text-sm">
        <span className="text-[#f2d488]">{icon}</span>
        <span>{title}</span>
      </CardTitle>
    </CardHeader>
  );
}

function getCampaignIcon(theme: string) {
  switch (theme) {
    case "paypal":
      return <CreditCard className="size-4" />;
    case "christmas":
      return <Gift className="size-4" />;
    case "building":
      return <Building2 className="size-4" />;
    case "candle":
      return <Flame className="size-4" />;
    case "brick":
      return <Heart className="size-4" />;
    case "pledge":
      return <HeartHandshake className="size-4" />;
    case "parking":
      return <ParkingSquare className="size-4" />;
    case "venue":
      return <PartyPopper className="size-4" />;
    case "school":
      return <GraduationCap className="size-4" />;
    default:
      return <Sparkles className="size-4" />;
  }
}

export function HomePage() {
  const { t, i18n } = useTranslation();
  const lang = i18n.language;
  const [bulletinPage, setBulletinPage] = useState(1);

  const dailyLinks = getClientDailyLiturgicalLinks();
  const formattedToday = lang.startsWith("en")
    ? dailyLinks.enFormattedDate
    : dailyLinks.viFormattedDate;

  const getReadingExternalUrl = (readingId: string) => {
    if (lang.startsWith("en") && readingId !== "reflection") {
      return dailyLinks.usccbEnUrl;
    }
    if (readingId === "reading-1") return dailyLinks.baiDocUrl;
    if (readingId === "gospel") return dailyLinks.phucAmUrl;
    return dailyLinks.suyNiemUrl;
  };

  const bulletins = FEED_POSTS.filter((p) => p.section === "bulletin");
  const totalBulletinPages = Math.ceil(bulletins.length / ITEMS_PER_PAGE);
  const pagedBulletins = bulletins.slice(
    (bulletinPage - 1) * ITEMS_PER_PAGE,
    bulletinPage * ITEMS_PER_PAGE
  );

  const parishNews = FEED_POSTS.filter((p) => p.section === "parish-news");
  const churchNews = FEED_POSTS.filter((p) => p.section === "church-news");
  const contributions = FEED_POSTS.filter((p) => p.section === "contributions");
  const marriagePosts = FEED_POSTS.filter((p) => p.section === "marriage");
  const divineMercyPosts = FEED_POSTS.filter((p) => p.section === "divine-mercy");

  return (
    <div className="space-y-4 sm:space-y-5">
      {/* Main Page Clergy Splash Banner + Classic Scripture Strip */}
      <div className="overflow-hidden rounded-xl border border-border bg-card shadow-sm">
        <img
          src={cacChaBanner}
          alt={
            lang.startsWith("en")
              ? "Bishop and Priests at Sacred Heart of Jesus Christ Parish"
              : "Đức Giám Mục và Quý Cha tại Giáo Xứ Thánh Tâm Chúa Giêsu"
          }
          className="block h-auto w-full object-cover"
        />
        <div className="border-t border-[#c4922b]/40 bg-[var(--parish-ivory)] px-4 py-3 text-center">
          <p className="font-editorial text-sm font-semibold italic text-[var(--parish-crimson)] sm:text-base">
            {t("parish.scriptureQuote")}{" "}
            <span className="not-italic text-xs font-bold sm:text-sm">
              {t("parish.scriptureRef")}
            </span>
          </p>
        </div>
      </div>

      {/* Main 3-Column Parish Layout */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12 lg:items-start">
        {/* LEFT COLUMN */}
        <aside className="order-2 space-y-5 lg:order-1 lg:col-span-3">
          {/* TIN MỪNG HÔM NAY */}
          <Card className="overflow-hidden pt-0">
            <SectionBarHeader
              title={t("sections.dailyGospel")}
              icon={<BookOpen className="size-4" />}
            />
            <CardContent className="space-y-3 pt-4">
              <p className="text-xs font-bold text-primary">{formattedToday}</p>
              <div className="flex flex-col gap-1">
                {DAILY_READINGS.map((reading) => {
                  const externalUrl = getReadingExternalUrl(reading.id);
                  return (
                    <Button
                      key={reading.id}
                      variant="ghost"
                      className="min-h-11 justify-between px-2.5 text-left text-xs font-semibold text-primary hover:bg-secondary"
                      render={<a href={externalUrl} target="_blank" rel="noreferrer" />}
                    >
                      <span>{pickLang(reading.title, lang)}</span>
                      <ExternalLink className="size-3.5 shrink-0 opacity-70" />
                    </Button>
                  );
                })}
              </div>

              <Separator />

              <div className="space-y-1">
                <p className="mb-1 text-[11px] font-bold tracking-wide text-muted-foreground uppercase">
                  {t("sections.saintsToday")}
                </p>
                {SAINTS_TODAY.map((saint, index) => {
                  const saintUrl =
                    index === 0 ? dailyLinks.saintPrimaryUrl : dailyLinks.saintSecondaryUrl;
                  return (
                    <Button
                      key={saint.id}
                      variant="ghost"
                      className="min-h-11 w-full justify-between rounded-md bg-[var(--parish-ivory)] px-2.5 text-left text-xs font-semibold hover:bg-accent"
                      render={<a href={saintUrl} target="_blank" rel="noreferrer" />}
                    >
                      <span>{pickLang(saint.name, lang)}</span>
                      <ExternalLink className="size-3.5 shrink-0 text-primary" />
                    </Button>
                  );
                })}
              </div>
            </CardContent>
          </Card>

          {/* THÁNH LỄ - MASS SCHEDULE */}
          <Card id="mass-schedule" className="scroll-mt-20 overflow-hidden pt-0">
            <SectionBarHeader
              title={t("sections.massSchedule")}
              icon={<Church className="size-4" />}
            />
            <CardContent className="space-y-3 pt-4">
              <Table>
                <TableBody>
                  {MASS_SCHEDULE.map((group) => (
                    <TableRow key={group.id}>
                      <TableCell className="px-0 py-2.5 align-top">
                        <div className="text-xs font-bold text-primary">
                          {pickLang(group.day, lang)}
                        </div>
                        <div className="mt-1 flex flex-wrap gap-1.5">
                          {group.times.map((slot, idx) => (
                            <Badge
                              key={`${group.id}-${idx}`}
                              variant={slot.note ? "secondary" : "outline"}
                              className="text-[11px] font-semibold"
                            >
                              {slot.time}
                              {slot.note ? ` • ${pickLang(slot.note, lang)}` : ""}
                            </Badge>
                          ))}
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>

              <Separator />

              <div className="space-y-2.5">
                {SACRAMENTS.map((item) => (
                  <div key={item.id} className="rounded-md border border-border/70 p-2.5">
                    <div className="text-xs font-bold text-primary">
                      {pickLang(item.name, lang)}
                    </div>
                    <p className="mt-0.5 text-xs text-muted-foreground">
                      {pickLang(item.detail, lang)}
                    </p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* VĂN PHÒNG GIÁO XỨ */}
          <Card className="overflow-hidden pt-0">
            <SectionBarHeader
              title={t("sections.parishOffice")}
              icon={<Phone className="size-4" />}
            />
            <CardContent className="space-y-2.5 pt-4 text-xs">
              <div>
                <div className="text-[11px] font-semibold text-muted-foreground uppercase">
                  {t("parish.pastorLabel")}
                </div>
                <div className="font-bold text-foreground">{t("parish.pastorName")}</div>
              </div>
              <Separator />
              <div className="flex flex-col gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  className="min-h-11 justify-start gap-2 text-xs"
                  render={<a href="tel:9724463461" />}
                >
                  <Phone className="size-3.5 text-primary" />
                  <span>
                    {t("sections.officePhoneLabel")}: {t("parish.phone")}
                  </span>
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  className="min-h-11 justify-start gap-2 border-[#6a1525]/30 text-xs text-primary hover:bg-secondary"
                  render={<a href="tel:4252127144" />}
                >
                  <ShieldAlert className="size-3.5" />
                  <span>
                    {t("sections.emergencyPhoneLabel")}: {t("parish.emergency")}
                  </span>
                </Button>
                <div className="flex items-center gap-2 px-1 text-muted-foreground">
                  <MapPin className="size-3.5 shrink-0" />
                  <span>{t("parish.address")}</span>
                </div>
                <div className="flex items-center gap-2 px-1 text-muted-foreground">
                  <Mail className="size-3.5 shrink-0" />
                  <span>{t("parish.email")}</span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* PARISH COUNCIL, CÁC KHỐI, CA ĐOÀN, MẪU ĐƠN */}
          {[
            {
              title: t("sections.parishCouncil"),
              icon: <Users className="size-4" />,
              items: PARISH_COUNCIL_ITEMS,
              base: "/parish-council",
            },
            {
              title: t("sections.cacKhoi"),
              icon: <HeartHandshake className="size-4" />,
              items: CAC_KHOI_ITEMS,
              base: "/cac-khoi",
            },
            {
              title: t("sections.caDoan"),
              icon: <Music className="size-4" />,
              items: CA_DOAN_ITEMS,
              base: "/ca-doan",
            },
            {
              title: t("sections.mauDon"),
              icon: <FileText className="size-4" />,
              items: MAU_DON_ITEMS,
              base: "/mau-don",
            },
          ].map((group) => (
            <Card key={group.base} className="overflow-hidden pt-0">
              <SectionBarHeader title={group.title} icon={group.icon} />
              <CardContent className="flex flex-col gap-1 pt-3">
                {group.items.map((item) => (
                  <Button
                    key={item.slug}
                    variant="ghost"
                    className="min-h-11 h-auto justify-between px-2.5 py-2 text-left text-xs font-medium hover:bg-secondary"
                    render={<Link to={`${group.base}/${item.slug}`} />}
                  >
                    <span className="line-clamp-2">{pickLang(item.name, lang)}</span>
                    <ChevronRight className="size-3.5 shrink-0 text-muted-foreground" />
                  </Button>
                ))}
              </CardContent>
            </Card>
          ))}
        </aside>

        {/* CENTER COLUMN */}
        <div className="order-1 space-y-5 lg:order-2 lg:col-span-6">
          {/* THÔNG BÁO */}
          <Card className="overflow-hidden pt-0">
            <SectionBarHeader
              title={t("sections.announcements")}
              icon={<Sparkles className="size-4" />}
            />
            <CardContent className="space-y-3 pt-4">
              {ANNOUNCEMENTS.map((item) => {
                const bannerStyles =
                  item.highlightTone === "advent"
                    ? "border-[#c4922b]/70 bg-linear-to-br from-[#480c17] via-[#6a1525] to-[#320810] text-white"
                    : item.highlightTone === "pope"
                      ? "border-[#c4922b]/40 bg-[var(--parish-ivory)] text-foreground"
                      : "border-border bg-card text-foreground";

                const badgeClass =
                  item.highlightTone === "advent"
                    ? "bg-[#e8c56e] text-[#3a0a13] hover:bg-[#e8c56e]"
                    : item.highlightTone === "sacrament"
                      ? "bg-[#2e5e46] text-white hover:bg-[#2e5e46]"
                      : "";

                return (
                  <Card key={item.id} className={`overflow-hidden border shadow-xs ${bannerStyles}`}>
                    <CardHeader className="py-4">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <Badge
                          variant={item.highlightTone === "advent" ? "secondary" : "default"}
                          className={badgeClass}
                        >
                          {pickLang(item.tag, lang)}
                        </Badge>
                        <span
                          className={`text-[11px] font-semibold ${
                            item.highlightTone === "advent"
                              ? "text-[#f2d488]"
                              : "text-muted-foreground"
                          }`}
                        >
                          {pickLang(item.dateRange, lang)}
                        </span>
                      </div>
                      <CardTitle className="mt-1.5 text-base font-bold sm:text-lg">
                        {pickLang(item.title, lang)}
                      </CardTitle>
                    </CardHeader>
                  </Card>
                );
              })}
            </CardContent>
          </Card>

          {/* BẢN TIN MỤC VỤ */}
          <Card className="overflow-hidden pt-0">
            <SectionBarHeader
              title={t("sections.bulletin")}
              icon={<Newspaper className="size-4" />}
            />
            <CardContent className="space-y-3 pt-4">
              <div className="space-y-2">
                {pagedBulletins.map((post) => (
                  <div
                    key={post.id}
                    className="flex items-center justify-between gap-2 rounded-lg border border-border p-3"
                  >
                    <div>
                      <div className="text-[11px] text-muted-foreground">{post.date}</div>
                      <h3 className="text-sm font-bold text-primary">
                        {pickLang(post.title, lang)}
                      </h3>
                    </div>
                  </div>
                ))}
              </div>

              <Pagination>
                <PaginationContent>
                  <PaginationItem>
                    <PaginationPrevious
                      href="#bulletin-prev"
                      onClick={(e) => {
                        e.preventDefault();
                        setBulletinPage((p) => Math.max(1, p - 1));
                      }}
                    />
                  </PaginationItem>
                  {Array.from({ length: totalBulletinPages }, (_, i) => i + 1).map((page) => (
                    <PaginationItem key={page}>
                      <PaginationLink
                        href={`#bulletin-${page}`}
                        isActive={page === bulletinPage}
                        onClick={(e) => {
                          e.preventDefault();
                          setBulletinPage(page);
                        }}
                      >
                        {page}
                      </PaginationLink>
                    </PaginationItem>
                  ))}
                  <PaginationItem>
                    <PaginationNext
                      href="#bulletin-next"
                      onClick={(e) => {
                        e.preventDefault();
                        setBulletinPage((p) => Math.min(totalBulletinPages, p + 1));
                      }}
                    />
                  </PaginationItem>
                </PaginationContent>
              </Pagination>
            </CardContent>
          </Card>

          {/* TIN GIÁO XỨ, TIN GIÁO HỘI, ĐÓNG GÓP */}
          <Card className="overflow-hidden pt-0">
            <SectionBarHeader
              title={`${t("sections.parishNews")} • ${t("sections.churchNews")}`}
              icon={<Newspaper className="size-4" />}
            />
            <CardContent className="pt-4">
              <Tabs defaultValue="parish-news" className="w-full">
                <TabsList className="grid h-auto w-full grid-cols-3 gap-1 p-1">
                  <TabsTrigger value="parish-news" className="min-h-10 text-xs whitespace-normal">
                    {t("sections.parishNews")}
                  </TabsTrigger>
                  <TabsTrigger value="church-news" className="min-h-10 text-xs whitespace-normal">
                    {t("sections.churchNews")}
                  </TabsTrigger>
                  <TabsTrigger value="contributions" className="min-h-10 text-xs whitespace-normal">
                    {t("sections.contributions")}
                  </TabsTrigger>
                </TabsList>

                {[
                  { key: "parish-news", list: parishNews },
                  { key: "church-news", list: churchNews },
                  { key: "contributions", list: contributions },
                ].map((tab) => (
                  <TabsContent key={tab.key} value={tab.key} className="mt-3 space-y-2">
                    {tab.list.map((post) => (
                      <div key={post.id} className="rounded-lg border border-border p-3">
                        <div className="text-[11px] text-muted-foreground">{post.date}</div>
                        <h4 className="text-sm font-bold text-foreground">
                          {pickLang(post.title, lang)}
                        </h4>
                      </div>
                    ))}
                  </TabsContent>
                ))}
              </Tabs>
            </CardContent>
          </Card>

          {/* HÔN PHỐI & HỘI LÒNG CHÚA THƯƠNG XÓT */}
          <div className="grid gap-4 sm:grid-cols-2">
            <Card className="overflow-hidden pt-0">
              <SectionBarHeader title={t("sections.marriageGuide")} />
              <CardContent className="space-y-2 pt-3">
                {marriagePosts.map((post) => (
                  <div key={post.id} className="space-y-2">
                    <h4 className="text-sm font-bold text-primary">
                      {pickLang(post.title, lang)}
                    </h4>
                    <Button
                      size="sm"
                      variant="outline"
                      className="min-h-10"
                      render={<Link to="/mau-don/don-xin-phep-le-cuoi" />}
                    >
                      {t("common.readMore")}
                    </Button>
                  </div>
                ))}
              </CardContent>
            </Card>

            <Card className="overflow-hidden pt-0">
              <SectionBarHeader title={t("sections.divineMercy")} />
              <CardContent className="space-y-2 pt-3">
                {divineMercyPosts.map((post) => (
                  <div key={post.id} className="space-y-2">
                    <h4 className="text-sm font-bold text-primary">
                      {pickLang(post.title, lang)}
                    </h4>
                    <Button
                      size="sm"
                      variant="outline"
                      className="min-h-10"
                      render={<Link to="/hoi-doan/hoi-long-chua-thuong-xot" />}
                    >
                      {t("common.readMore")}
                    </Button>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        </div>

        {/* RIGHT COLUMN: Dual PayPal Donate Online & Parish Programs */}
        <aside className="order-3 space-y-4 lg:col-span-3">
          {/* DONATE ONLINE (Two Equally Prominent PayPal Options) */}
          <Card id="donate-online" className="scroll-mt-20 overflow-hidden border-[#c4922b] pt-0">
            <SectionBarHeader
              title={t("sections.donateOnline")}
              icon={<CreditCard className="size-4" />}
            />
            <CardContent className="grid gap-3 bg-[var(--parish-ivory)] pt-4">
              {/* Option 1: PayPal Giving Fund (Charity) */}
              <Button
                variant="outline"
                className="min-h-32 h-auto w-full flex-col items-stretch justify-between gap-3 rounded-xl border-[#c4922b]/70 bg-card p-4 text-left whitespace-normal shadow-xs hover:border-primary hover:bg-card hover:shadow-md"
                render={
                  <a
                    href={PARISH_EXTERNAL_LINKS.paypalCharity}
                    target="_blank"
                    rel="noreferrer"
                  />
                }
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="flex size-9 items-center justify-center rounded-lg bg-[#2e5e46]/10 text-[#2e5e46]">
                    <HeartHandshake className="size-4" />
                  </div>
                  <Badge variant="secondary" className="text-[10px] font-bold uppercase">
                    {lang.startsWith("en") ? "Charity" : "Quỹ Từ Thiện"}
                  </Badge>
                </div>
                <div className="space-y-0.5">
                  <div className="text-sm font-bold text-primary">
                    {lang.startsWith("en")
                      ? "PayPal Giving Fund"
                      : "Quỹ Từ Thiện PayPal"}
                  </div>
                  <div className="text-xs text-muted-foreground">
                    {lang.startsWith("en")
                      ? "Parish charitable giving"
                      : "Đóng góp bác ái giáo xứ"}
                  </div>
                </div>
                <div className="flex w-full items-center justify-center gap-1.5 rounded-lg bg-primary px-3 py-2 text-xs font-semibold text-primary-foreground">
                  <CreditCard className="size-3.5 text-[#f2d488]" />
                  <span>{lang.startsWith("en") ? "Donate via PayPal" : "Dâng Hiến Qua PayPal"}</span>
                  <ExternalLink className="size-3.5 opacity-80" />
                </div>
              </Button>

              {/* Option 2: Capital Campaign — Sacred Heart of Jesus Parish */}
              <Button
                variant="outline"
                title="Capital Campaign"
                className="min-h-32 h-auto w-full flex-col items-stretch justify-between gap-3 rounded-xl border-[#c4922b]/70 bg-card p-4 text-left whitespace-normal shadow-xs hover:border-primary hover:bg-card hover:shadow-md"
                render={
                  <a
                    href={PARISH_EXTERNAL_LINKS.paypalCapitalCampaign}
                    target="_blank"
                    rel="noreferrer"
                  />
                }
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="flex size-9 items-center justify-center rounded-lg bg-primary/10 text-primary">
                    <Building2 className="size-4" />
                  </div>
                  <Badge className="bg-primary text-[10px] font-bold uppercase text-primary-foreground">
                    {lang.startsWith("en") ? "Capital Campaign" : "Quỹ Xây Dựng"}
                  </Badge>
                </div>
                <div className="space-y-0.5">
                  <div className="text-sm font-bold text-primary">
                    {lang.startsWith("en")
                      ? "Sacred Heart of Jesus Parish"
                      : "Giáo Xứ Thánh Tâm Chúa Giêsu"}
                  </div>
                  <div className="text-xs text-muted-foreground">
                    {lang.startsWith("en")
                      ? "Capital Campaign Fund"
                      : "Quỹ Kiến Thiết Thánh Đường"}
                  </div>
                </div>
                <div className="flex w-full items-center justify-center gap-1.5 rounded-lg border border-[#c4922b] bg-[#6a1525] px-3 py-2 text-xs font-semibold text-[#f2d488]">
                  <CreditCard className="size-3.5" />
                  <span>{lang.startsWith("en") ? "Donate via PayPal" : "Dâng Hiến Qua PayPal"}</span>
                  <ExternalLink className="size-3.5 opacity-80" />
                </div>
              </Button>
            </CardContent>
          </Card>

          {CAMPAIGN_BANNERS.filter((c) => c.theme !== "paypal").map((campaign) => {
            const linkedRoute =
              campaign.slug === "celebration-venue"
                ? "/ban-nganh/ban-thue-muon-hoi-truong"
                : campaign.slug === "parish-school"
                  ? "/cac-khoi/khoi-giao-duc"
                  : null;

            return (
              <Card
                key={campaign.slug}
                className="overflow-hidden border-border bg-card transition-shadow hover:shadow-md"
              >
                <CardHeader className="pb-3">
                  <div className="flex items-center gap-2">
                    <div className="flex size-8 items-center justify-center rounded-lg bg-primary/10 text-primary">
                      {getCampaignIcon(campaign.theme)}
                    </div>
                  </div>
                  <CardTitle className="mt-2 text-sm font-bold text-primary">
                    {pickLang(campaign.title, lang)}
                  </CardTitle>
                  {campaign.subtitle && (
                    <CardDescription className="text-xs">
                      {pickLang(campaign.subtitle, lang)}
                    </CardDescription>
                  )}
                </CardHeader>
                {linkedRoute && (
                  <CardContent className="pt-0">
                    <Button
                      variant="outline"
                      size="sm"
                      className="min-h-11 w-full justify-between text-xs font-semibold"
                      render={<Link to={linkedRoute} />}
                    >
                      <span>{t("common.readMore")}</span>
                      <ChevronRight className="size-4" />
                    </Button>
                  </CardContent>
                )}
              </Card>
            );
          })}
        </aside>
      </div>
    </div>
  );
}

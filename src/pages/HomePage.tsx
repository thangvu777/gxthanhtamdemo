import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import {
  BookOpen,
  ChevronRight,
  Church,
  CreditCard,
  ExternalLink,
  FileText,
  HeartHandshake,
  Lock,
  Mail,
  MapPin,
  Music,
  Newspaper,
  Phone,
  Printer,
  ShieldAlert,
  Sparkles,
  Users,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Table, TableBody, TableCell, TableRow } from "@/components/ui/table";
import { CONTRIBUTION_WEEKS } from "@/data/contributionsData";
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
import chungtayPdf from "@/resources/forms/Chungtay.pdf";
import cacChaBanner from "@/resources/images/parish/CacCha.jpg";
import nqLctxImg from "@/resources/images/parish/NQ_LCTX.jpg";
import { pickLang } from "@/types/parish";

const HOME_BULLETIN_LIMIT = 4;

function PayPalWordmark() {
  return (
    <span className="inline-flex items-center gap-1 font-sans text-sm font-extrabold tracking-tight">
      <svg viewBox="0 0 24 24" className="size-3.5 shrink-0" aria-hidden="true">
        <path
          fill="#003087"
          d="M7.076 21.337H2.47a.641.641 0 0 1-.633-.74L4.944 3.72a.767.767 0 0 1 .757-.652h6.893c2.307 0 4.04.588 5.012 1.701.894 1.023 1.158 2.411.787 4.124-.014.066-.03.133-.046.2-.538 2.523-2.164 4.217-4.835 5.035-.93.285-1.994.429-3.164.429H8.85a.768.768 0 0 0-.758.652l-.858 5.442a.641.641 0 0 1-.633.54h-.01l.485.146Z"
        />
        <path
          fill="#0079C1"
          d="M19.295 7.977c-.022.142-.048.286-.078.431-.785 3.68-3.449 5.545-7.921 5.545H9.67a.962.962 0 0 0-.95.814l-.99 6.277a.51.51 0 0 0 .504.59h3.533a.84.84 0 0 0 .83-.71l.034-.176.658-4.17.042-.23a.84.84 0 0 1 .83-.71h.523c3.385 0 6.034-1.375 6.809-5.35.324-1.664.156-3.053-.702-4.027a3.22 3.22 0 0 0-.496-.384Z"
        />
      </svg>
      <span>
        <span className="text-[#003087]">Pay</span>
        <span className="text-[#0079C1]">Pal</span>
      </span>
    </span>
  );
}

function SectionBarHeader({
  title,
  icon,
}: {
  title: string;
  icon?: React.ReactNode;
}) {
  return (
    <CardHeader className="border-b-2 border-[var(--parish-gold)] bg-[var(--parish-bar-bg)] px-4 py-2.5 text-stone-100">
      <CardTitle className="flex items-center gap-2 text-xs font-bold tracking-wider uppercase sm:text-sm">
        <span className="text-[var(--parish-gold-light)]">{icon}</span>
        <span>{title}</span>
      </CardTitle>
    </CardHeader>
  );
}

export function HomePage() {
  const { t, i18n } = useTranslation();
  const lang = i18n.language;

  const dailyLinks = getClientDailyLiturgicalLinks();
  const formattedToday = lang.startsWith("en")
    ? dailyLinks.enFormattedDate
    : dailyLinks.viFormattedDate;

  const getReadingExternalUrl = (readingId: string) => {
    if (lang.startsWith("en")) {
      if (readingId === "reflection") {
        return PARISH_EXTERNAL_LINKS.dailyReflectionEn;
      }
      if (readingId === "gospel") {
        return `${dailyLinks.usccbEnUrl}#:~:text=Gospel`;
      }
      return dailyLinks.usccbEnUrl;
    }
    if (readingId === "reading-1") return dailyLinks.baiDocUrl;
    if (readingId === "gospel") return dailyLinks.phucAmUrl;
    return dailyLinks.suyNiemUrl;
  };

  const bulletins = FEED_POSTS.filter((p) => p.section === "bulletin");
  const recentBulletins = bulletins.slice(0, HOME_BULLETIN_LIMIT);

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
        <div className="border-t border-[var(--parish-gold)]/40 bg-[var(--parish-ivory)] px-4 py-3 text-center">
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
                  className="min-h-11 justify-start gap-2 border-primary/30 text-xs text-primary hover:bg-secondary"
                  render={<a href="tel:4252127144" />}
                >
                  <ShieldAlert className="size-3.5" />
                  <span>
                    {t("sections.emergencyPhoneLabel")}: {t("parish.emergency")}
                  </span>
                </Button>
                <div className="flex items-center gap-2 px-1 text-muted-foreground">
                  <Printer className="size-3.5 shrink-0" />
                  <span>
                    {t("sections.faxLabel")}: {t("parish.fax")}
                  </span>
                </div>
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
                    className="min-h-11 h-auto justify-between px-2.5 py-2 text-left text-xs font-medium whitespace-normal hover:bg-secondary"
                    render={<Link to={`${group.base}/${item.slug}`} />}
                  >
                    <span>{pickLang(item.name, lang)}</span>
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
            <CardContent className="space-y-4 pt-4">
              {ANNOUNCEMENTS.map((item) => (
                <figure
                  key={item.id}
                  className="overflow-hidden rounded-xl border border-border bg-card shadow-xs"
                >
                  <img
                    src={item.image}
                    alt={pickLang(item.title, lang)}
                    className="block h-auto w-full object-cover"
                  />
                  {lang.startsWith("en") && (
                    <figcaption className="flex flex-wrap items-center justify-between gap-2 border-t border-border bg-[var(--parish-ivory)] px-3.5 py-2.5 text-xs">
                      <span className="font-bold text-primary">
                        {pickLang(item.title, lang)}
                      </span>
                      <span className="text-muted-foreground">
                        {pickLang(item.dateRange, lang)}
                      </span>
                    </figcaption>
                  )}
                </figure>
              ))}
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
                {recentBulletins.map((post) =>
                  post.url ? (
                    <a
                      key={post.id}
                      href={post.url}
                      target="_blank"
                      rel="noreferrer"
                      className="flex min-h-11 items-center justify-between gap-3 rounded-lg border border-border p-3 transition-colors hover:border-primary/40 hover:bg-accent/50"
                    >
                      <div>
                        <div className="text-[11px] text-muted-foreground">{post.date}</div>
                        <h3 className="text-sm font-bold text-primary">
                          {pickLang(post.title, lang)}
                        </h3>
                      </div>
                      <ExternalLink className="size-4 shrink-0 text-primary" />
                    </a>
                  ) : (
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
                  )
                )}
              </div>

              {bulletins.length > HOME_BULLETIN_LIMIT && (
                <Button
                  variant="outline"
                  className="min-h-11 w-full justify-center gap-1.5 text-xs font-bold text-primary"
                  render={<Link to="/ban-tin-muc-vu" />}
                >
                  <span>{t("common.showMore")}</span>
                  <ChevronRight className="size-4" />
                </Button>
              )}
            </CardContent>
          </Card>

          {/* DANH SÁCH ĐÓNG GÓP */}
          <Card className="overflow-hidden pt-0">
            <SectionBarHeader
              title={t("sections.contributions")}
              icon={<HeartHandshake className="size-4" />}
            />
            <CardContent className="space-y-3 pt-4">
              <div className="space-y-2">
                {CONTRIBUTION_WEEKS.slice(0, 4).map((week) => (
                  <Link
                    key={week.slug}
                    to={`/danh-sach-dong-gop/${week.slug}`}
                    className="flex min-h-11 items-center justify-between gap-2 rounded-lg border border-border p-3 transition-colors hover:border-primary/40 hover:bg-accent/50"
                  >
                    <div>
                      <div className="text-[11px] text-muted-foreground">{week.date}</div>
                      <h4 className="text-sm font-bold text-primary">
                        {pickLang(week.title, lang)}
                      </h4>
                    </div>
                    <div className="flex shrink-0 items-center gap-2">
                      <Badge variant="outline" className="text-xs font-semibold">
                        {week.totalAmount}
                      </Badge>
                      <ChevronRight className="size-4 text-primary" />
                    </div>
                  </Link>
                ))}
              </div>
              <Button
                variant="outline"
                className="min-h-11 w-full justify-center gap-1.5 text-xs font-bold text-primary"
                render={<Link to="/danh-sach-dong-gop" />}
              >
                <span>{t("common.showMore")}</span>
                <ChevronRight className="size-4" />
              </Button>
            </CardContent>
          </Card>

          {/* HÔN PHỐI & HỘI LÒNG CHÚA THƯƠNG XÓT */}
          <div className="grid gap-4 sm:grid-cols-2">
            <Card className="overflow-hidden pt-0">
              <SectionBarHeader title={t("sections.marriageGuide")} />
              <CardContent className="space-y-2.5 pt-3">
                {marriagePosts.map((post) => (
                  <Button
                    key={post.id}
                    size="sm"
                    variant="outline"
                    className="min-h-11 h-auto w-full justify-between gap-2 py-2.5 text-left text-xs font-bold whitespace-normal text-primary"
                    render={
                      post.url ? (
                        <a href={post.url} target="_blank" rel="noreferrer" />
                      ) : (
                        <Link to="/lien-lac" />
                      )
                    }
                  >
                    <span className="flex items-center gap-2">
                      <FileText className="size-4 shrink-0" />
                      <span>{pickLang(post.title, lang)}</span>
                    </span>
                    <ExternalLink className="size-3.5 shrink-0" />
                  </Button>
                ))}
              </CardContent>
            </Card>

            <Card className="overflow-hidden pt-0">
              <SectionBarHeader title={t("sections.divineMercy")} />
              <CardContent className="space-y-3 pt-3">
                <Link
                  to="/hoi-doan/hoi-long-chua-thuong-xot"
                  className="block overflow-hidden rounded-lg border border-border bg-card shadow-2xs transition-opacity hover:opacity-95"
                >
                  <img
                    src={nqLctxImg}
                    alt={t("sections.divineMercy")}
                    className="block h-auto w-full object-cover"
                  />
                </Link>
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

        {/* RIGHT COLUMN: Compact Donate Online + 8 Right Tiles (Aligned to Original Layout) */}
        <aside className="order-3 space-y-3 lg:col-span-3">
          {/* DONATE ONLINE */}
          <Card id="donate-online" className="scroll-mt-20 overflow-hidden border-[var(--parish-gold)]/70 pt-0">
            <SectionBarHeader
              title={t("sections.donateOnline")}
              icon={<CreditCard className="size-4" />}
            />
            <CardContent className="space-y-2.5 bg-[var(--parish-ivory)] p-3">
              {/* Top Pill: Parish / Charity — PayPal */}
              <Button
                variant="outline"
                className="min-h-11 w-full justify-between rounded-full border-[var(--parish-gold)] bg-card px-4 py-2 text-xs font-bold shadow-2xs transition-all hover:border-primary hover:bg-card hover:shadow-sm"
                render={
                  <a
                    href={PARISH_EXTERNAL_LINKS.paypalCharity}
                    target="_blank"
                    rel="noreferrer"
                  />
                }
              >
                <span className="flex items-center gap-2">
                  <PayPalWordmark />
                  <Badge
                    variant="secondary"
                    className="bg-[var(--parish-ivory)] px-2 py-0 text-[10px] font-bold text-primary"
                  >
                    {lang.startsWith("en") ? "Parish / Charity" : "Giáo Xứ / Từ Thiện"}
                  </Badge>
                </span>
                <ExternalLink className="size-3.5 shrink-0 text-muted-foreground" />
              </Button>

              {/* Second Pill: Capital Campaign — PayPal */}
              <form
                action={PARISH_EXTERNAL_LINKS.paypalCapitalCampaign}
                method="post"
                target="_blank"
              >
                <input type="hidden" name="cmd" value="_s-xclick" />
                <input
                  type="hidden"
                  name="hosted_button_id"
                  value={PARISH_EXTERNAL_LINKS.paypalCapitalCampaignButtonId}
                />
                <Button
                  type="submit"
                  variant="outline"
                  title="Capital Campaign"
                  className="min-h-11 w-full justify-between rounded-full border-[var(--parish-gold)] bg-card px-4 py-2 text-xs font-bold shadow-2xs transition-all hover:border-primary hover:bg-card hover:shadow-sm"
                >
                  <span className="flex items-center gap-2">
                    <PayPalWordmark />
                    <Badge
                      variant="secondary"
                      className="bg-[var(--parish-gold-light)] px-2 py-0 text-[10px] font-bold text-[#2b2220]"
                    >
                      {lang.startsWith("en") ? "Capital Campaign" : "Quỹ Xây Dựng"}
                    </Badge>
                  </span>
                  <ExternalLink className="size-3.5 shrink-0 text-muted-foreground" />
                </Button>
              </form>

              {/* Clean Card Network Acceptance Line */}
              <div className="flex items-center justify-center gap-1.5 pt-0.5 text-[11px] font-medium tracking-wide text-muted-foreground">
                <Lock className="size-3 shrink-0 text-[var(--parish-gold)]" />
                <span>Visa · Mastercard · Amex · Discover</span>
              </div>
            </CardContent>
          </Card>

          {CAMPAIGN_BANNERS.filter((c) => c.theme !== "paypal").map((campaign) => {
            const linkedRoute =
              campaign.slug === "parish-school"
                ? "/truong-giao-ly-viet-ngu"
                : campaign.slug === "reserved-parking" ||
                    campaign.slug === "family-pledge-fund" ||
                    campaign.slug === "vien-gach-vuon-duc-me" ||
                    campaign.slug === "candle-of-love" ||
                    campaign.slug === "hoan-thanh-thanh-duong"
                  ? `/chuong-trinh/${campaign.slug}`
                  : null;
            const externalUrl =
              campaign.slug === "celebration-venue"
                ? PARISH_EXTERNAL_LINKS.stJosephHall
                : campaign.slug === "christmas-giving"
                  ? chungtayPdf
                  : null;

            const tileBody = (
              <>
                {campaign.image && (
                  <img
                    src={campaign.image}
                    alt={pickLang(campaign.title, lang)}
                    className="block h-auto w-full object-cover"
                  />
                )}
                {lang.startsWith("en") && (
                  <div className="flex items-center justify-between gap-2 border-t border-border bg-[var(--parish-ivory)] px-3 py-2 text-xs">
                    <span className="font-bold text-primary">
                      {pickLang(campaign.title, lang)}
                    </span>
                    {linkedRoute && (
                      <ChevronRight className="size-4 shrink-0 text-primary" />
                    )}
                    {externalUrl && (
                      <ExternalLink className="size-3.5 shrink-0 text-primary" />
                    )}
                  </div>
                )}
              </>
            );

            return (
              <Card
                key={campaign.slug}
                className="overflow-hidden border-border bg-card p-0 transition-shadow hover:shadow-md"
              >
                {linkedRoute ? (
                  <Link to={linkedRoute} className="block">
                    {tileBody}
                  </Link>
                ) : externalUrl ? (
                  <a href={externalUrl} target="_blank" rel="noreferrer" className="block">
                    {tileBody}
                  </a>
                ) : (
                  tileBody
                )}
              </Card>
            );
          })}
        </aside>
      </div>
    </div>
  );
}

import { Link, useNavigate, useParams } from "react-router-dom";
import { useTranslation } from "react-i18next";
import {
  Building2,
  ChevronRight,
  CreditCard,
  ExternalLink,
  Flame,
  Gift,
  GraduationCap,
  Heart,
  HeartHandshake,
  Mail,
  ParkingSquare,
  PartyPopper,
  Phone,
} from "lucide-react";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { CAMPAIGN_BANNERS } from "@/data/parishData";
import { PARISH_EXTERNAL_LINKS } from "@/lib/liturgicalDate";
import { pickLang } from "@/types/parish";

function themeIcon(theme: string) {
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
      return <HeartHandshake className="size-4" />;
  }
}

export function CampaignsPage() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const { t, i18n } = useTranslation();
  const lang = i18n.language;

  const active = CAMPAIGN_BANNERS.find((c) => c.slug === slug) ?? CAMPAIGN_BANNERS[0];

  return (
    <div className="space-y-5">
      <Breadcrumb>
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink render={<Link to="/" />}>{t("nav.home")}</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>{t("sections.campaigns")}</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      <div className="lg:hidden">
        <Label className="mb-1.5 block text-xs font-bold text-primary uppercase">
          {t("sections.campaigns")}
        </Label>
        <Select
          value={active.slug}
          onValueChange={(next) => {
            if (next) navigate(`/chuong-trinh/${next}`);
          }}
        >
          <SelectTrigger className="min-h-11 w-full text-base">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {CAMPAIGN_BANNERS.map((item) => (
              <SelectItem key={item.slug} value={item.slug}>
                {pickLang(item.title, lang)}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12 lg:items-start">
        <aside className="hidden lg:col-span-4 lg:block">
          <Card className="overflow-hidden pt-0">
            <CardHeader className="bg-[#2e6089] px-4 py-3 text-white dark:bg-[#1b3c59]">
              <CardTitle className="text-xs font-bold tracking-wider uppercase">
                {t("sections.campaigns")}
              </CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col gap-1 p-2">
              {CAMPAIGN_BANNERS.map((item) => {
                const isActive = item.slug === active.slug;
                return (
                  <Button
                    key={item.slug}
                    variant={isActive ? "secondary" : "ghost"}
                    className={`min-h-11 h-auto justify-between px-3 py-2 text-left text-xs whitespace-normal ${
                      isActive ? "border-l-4 border-primary bg-secondary font-bold text-primary" : ""
                    }`}
                    render={<Link to={`/chuong-trinh/${item.slug}`} />}
                  >
                    <span className="flex items-center gap-2">
                      {themeIcon(item.theme)}
                      <span>{pickLang(item.title, lang)}</span>
                    </span>
                    <ChevronRight className="size-3.5 shrink-0 opacity-60" />
                  </Button>
                );
              })}
            </CardContent>
          </Card>
        </aside>

        <section className="lg:col-span-8">
          <Card className="overflow-hidden pt-0">
            <CardHeader className="bg-[#2e6089] py-4 text-white dark:bg-[#1b3c59]">
              <CardTitle className="text-xl font-bold sm:text-2xl">
                {pickLang(active.title, lang)}
              </CardTitle>
              {active.subtitle && (
                <CardDescription className="text-blue-100">
                  {pickLang(active.subtitle, lang)}
                </CardDescription>
              )}
            </CardHeader>

            <CardContent className="space-y-5 bg-[var(--parish-ivory)] pt-5">
              {active.theme === "paypal" ? (
                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={PARISH_EXTERNAL_LINKS.paypalCharity}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex min-h-11 items-center rounded-lg border border-amber-300 bg-white px-3 py-1.5 shadow-2xs"
                  >
                    <img
                      src={PARISH_EXTERNAL_LINKS.paypalDonateImage}
                      alt="Donate with PayPal"
                      className="h-auto"
                    />
                  </a>
                  <Button
                    variant="outline"
                    className="min-h-11 gap-1.5"
                    render={
                      <a
                        href={PARISH_EXTERNAL_LINKS.paypalCharity}
                        target="_blank"
                        rel="noreferrer"
                      />
                    }
                  >
                    <span>PayPal</span>
                    <ExternalLink className="size-3.5" />
                  </Button>
                </div>
              ) : (
                <p className="text-sm text-muted-foreground">{t("common.pendingContent")}</p>
              )}

              <div className="flex flex-wrap gap-3 pt-1">
                <Button
                  variant="outline"
                  className="min-h-11 gap-2"
                  render={<a href="tel:9724463461" />}
                >
                  <Phone className="size-4" />
                  <span>{t("parish.phone")}</span>
                </Button>
                <Button
                  variant="outline"
                  className="min-h-11 gap-2"
                  render={<a href={`mailto:${t("parish.email")}`} />}
                >
                  <Mail className="size-4" />
                  <span>{t("parish.email")}</span>
                </Button>
              </div>
            </CardContent>
          </Card>
        </section>
      </div>
    </div>
  );
}

import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { ExternalLink, Mail, MapPin, Navigation, Phone, Printer, ShieldAlert } from "lucide-react";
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
import { PARISH_EXTERNAL_LINKS } from "@/lib/liturgicalDate";

export function ContactPage() {
  const { t } = useTranslation();

  return (
    <div className="space-y-5">
      <Breadcrumb>
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink render={<Link to="/" />}>{t("nav.home")}</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>{t("nav.lienLac")}</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12 lg:items-start">
        {/* Left: Parish Office & Rectory Contact Card (Matches Screenshot) */}
        <Card className="overflow-hidden pt-0 lg:col-span-4">
          <CardHeader className="bg-[#2e6089] py-3 text-center text-white dark:bg-[#1b3c59]">
            <CardTitle className="text-sm font-bold tracking-wider uppercase sm:text-base">
              {t("contact.title")}
            </CardTitle>
          </CardHeader>

          <CardContent className="space-y-4 bg-[var(--parish-ivory)] px-5 py-6 text-center text-sm">
            <div className="space-y-1">
              <h2 className="text-base font-bold text-foreground">{t("contact.subtitle")}</h2>
              <p className="font-semibold text-foreground">{t("parish.pastorName")}</p>
            </div>

            <div className="space-y-2 text-sm">
              <a
                href="tel:9724463461"
                className="flex min-h-10 items-center justify-center gap-2 font-medium text-primary hover:underline"
              >
                <Phone className="size-4 shrink-0" />
                <span>
                  972-446-3461 ({t("contact.officeLabel")})
                </span>
              </a>
              <a
                href="tel:4252127144"
                className="flex min-h-10 items-center justify-center gap-2 font-medium text-red-700 hover:underline dark:text-red-400"
              >
                <ShieldAlert className="size-4 shrink-0" />
                <span>
                  425-212-7144 ({t("contact.emergencyLabel")})
                </span>
              </a>
              <div className="flex items-center justify-center gap-2 text-muted-foreground">
                <Printer className="size-4 shrink-0" />
                <span>972-446-9551 (Fax)</span>
              </div>
              <a
                href={`mailto:${t("parish.email")}`}
                className="flex min-h-10 items-center justify-center gap-2 text-primary hover:underline"
              >
                <Mail className="size-4 shrink-0" />
                <span>{t("parish.email")}</span>
              </a>
            </div>

            <Separator />

            <div className="space-y-1">
              <div className="font-bold text-foreground">{t("contact.rectoryLabel")}:</div>
              <p className="text-foreground">{t("contact.rectoryLine1")}</p>
              <p className="text-foreground">{t("contact.rectoryLine2")}</p>
            </div>
          </CardContent>
        </Card>

        {/* Right: Embedded Google Maps Preview + Open in Maps */}
        <Card className="overflow-hidden pt-0 lg:col-span-8">
          <CardHeader className="bg-[#2e6089] py-3 text-center text-white dark:bg-[#1b3c59]">
            <CardTitle className="text-sm font-bold tracking-wider uppercase sm:text-base">
              {t("contact.mapTitle")}
            </CardTitle>
          </CardHeader>

          <CardContent className="space-y-4 p-3 sm:p-4">
            <div className="flex flex-col justify-between gap-3 rounded-lg border border-border bg-muted/40 p-3 sm:flex-row sm:items-center">
              <div className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 size-5 shrink-0 text-primary" />
                <div>
                  <div className="text-sm font-bold text-foreground">2121 N Denton Dr</div>
                  <div className="text-xs text-muted-foreground">{t("parish.address")}</div>
                </div>
              </div>
              <Button
                className="min-h-11 gap-2 shrink-0"
                render={
                  <a
                    href={PARISH_EXTERNAL_LINKS.googleMapsOpen}
                    target="_blank"
                    rel="noreferrer"
                  />
                }
              >
                <Navigation className="size-4" />
                <span>{t("contact.openInMaps")}</span>
                <ExternalLink className="size-3.5" />
              </Button>
            </div>

            <div className="overflow-hidden rounded-xl border border-border bg-muted">
              <iframe
                title="Sacred Heart of Jesus Christ Parish Map"
                src={PARISH_EXTERNAL_LINKS.googleMapsEmbed}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-[340px] w-full border-0 sm:h-[440px]"
              />
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

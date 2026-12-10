import { Link, useNavigate, useParams } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { ChevronRight, ExternalLink, HeartHandshake } from "lucide-react";
import { Badge } from "@/components/ui/badge";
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
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { Table, TableBody, TableCell, TableRow } from "@/components/ui/table";
import {
  CONTRIBUTION_ARCHIVE_LINKS,
  CONTRIBUTION_PRAYER_NOTE,
  CONTRIBUTION_WEEKS,
} from "@/data/contributionsData";
import { pickLang } from "@/types/parish";

export function ContributionsPage() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const { t, i18n } = useTranslation();
  const lang = i18n.language;

  const activeWeek =
    CONTRIBUTION_WEEKS.find((w) => w.slug === slug) ?? CONTRIBUTION_WEEKS[0];

  if (!activeWeek) return null;

  return (
    <div className="space-y-5">
      <Breadcrumb>
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink render={<Link to="/" />}>{t("nav.home")}</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbLink render={<Link to="/danh-sach-dong-gop" />}>
              {t("sections.contributions")}
            </BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>{pickLang(activeWeek.title, lang)}</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      {/* Mobile Week Switcher */}
      <div className="lg:hidden">
        <Card>
          <CardContent className="space-y-2 pt-4">
            <Label className="text-xs font-bold text-primary uppercase">
              {t("sections.contributions")}
            </Label>
            <Select
              value={activeWeek.slug}
              onValueChange={(nextSlug) => {
                if (nextSlug) {
                  navigate(`/danh-sach-dong-gop/${nextSlug}`);
                }
              }}
            >
              <SelectTrigger className="min-h-11 w-full text-base">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {CONTRIBUTION_WEEKS.map((week) => (
                  <SelectItem key={week.slug} value={week.slug} className="min-h-10">
                    {pickLang(week.title, lang)}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12 lg:items-start">
        <aside className="space-y-4 lg:col-span-4">
          <Card className="hidden overflow-hidden pt-0 lg:block">
            <CardHeader className="border-b-2 border-[var(--parish-gold)] bg-[var(--parish-bar-bg)] px-4 py-3 text-stone-100">
              <CardTitle className="flex items-center gap-2 text-xs font-bold tracking-wider uppercase">
                <HeartHandshake className="size-4 text-[var(--parish-gold-light)]" />
                <span>{t("sections.contributions")}</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col gap-1 p-2">
              {CONTRIBUTION_WEEKS.map((week) => {
                const isActive = week.slug === activeWeek.slug;
                return (
                  <Button
                    key={week.slug}
                    variant={isActive ? "secondary" : "ghost"}
                    className={`min-h-11 h-auto justify-between px-3 py-2 text-left text-xs whitespace-normal ${
                      isActive
                        ? "border-l-4 border-[var(--parish-gold)] bg-[var(--parish-ivory)] font-bold text-primary hover:bg-accent"
                        : "font-medium text-foreground hover:bg-muted"
                    }`}
                    render={<Link to={`/danh-sach-dong-gop/${week.slug}`} />}
                  >
                    <span>{pickLang(week.title, lang)}</span>
                    <span className="flex shrink-0 items-center gap-1.5">
                      <Badge variant="outline" className="text-[11px] font-semibold">
                        {week.totalAmount}
                      </Badge>
                      <ChevronRight className="size-3.5 opacity-60" />
                    </span>
                  </Button>
                );
              })}
            </CardContent>
          </Card>

          {CONTRIBUTION_ARCHIVE_LINKS.length > 0 && (
            <Card className="overflow-hidden pt-0">
              <CardHeader className="border-b-2 border-[var(--parish-gold)] bg-[var(--parish-bar-bg)] px-4 py-3 text-stone-100">
                <CardTitle className="text-xs font-bold tracking-wider uppercase">
                  {t("contributions.previousWeeksLabel")}
                </CardTitle>
              </CardHeader>
              <CardContent className="flex flex-col gap-1 p-2">
                {CONTRIBUTION_ARCHIVE_LINKS.map((item) => (
                  <Button
                    key={item.id}
                    variant="ghost"
                    className="min-h-11 justify-between px-3 py-2 text-left text-xs font-medium text-foreground hover:bg-muted"
                    render={<a href={item.url} target="_blank" rel="noreferrer" />}
                  >
                    <span>{pickLang(item.title, lang)}</span>
                    <ExternalLink className="size-3.5 shrink-0 text-primary" />
                  </Button>
                ))}
              </CardContent>
            </Card>
          )}
        </aside>

        <section className="lg:col-span-8">
          <Card className="overflow-hidden pt-0">
            <CardHeader className="border-b-2 border-[var(--parish-gold)] bg-[var(--parish-bar-bg)] py-3 text-center text-stone-100">
              <CardTitle className="text-base font-bold sm:text-lg">
                {pickLang(activeWeek.title, lang)}
              </CardTitle>
            </CardHeader>

            <CardContent className="space-y-5 bg-[var(--parish-ivory)] p-4 sm:p-6">
              <div className="space-y-1 rounded-lg border border-border bg-card p-3.5 text-center text-xs leading-relaxed text-muted-foreground sm:text-sm">
                <p>{pickLang(CONTRIBUTION_PRAYER_NOTE.request, lang)}</p>
                <p className="font-semibold text-primary">
                  {pickLang(CONTRIBUTION_PRAYER_NOTE.blessing, lang)}
                </p>
              </div>

              <div className="grid gap-3 sm:grid-cols-3">
                <div className="rounded-lg border border-[var(--parish-gold)]/50 bg-card p-3 text-center">
                  <div className="text-[11px] font-semibold text-muted-foreground uppercase">
                    {t("contributions.weeklyTotalLabel")}
                  </div>
                  <div className="mt-1 text-lg font-extrabold text-primary">
                    {activeWeek.totalAmount}
                  </div>
                </div>
                <div className="rounded-lg border border-border bg-card p-3 text-center">
                  <div className="text-[11px] font-semibold text-muted-foreground uppercase">
                    {t("contributions.pledgedFamiliesLabel")}
                  </div>
                  <div className="mt-1 text-lg font-extrabold text-foreground">
                    {activeWeek.pledgedFamilies}
                  </div>
                </div>
                <div className="rounded-lg border border-border bg-card p-3 text-center">
                  <div className="text-[11px] font-semibold text-muted-foreground uppercase">
                    {t("contributions.completedFamiliesLabel")}
                  </div>
                  <div className="mt-1 text-lg font-extrabold text-foreground">
                    {activeWeek.completedFamilies}
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <h2 className="text-center text-xs font-bold tracking-wide text-primary uppercase sm:text-sm">
                  {t("contributions.buildingFundHeading")}
                </h2>
                <div className="overflow-hidden rounded-lg border border-border bg-card">
                  <Table>
                    <TableBody>
                      {activeWeek.entries.map((entry, idx) => (
                        <TableRow key={idx}>
                          <TableCell className="px-3 py-2 text-xs whitespace-normal text-foreground sm:text-sm">
                            {entry}
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              </div>

              {activeWeek.goldenBook && (
                <>
                  <Separator />
                  <div className="space-y-2.5 rounded-lg border border-[var(--parish-gold)]/60 bg-card p-4">
                    <h3 className="text-center text-xs font-bold tracking-wide text-primary uppercase sm:text-sm">
                      {pickLang(activeWeek.goldenBook.title, lang)}
                    </h3>
                    <p className="text-center text-xs leading-relaxed text-muted-foreground sm:text-sm">
                      {pickLang(activeWeek.goldenBook.intro, lang)}
                    </p>
                    <ul className="space-y-1 text-center text-xs font-semibold text-foreground sm:text-sm">
                      {activeWeek.goldenBook.entries.map((item, idx) => (
                        <li key={idx}>{item}</li>
                      ))}
                    </ul>
                  </div>
                </>
              )}

              {activeWeek.image && (
                <figure className="overflow-hidden rounded-lg border border-border bg-card shadow-xs">
                  <img
                    src={activeWeek.image}
                    alt={pickLang(activeWeek.title, lang)}
                    className="block h-auto w-full object-cover"
                  />
                </figure>
              )}
            </CardContent>
          </Card>
        </section>
      </div>
    </div>
  );
}

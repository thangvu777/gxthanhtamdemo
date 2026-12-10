import { Link, useNavigate, useParams } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { ChevronRight, Phone, Users } from "lucide-react";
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
import type { LocalizedText, NestedGroupItem } from "@/types/parish";
import { pickLang } from "@/types/parish";

interface NestedSectionPageProps {
  basePath: string;
  sectionTitle: LocalizedText;
  items: NestedGroupItem[];
}

export function NestedSectionPage({
  basePath,
  sectionTitle,
  items,
}: NestedSectionPageProps) {
  const { slug } = useParams();
  const navigate = useNavigate();
  const { t, i18n } = useTranslation();
  const lang = i18n.language;

  const activeItem = items.find((i) => i.slug === slug) ?? items[0];

  if (!activeItem) return null;

  const hasContent =
    Boolean(activeItem.note) ||
    Boolean(activeItem.contacts?.length) ||
    Boolean(activeItem.images?.length);

  return (
    <div className="space-y-5">
      <Breadcrumb>
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink render={<Link to="/" />}>{t("nav.home")}</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbLink render={<Link to={basePath} />}>
              {pickLang(sectionTitle, lang)}
            </BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>{pickLang(activeItem.name, lang)}</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      {/* Mobile Nested Page Switcher */}
      <div className="lg:hidden">
        <Card>
          <CardContent className="space-y-2 pt-4">
            <Label className="text-xs font-bold text-primary uppercase">
              {pickLang(sectionTitle, lang)}
            </Label>
            <Select
              value={activeItem.slug}
              onValueChange={(nextSlug) => {
                if (nextSlug) {
                  navigate(`${basePath}/${nextSlug}`);
                }
              }}
            >
              <SelectTrigger className="min-h-11 w-full text-base">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {items.map((item) => (
                  <SelectItem key={item.slug} value={item.slug} className="min-h-10">
                    {pickLang(item.name, lang)}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </CardContent>
        </Card>
      </div>

      {/* Desktop 2-Column Nested View */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12 lg:items-start">
        <aside className="hidden lg:col-span-4 lg:block">
          <Card className="overflow-hidden pt-0">
            <CardHeader className="bg-[#2e6089] px-4 py-3 text-white dark:bg-[#1b3c59]">
              <CardTitle className="flex items-center gap-2 text-xs font-bold tracking-wider uppercase">
                <Users className="size-4" />
                <span>{pickLang(sectionTitle, lang)}</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col gap-1 p-2">
              {items.map((item) => {
                const isActive = item.slug === activeItem.slug;
                return (
                  <Button
                    key={item.slug}
                    variant={isActive ? "secondary" : "ghost"}
                    className={`min-h-11 h-auto justify-between px-3 py-2 text-left text-xs whitespace-normal ${
                      isActive
                        ? "border-l-4 border-emerald-600 bg-emerald-50 font-bold text-emerald-800 hover:bg-emerald-100 dark:bg-emerald-950/60 dark:text-emerald-300 dark:hover:bg-emerald-950"
                        : "font-medium text-foreground hover:bg-muted"
                    }`}
                    render={<Link to={`${basePath}/${item.slug}`} />}
                  >
                    <span>{pickLang(item.name, lang)}</span>
                    <ChevronRight className="size-3.5 shrink-0 opacity-60" />
                  </Button>
                );
              })}
            </CardContent>
          </Card>
        </aside>

        {/* Active Nested Page Detail */}
        <section className="lg:col-span-8">
          <Card className="overflow-hidden pt-0">
            <CardHeader className="bg-[#2e6089] py-3 text-center text-white dark:bg-[#1b3c59]">
              <CardTitle className="text-base font-bold sm:text-lg">
                {pickLang(activeItem.name, lang)}
              </CardTitle>
            </CardHeader>

            <CardContent className="space-y-5 bg-[var(--parish-ivory)] px-4 py-6 text-center sm:px-6 sm:py-8">
              {activeItem.note && (
                <p className="mx-auto max-w-2xl text-sm leading-relaxed text-foreground sm:text-base">
                  {pickLang(activeItem.note, lang)}
                </p>
              )}

              {activeItem.contacts && activeItem.contacts.length > 0 && (
                <div className="flex flex-col items-center gap-2">
                  {activeItem.contacts.map((contact, idx) => (
                    <div
                      key={`${contact.phone}-${idx}`}
                      className="text-base font-semibold text-foreground sm:text-lg"
                    >
                      <span>{pickLang(contact.name, lang)} </span>
                      <a
                        href={`tel:${contact.phone.replace(/\D/g, "")}`}
                        className="inline-flex items-center gap-1.5 text-primary hover:underline"
                      >
                        <Phone className="size-4" />
                        <span>{contact.phone}</span>
                      </a>
                    </div>
                  ))}
                </div>
              )}

              {activeItem.images && activeItem.images.length > 0 && (
                <div className="space-y-5">
                  {activeItem.images.map((photo, idx) => (
                    <figure
                      key={idx}
                      className="overflow-hidden rounded-lg border border-border bg-card shadow-xs"
                    >
                      <img
                        src={photo.src}
                        alt={
                          photo.caption
                            ? pickLang(photo.caption, lang)
                            : pickLang(activeItem.name, lang)
                        }
                        className="block h-auto w-full object-cover"
                      />
                      {photo.caption && (
                        <figcaption className="border-t border-border px-4 py-2.5 text-sm font-medium text-foreground">
                          {pickLang(photo.caption, lang)}
                        </figcaption>
                      )}
                    </figure>
                  ))}
                </div>
              )}

              {!hasContent && (
                <p className="text-sm text-muted-foreground">{t("common.pendingContent")}</p>
              )}
            </CardContent>
          </Card>
        </section>
      </div>
    </div>
  );
}

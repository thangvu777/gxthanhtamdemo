import { Link, useNavigate, useParams } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { ChevronRight, Download, ExternalLink, Mail, Phone, Users } from "lucide-react";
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
    Boolean(activeItem.closingNote) ||
    Boolean(activeItem.contacts?.length) ||
    Boolean(activeItem.members?.length) ||
    Boolean(activeItem.images?.length) ||
    Boolean(activeItem.documentSections?.length) ||
    Boolean(activeItem.externalLinks?.length) ||
    Boolean(activeItem.pdfUrl);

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
            <CardHeader className="border-b-2 border-[var(--parish-gold)] bg-[var(--parish-bar-bg)] px-4 py-3 text-stone-100">
              <CardTitle className="flex items-center gap-2 text-xs font-bold tracking-wider uppercase">
                <Users className="size-4 text-[var(--parish-gold-light)]" />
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
                        ? "border-l-4 border-[var(--parish-gold)] bg-[var(--parish-ivory)] font-bold text-primary hover:bg-accent"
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
            <CardHeader className="border-b-2 border-[var(--parish-gold)] bg-[var(--parish-bar-bg)] py-3 text-center text-stone-100">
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
                  {activeItem.contacts.map((contact, idx) => {
                    const entries: { name: LocalizedText; phone?: string; separator?: LocalizedText }[] = [
                      { name: contact.name, phone: contact.phone },
                      ...(contact.coContacts ?? []),
                    ];
                    return (
                      <div
                        key={`${contact.phone ?? idx}-${idx}`}
                        className="flex flex-wrap items-center justify-center gap-x-1.5 text-base font-semibold text-foreground sm:text-lg"
                      >
                        {entries.map((entry, entryIdx) => (
                          <span
                            key={`${entry.phone ?? entryIdx}-${entryIdx}`}
                            className="inline-flex flex-wrap items-center justify-center gap-x-1.5"
                          >
                            {entryIdx > 0 && (
                              <span>{entry.separator ? pickLang(entry.separator, lang) : ","}</span>
                            )}
                            <span>{pickLang(entry.name, lang)}</span>
                            {entry.phone && (
                              <a
                                href={`tel:${entry.phone.replace(/\D/g, "")}`}
                                className="inline-flex items-center gap-1.5 text-primary hover:underline"
                              >
                                <Phone className="size-4" />
                                <span>{entry.phone}</span>
                              </a>
                            )}
                          </span>
                        ))}
                      </div>
                    );
                  })}
                </div>
              )}

              {activeItem.members && activeItem.members.length > 0 && (
                <div className="mx-auto max-w-md space-y-1.5">
                  {activeItem.showMembersLabel !== false && (
                    <h3 className="text-sm font-bold tracking-wide text-primary uppercase sm:text-base">
                      {t("common.membersLabel")}:
                    </h3>
                  )}
                  <ul className="space-y-1 text-sm font-medium text-foreground sm:text-base">
                    {activeItem.members.map((member, idx) => (
                      <li key={idx}>{pickLang(member, lang)}</li>
                    ))}
                  </ul>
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

              {activeItem.closingNote && (
                <p className="mx-auto max-w-2xl text-sm leading-relaxed text-foreground sm:text-base">
                  {pickLang(activeItem.closingNote, lang)}
                </p>
              )}

              {activeItem.documentSections && activeItem.documentSections.length > 0 && (
                <div className="mx-auto max-w-2xl space-y-6 text-left">
                  {activeItem.documentTitle && (
                    <div className="space-y-1 text-center">
                      <h2 className="text-base font-bold tracking-wide text-primary uppercase sm:text-lg">
                        {pickLang(activeItem.documentTitle.title, lang)}
                      </h2>
                      {activeItem.documentTitle.subtitle && (
                        <p className="text-xs font-semibold tracking-wider text-muted-foreground uppercase sm:text-sm">
                          {pickLang(activeItem.documentTitle.subtitle, lang)}
                        </p>
                      )}
                      <Separator className="mt-3" />
                    </div>
                  )}

                  {activeItem.documentSections.map((section, idx) => (
                    <div key={idx} className="space-y-2.5">
                      {section.heading && (
                        <h3 className="text-sm font-bold tracking-wide text-primary uppercase sm:text-base">
                          {pickLang(section.heading, lang)}
                        </h3>
                      )}

                      {section.paragraphs?.map((paragraph, pIdx) => (
                        <p
                          key={pIdx}
                          className="text-sm leading-relaxed text-foreground sm:text-base"
                        >
                          {pickLang(paragraph, lang)}
                        </p>
                      ))}

                      {section.bullets && section.bullets.length > 0 && (
                        <ul className="list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-foreground sm:text-base">
                          {section.bullets.map((bullet, bIdx) => (
                            <li key={bIdx}>{pickLang(bullet, lang)}</li>
                          ))}
                        </ul>
                      )}

                      {section.orderedItems && section.orderedItems.length > 0 && (
                        <ol className="list-decimal space-y-1.5 pl-5 text-sm leading-relaxed text-foreground sm:text-base">
                          {section.orderedItems.map((item, oIdx) => (
                            <li key={oIdx}>{pickLang(item, lang)}</li>
                          ))}
                        </ol>
                      )}

                      {section.subsections?.map((sub, subIdx) => (
                        <div key={subIdx} className="space-y-1.5 pl-2 sm:pl-4">
                          <h4 className="text-sm font-bold text-foreground sm:text-base">
                            {pickLang(sub.heading, lang)}
                          </h4>
                          {sub.paragraphs?.map((paragraph, pIdx) => (
                            <p
                              key={pIdx}
                              className="text-sm leading-relaxed text-foreground sm:text-base"
                            >
                              {pickLang(paragraph, lang)}
                            </p>
                          ))}
                          {sub.bullets && sub.bullets.length > 0 && (
                            <ul className="list-disc space-y-1 pl-5 text-sm leading-relaxed text-foreground sm:text-base">
                              {sub.bullets.map((bullet, bIdx) => (
                                <li key={bIdx}>{pickLang(bullet, lang)}</li>
                              ))}
                            </ul>
                          )}
                          {sub.orderedItems && sub.orderedItems.length > 0 && (
                            <ol className="list-decimal space-y-1 pl-5 text-sm leading-relaxed text-foreground sm:text-base">
                              {sub.orderedItems.map((item, oIdx) => (
                                <li key={oIdx}>{pickLang(item, lang)}</li>
                              ))}
                            </ol>
                          )}
                        </div>
                      ))}

                      {section.quote && (
                        <blockquote className="rounded-lg border-l-4 border-[var(--parish-gold)] bg-card px-4 py-3 text-center text-sm font-bold tracking-wide text-primary italic shadow-2xs sm:text-base">
                          {pickLang(section.quote, lang)}
                        </blockquote>
                      )}

                      {section.contacts && section.contacts.length > 0 && (
                        <div className="space-y-3">
                          {section.contacts.map((contact, cIdx) => (
                            <div
                              key={`${contact.phone}-${cIdx}`}
                              className="rounded-lg border border-border bg-card px-4 py-3 text-sm shadow-2xs sm:text-base"
                            >
                              <div className="font-bold text-foreground">
                                {pickLang(contact.name, lang)}
                              </div>
                              <div className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm">
                                <a
                                  href={`tel:${contact.phone.replace(/\D/g, "")}`}
                                  className="inline-flex min-h-9 items-center gap-1.5 font-medium text-primary hover:underline"
                                >
                                  <Phone className="size-3.5 shrink-0" />
                                  <span>{contact.phone}</span>
                                </a>
                                {contact.email && (
                                  <a
                                    href={`mailto:${contact.email}`}
                                    className="inline-flex min-h-9 items-center gap-1.5 font-medium text-primary hover:underline"
                                  >
                                    <Mail className="size-3.5 shrink-0" />
                                    <span>{contact.email}</span>
                                  </a>
                                )}
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}

              {activeItem.externalLinks && activeItem.externalLinks.length > 0 && (
                <div className="flex flex-wrap items-center justify-center gap-3">
                  {activeItem.externalLinks.map((extLink, idx) => (
                    <Button
                      key={idx}
                      variant="outline"
                      className="min-h-11 gap-2"
                      render={<a href={extLink.url} target="_blank" rel="noreferrer" />}
                    >
                      <span>{pickLang(extLink.label, lang)}</span>
                      <ExternalLink className="size-4" />
                    </Button>
                  ))}
                </div>
              )}

              {activeItem.pdfUrl && (
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center justify-center gap-3">
                    <Button
                      className="min-h-11 gap-2"
                      render={
                        <a href={activeItem.pdfUrl} target="_blank" rel="noreferrer" />
                      }
                    >
                      <ExternalLink className="size-4" />
                      <span>{t("common.openPdf")}</span>
                    </Button>
                    <Button
                      variant="outline"
                      className="min-h-11 gap-2"
                      render={<a href={activeItem.pdfUrl} download />}
                    >
                      <Download className="size-4" />
                      <span>{t("common.downloadPdf")}</span>
                    </Button>
                  </div>
                  <div className="overflow-hidden rounded-lg border border-border bg-card shadow-xs">
                    <iframe
                      src={activeItem.pdfUrl}
                      title={pickLang(activeItem.name, lang)}
                      className="h-[460px] w-full bg-white sm:h-[680px]"
                    />
                  </div>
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

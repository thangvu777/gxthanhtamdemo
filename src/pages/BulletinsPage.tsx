import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { ExternalLink, FileText, Newspaper } from "lucide-react";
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
import { FEED_POSTS } from "@/data/parishData";
import { pickLang } from "@/types/parish";

export function BulletinsPage() {
  const { t, i18n } = useTranslation();
  const lang = i18n.language;
  const bulletins = FEED_POSTS.filter((p) => p.section === "bulletin");

  return (
    <div className="space-y-5">
      <Breadcrumb>
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink render={<Link to="/" />}>{t("nav.home")}</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>{t("sections.bulletin")}</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      <Card className="overflow-hidden pt-0">
        <CardHeader className="border-b-2 border-[var(--parish-gold)] bg-[var(--parish-bar-bg)] py-3 text-center text-stone-100">
          <CardTitle className="flex items-center justify-center gap-2 text-base font-bold tracking-wider uppercase sm:text-lg">
            <Newspaper className="size-4 text-[var(--parish-gold-light)]" />
            <span>{t("sections.bulletin")}</span>
          </CardTitle>
        </CardHeader>

        <CardContent className="space-y-2.5 bg-[var(--parish-ivory)] p-4 sm:p-6">
          {bulletins.map((post) => (
            <div
              key={post.id}
              className="flex flex-col justify-between gap-3 rounded-lg border border-border bg-card p-3.5 shadow-2xs transition-colors hover:border-primary/40 sm:flex-row sm:items-center"
            >
              <div className="flex items-start gap-3">
                <FileText className="mt-0.5 size-4 shrink-0 text-primary" />
                <div className="space-y-1">
                  <Badge variant="outline" className="text-[11px] font-semibold">
                    {post.date}
                  </Badge>
                  <h2 className="text-sm font-bold text-primary sm:text-base">
                    {pickLang(post.title, lang)}
                  </h2>
                </div>
              </div>

              {post.url && (
                <Button
                  size="sm"
                  variant="outline"
                  className="min-h-11 shrink-0 gap-2 self-start sm:self-auto"
                  render={<a href={post.url} target="_blank" rel="noreferrer" />}
                >
                  <span>{t("common.openBulletinPdf")}</span>
                  <ExternalLink className="size-3.5" />
                </Button>
              )}
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}

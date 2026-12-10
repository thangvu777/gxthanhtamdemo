import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { GraduationCap, Mail } from "lucide-react";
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
import { pickLang } from "@/types/parish";

const SCHOOL_CONTACTS = [
  { name: "Duy Nguyen", email: "duyhnguyen14@gmail.com" },
  { name: "Phuong Nguyen", email: "bachleph@yahoo.com" },
];

export function SchoolPage() {
  const { t, i18n } = useTranslation();
  const lang = i18n.language;

  const pageTitle = pickLang(
    {
      vi: "Trường Giáo Lý & Việt Ngữ Thánh Tôma Thiện",
      en: "Saint Tôma Thiện GLVN School",
    },
    lang
  );

  const missionHeading = pickLang(
    {
      vi: "Sứ Mệnh",
      en: "Mission Statement",
    },
    lang
  );

  const missionBody = pickLang(
    {
      vi: "Trường Thánh Tôma Thiện cam kết giúp các em học sinh trở thành những người Công giáo tốt và trau dồi Tiếng Việt cùng Văn Hóa Việt Nam.",
      en: "Saint Tôma Thiện School is committed to help students to become good Catholics and enrich them with Vietnamese Language and Cultures.",
    },
    lang
  );

  const contactHeading = pickLang(
    {
      vi: "Thông Tin Liên Hệ",
      en: "Contact Information",
    },
    lang
  );

  return (
    <div className="space-y-5">
      <Breadcrumb>
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink render={<Link to="/" />}>{t("nav.home")}</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>{pageTitle}</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      <Card className="overflow-hidden pt-0">
        <CardHeader className="border-b-2 border-[var(--parish-gold)] bg-[var(--parish-bar-bg)] py-3 text-center text-stone-100">
          <CardTitle className="flex items-center justify-center gap-2 text-base font-bold tracking-wider uppercase sm:text-lg">
            <GraduationCap className="size-5 text-[var(--parish-gold-light)]" />
            <span>{pageTitle}</span>
          </CardTitle>
        </CardHeader>

        <CardContent className="space-y-6 bg-[var(--parish-ivory)] p-4 sm:p-6">
          <div className="mx-auto max-w-2xl space-y-3 text-center">
            <h2 className="text-sm font-bold tracking-wide text-primary uppercase sm:text-base">
              {missionHeading}
            </h2>
            <p className="text-sm leading-relaxed text-foreground sm:text-base">
              {missionBody}
            </p>
          </div>

          <Separator className="mx-auto max-w-2xl" />

          <div className="mx-auto max-w-md space-y-3 text-center">
            <h2 className="text-sm font-bold tracking-wide text-primary uppercase sm:text-base">
              {contactHeading}
            </h2>
            <div className="flex flex-col gap-2.5">
              {SCHOOL_CONTACTS.map((contact) => (
                <Button
                  key={contact.email}
                  variant="outline"
                  className="min-h-11 h-auto justify-between gap-2 bg-card px-4 py-2.5 text-left text-xs sm:text-sm"
                  render={<a href={`mailto:${contact.email}`} />}
                >
                  <span className="font-bold text-foreground">{contact.name}</span>
                  <span className="inline-flex items-center gap-1.5 font-medium text-primary">
                    <Mail className="size-4 shrink-0" />
                    <span>{contact.email}</span>
                  </span>
                </Button>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

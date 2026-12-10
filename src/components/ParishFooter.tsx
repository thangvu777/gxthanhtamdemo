import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { ExternalLink, Mail, MapPin, Phone } from "lucide-react";
import { Separator } from "@/components/ui/separator";
import { PARISH_EXTERNAL_LINKS } from "@/lib/liturgicalDate";

export function ParishFooter() {
  const { t } = useTranslation();

  return (
    <footer className="mt-10 bg-linear-to-b from-[#2e6089] to-[#1d4464] pb-20 text-white dark:from-[#153048] dark:to-[#0c1a27] lg:pb-8">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
        <div className="grid gap-6 md:grid-cols-3">
          <div>
            <h2 className="text-base font-bold text-[#fde047]">{t("footer.copyright")}</h2>
            <p className="mt-1 text-xs text-blue-100">{t("parish.diocese")}</p>
            <div className="mt-3 flex flex-col gap-1.5 text-xs text-blue-50">
              <span className="flex items-center gap-2">
                <MapPin className="size-3.5 shrink-0 text-[#fde047]" />
                {t("parish.address")}
              </span>
              <a href="tel:9724463461" className="flex items-center gap-2 hover:text-[#fde047]">
                <Phone className="size-3.5 shrink-0 text-[#fde047]" />
                {t("parish.phone")}
              </a>
              <a
                href={`mailto:${t("parish.email")}`}
                className="flex items-center gap-2 hover:text-[#fde047]"
              >
                <Mail className="size-3.5 shrink-0 text-[#fde047]" />
                {t("parish.email")}
              </a>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2 text-xs">
            <div className="flex flex-col gap-1.5">
              <Link to="/" className="hover:text-[#fde047]">
                {t("nav.home")}
              </Link>
              <Link to="/hoi-doan" className="hover:text-[#fde047]">
                {t("nav.hoiDoan")}
              </Link>
              <Link to="/ban-nganh" className="hover:text-[#fde047]">
                {t("nav.banNganh")}
              </Link>
              <Link to="/parish-council/hoi-dong-muc-vu" className="hover:text-[#fde047]">
                {t("sections.parishCouncil")}
              </Link>
            </div>
            <div className="flex flex-col gap-1.5">
              <Link to="/cac-khoi/khoi-phung-vu" className="hover:text-[#fde047]">
                {t("sections.cacKhoi")}
              </Link>
              <Link to="/ca-doan/ca-doan-phuc-sinh" className="hover:text-[#fde047]">
                {t("sections.caDoan")}
              </Link>
              <Link to="/mau-don/don-gia-nhap-giao-xu" className="hover:text-[#fde047]">
                {t("sections.mauDon")}
              </Link>
              <Link to="/lien-lac" className="hover:text-[#fde047]">
                {t("nav.lienLac")}
              </Link>
            </div>
          </div>

          <div className="flex flex-col gap-2 text-xs text-blue-100 md:items-end md:text-right">
            <a
              href={PARISH_EXTERNAL_LINKS.facebook}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 font-semibold text-[#fde047] hover:underline"
            >
              <span>{t("nav.facebook")}</span>
              <ExternalLink className="size-3" />
            </a>
            <a
              href={PARISH_EXTERNAL_LINKS.youtube}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 font-semibold text-[#fde047] hover:underline"
            >
              <span>{t("nav.youtube")}</span>
              <ExternalLink className="size-3" />
            </a>
            <a
              href={PARISH_EXTERNAL_LINKS.paypalCharity}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 font-semibold text-[#fde047] hover:underline"
            >
              <span>{t("sections.donateOnline")}</span>
              <ExternalLink className="size-3" />
            </a>
          </div>
        </div>

        <Separator className="my-5 bg-white/20" />

        <div className="text-center text-xs text-blue-100">
          {t("footer.copyright")} | {t("parish.address")} | {t("parish.phone")} |{" "}
          {t("parish.email")}
        </div>
      </div>
    </footer>
  );
}

import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { ExternalLink, Mail, MapPin, Phone } from "lucide-react";
import { Separator } from "@/components/ui/separator";
import { PARISH_EXTERNAL_LINKS } from "@/lib/liturgicalDate";

export function ParishFooter() {
  const { t } = useTranslation();

  return (
    <footer className="mt-10 border-t-2 border-[#c4922b] bg-linear-to-b from-[#6a1525] to-[#480c17] pb-20 text-stone-100 lg:pb-8">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
        <div className="grid gap-6 md:grid-cols-3">
          <div>
            <h2 className="font-editorial text-base font-bold text-[#f2d488]">
              {t("footer.copyright")}
            </h2>
            <p className="mt-1 text-xs text-stone-300">{t("parish.diocese")}</p>
            <div className="mt-3 flex flex-col gap-1.5 text-xs text-stone-200">
              <span className="flex items-center gap-2">
                <MapPin className="size-3.5 shrink-0 text-[#e8c56e]" />
                {t("parish.address")}
              </span>
              <a href="tel:9724463461" className="flex items-center gap-2 hover:text-[#f2d488]">
                <Phone className="size-3.5 shrink-0 text-[#e8c56e]" />
                {t("parish.phone")}
              </a>
              <a
                href={`mailto:${t("parish.email")}`}
                className="flex items-center gap-2 hover:text-[#f2d488]"
              >
                <Mail className="size-3.5 shrink-0 text-[#e8c56e]" />
                {t("parish.email")}
              </a>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2 text-xs">
            <div className="flex flex-col gap-1.5">
              <Link to="/" className="hover:text-[#f2d488]">
                {t("nav.home")}
              </Link>
              <Link to="/hoi-doan" className="hover:text-[#f2d488]">
                {t("nav.hoiDoan")}
              </Link>
              <Link to="/ban-nganh" className="hover:text-[#f2d488]">
                {t("nav.banNganh")}
              </Link>
              <Link to="/parish-council/hoi-dong-muc-vu" className="hover:text-[#f2d488]">
                {t("sections.parishCouncil")}
              </Link>
            </div>
            <div className="flex flex-col gap-1.5">
              <Link to="/cac-khoi/khoi-phung-vu" className="hover:text-[#f2d488]">
                {t("sections.cacKhoi")}
              </Link>
              <Link to="/ca-doan/ca-doan-phuc-sinh" className="hover:text-[#f2d488]">
                {t("sections.caDoan")}
              </Link>
              <Link to="/mau-don/don-gia-nhap-giao-xu" className="hover:text-[#f2d488]">
                {t("sections.mauDon")}
              </Link>
              <Link to="/lien-lac" className="hover:text-[#f2d488]">
                {t("nav.lienLac")}
              </Link>
            </div>
          </div>

          <div className="flex flex-col gap-2 text-xs text-stone-200 md:items-end md:text-right">
            <a
              href={PARISH_EXTERNAL_LINKS.facebook}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 font-semibold text-[#f2d488] hover:underline"
            >
              <span>{t("nav.facebook")}</span>
              <ExternalLink className="size-3" />
            </a>
            <a
              href={PARISH_EXTERNAL_LINKS.youtube}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 font-semibold text-[#f2d488] hover:underline"
            >
              <span>{t("nav.youtube")}</span>
              <ExternalLink className="size-3" />
            </a>
            <a
              href={PARISH_EXTERNAL_LINKS.paypalCharity}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 font-semibold text-[#f2d488] hover:underline"
            >
              <span>{t("sections.donateOnline")}</span>
              <ExternalLink className="size-3" />
            </a>
          </div>
        </div>

        <Separator className="my-5 bg-white/15" />

        <div className="text-center text-xs text-stone-300">
          {t("footer.copyright")} | {t("parish.address")} | {t("parish.phone")} |{" "}
          {t("parish.email")}
        </div>
      </div>
    </footer>
  );
}

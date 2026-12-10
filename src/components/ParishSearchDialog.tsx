import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import {
  Command,
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import {
  BAN_NGANH_ITEMS,
  CAC_KHOI_ITEMS,
  CA_DOAN_ITEMS,
  HOI_DOAN_ITEMS,
  MAU_DON_ITEMS,
  PARISH_COUNCIL_ITEMS,
} from "@/data/groupsData";
import { CAMPAIGN_BANNERS } from "@/data/parishData";
import { pickLang } from "@/types/parish";
import { Calendar, FileText, HeartHandshake, Home, Mail, Music, Users } from "lucide-react";

interface ParishSearchDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function ParishSearchDialog({ open, onOpenChange }: ParishSearchDialogProps) {
  const { t, i18n } = useTranslation();
  const navigate = useNavigate();

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        onOpenChange(!open);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onOpenChange]);

  const go = (to: string) => {
    onOpenChange(false);
    navigate(to);
  };

  return (
    <CommandDialog
      open={open}
      onOpenChange={onOpenChange}
      title={t("nav.searchShort")}
      description={t("nav.searchPlaceholder")}
    >
      <Command>
        <CommandInput placeholder={t("nav.searchPlaceholder")} className="text-base md:text-sm" />
        <CommandList>
          <CommandEmpty>
            {i18n.language === "en" ? "No matching parish page found." : "Không tìm thấy trang phù hợp."}
          </CommandEmpty>

          <CommandGroup heading={i18n.language === "en" ? "Quick Pages" : "Trang chính"}>
            <CommandItem onSelect={() => go("/")}>
              <Home />
              <span>{t("nav.home")}</span>
            </CommandItem>
            <CommandItem onSelect={() => go("/#mass-schedule")}>
              <Calendar />
              <span>{t("sections.massSchedule")}</span>
            </CommandItem>
            <CommandItem onSelect={() => go("/ban-tin-muc-vu")}>
              <FileText />
              <span>{t("sections.bulletin")}</span>
            </CommandItem>
            <CommandItem onSelect={() => go("/danh-sach-dong-gop")}>
              <HeartHandshake />
              <span>{t("sections.contributions")}</span>
            </CommandItem>
            <CommandItem onSelect={() => go("/truong-giao-ly-viet-ngu")}>
              <FileText />
              <span>
                {pickLang(
                  { vi: "Trường Giáo Lý & Việt Ngữ Thánh Tôma Thiện", en: "Saint Tôma Thiện GLVN School" },
                  i18n.language
                )}
              </span>
            </CommandItem>
            <CommandItem onSelect={() => go("/lien-lac")}>
              <Mail />
              <span>{t("nav.lienLac")}</span>
            </CommandItem>
          </CommandGroup>

          <CommandGroup heading={t("nav.hoiDoan")}>
            {HOI_DOAN_ITEMS.map((item) => (
              <CommandItem
                key={`${item.category}-${item.slug}`}
                onSelect={() => go(`/hoi-doan/${item.slug}`)}
              >
                <Users />
                <span>{pickLang(item.name, i18n.language)}</span>
              </CommandItem>
            ))}
          </CommandGroup>

          <CommandGroup heading={t("nav.banNganh")}>
            {BAN_NGANH_ITEMS.map((item) => (
              <CommandItem
                key={`${item.category}-${item.slug}`}
                onSelect={() => go(`/ban-nganh/${item.slug}`)}
              >
                <HeartHandshake />
                <span>{pickLang(item.name, i18n.language)}</span>
              </CommandItem>
            ))}
          </CommandGroup>

          <CommandGroup heading={t("sections.caDoan")}>
            {CA_DOAN_ITEMS.map((item) => (
              <CommandItem
                key={`${item.category}-${item.slug}`}
                onSelect={() => go(`/ca-doan/${item.slug}`)}
              >
                <Music />
                <span>{pickLang(item.name, i18n.language)}</span>
              </CommandItem>
            ))}
          </CommandGroup>

          <CommandGroup heading={`${t("sections.parishCouncil")} & ${t("sections.cacKhoi")}`}>
            {[...PARISH_COUNCIL_ITEMS, ...CAC_KHOI_ITEMS].map((item) => (
              <CommandItem
                key={`${item.category}-${item.slug}`}
                onSelect={() => go(`/${item.category}/${item.slug}`)}
              >
                <Users />
                <span>{pickLang(item.name, i18n.language)}</span>
              </CommandItem>
            ))}
          </CommandGroup>

          <CommandGroup heading={t("sections.mauDon")}>
            {MAU_DON_ITEMS.map((item) => (
              <CommandItem key={item.slug} onSelect={() => go(`/mau-don/${item.slug}`)}>
                <FileText />
                <span>{pickLang(item.name, i18n.language)}</span>
              </CommandItem>
            ))}
          </CommandGroup>

          <CommandGroup heading={t("sections.campaigns")}>
            {CAMPAIGN_BANNERS.map((item) => (
              <CommandItem key={item.slug} onSelect={() => go("/#donate-online")}>
                <HeartHandshake />
                <span>{pickLang(item.title, i18n.language)}</span>
              </CommandItem>
            ))}
          </CommandGroup>
        </CommandList>
      </Command>
    </CommandDialog>
  );
}

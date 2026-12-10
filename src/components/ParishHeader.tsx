import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { useTranslation } from "react-i18next";
import {
  CalendarClock,
  ChevronRight,
  ExternalLink,
  HeartHandshake,
  Home,
  Languages,
  LogIn,
  Mail,
  Menu,
  Moon,
  Phone,
  Search,
  Sun,
  Users,
  Video,
} from "lucide-react";
import { ParishCrest } from "@/components/ParishCrest";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import {
  BAN_NGANH_ITEMS,
  CAC_KHOI_ITEMS,
  CA_DOAN_ITEMS,
  HOI_DOAN_ITEMS,
  MAU_DON_ITEMS,
  PARISH_COUNCIL_ITEMS,
} from "@/data/groupsData";
import { PARISH_EXTERNAL_LINKS } from "@/lib/liturgicalDate";
import { useThemeMode } from "@/lib/theme";
import { pickLang } from "@/types/parish";

interface ParishHeaderProps {
  onOpenSearch: () => void;
}

export function ParishHeader({ onOpenSearch }: ParishHeaderProps) {
  const { t, i18n } = useTranslation();
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const { theme, toggleTheme } = useThemeMode();

  const currentLang = i18n.language.startsWith("en") ? "en" : "vi";

  const handleLanguageChange = (values: string[]) => {
    const next = values.find((v) => v !== currentLang) ?? values[0];
    if (next === "vi" || next === "en") {
      void i18n.changeLanguage(next);
    }
  };

  return (
    <header className="w-full shadow-sm">
      {/* Top Utility Bar */}
      <div className="border-b border-border/70 bg-card/95 backdrop-blur supports-backdrop-filter:bg-card/85">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-2 px-3 py-1.5 sm:px-6">
          <div className="flex items-center gap-1 sm:gap-2">
            <Button
              variant="ghost"
              size="sm"
              className="min-h-10 gap-1.5 text-xs font-semibold text-primary sm:min-h-8"
              render={<Link to="/" />}
            >
              <Home className="size-3.5" />
              <span>{t("nav.home")}</span>
            </Button>
            <Separator orientation="vertical" className="h-4" />
            <Button
              variant="ghost"
              size="sm"
              className="min-h-10 gap-1.5 text-xs font-medium text-muted-foreground sm:min-h-8"
              render={<Link to="/sign-in" />}
            >
              <LogIn className="size-3.5" />
              <span>{t("nav.signIn")}</span>
            </Button>
          </div>

          <div className="flex items-center gap-1.5 sm:gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={onOpenSearch}
              className="min-h-10 gap-2 text-xs text-muted-foreground sm:min-h-8"
              aria-label={t("nav.searchShort")}
            >
              <Search className="size-3.5" />
              <span className="hidden md:inline">{t("nav.searchShort")}</span>
              <Badge variant="secondary" className="hidden px-1.5 py-0 text-[10px] lg:inline-flex">
                ⌘K
              </Badge>
            </Button>

            {/* Dark Mode Toggle */}
            <Button
              variant="outline"
              size="sm"
              onClick={toggleTheme}
              aria-label={t("theme.toggleLabel")}
              className="min-h-10 gap-1.5 px-2.5 text-xs sm:min-h-8"
            >
              {theme === "dark" ? (
                <>
                  <Sun className="size-3.5 text-amber-400" />
                  <span className="hidden sm:inline">{t("theme.light")}</span>
                </>
              ) : (
                <>
                  <Moon className="size-3.5 text-primary" />
                  <span className="hidden sm:inline">{t("theme.dark")}</span>
                </>
              )}
            </Button>

            {/* Single-Language Toggle */}
            <div className="flex items-center gap-1.5">
              <Languages className="hidden size-3.5 text-muted-foreground sm:block" />
              <ToggleGroup
                value={[currentLang]}
                onValueChange={handleLanguageChange}
                variant="outline"
                size="sm"
                spacing={0}
                aria-label={t("common.language")}
              >
                <ToggleGroupItem
                  value="vi"
                  className="min-h-10 px-2.5 text-xs font-semibold data-[pressed]:bg-primary data-[pressed]:text-primary-foreground sm:min-h-8"
                >
                  VI
                </ToggleGroupItem>
                <ToggleGroupItem
                  value="en"
                  className="min-h-10 px-2.5 text-xs font-semibold data-[pressed]:bg-primary data-[pressed]:text-primary-foreground sm:min-h-8"
                >
                  EN
                </ToggleGroupItem>
              </ToggleGroup>
            </div>
          </div>
        </div>
      </div>

      {/* Consistent Parish Brand Masthead Across Both VI & EN */}
      <div className="bg-linear-to-b from-[#346994] via-[#2e6089] to-[#1d4464] text-white dark:from-[#1b3c59] dark:via-[#153048] dark:to-[#0e2030]">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-3 py-3.5 sm:flex-row sm:px-6 sm:py-4">
          <Link to="/" className="group flex items-center gap-3 sm:gap-4">
            <ParishCrest className="size-16 shrink-0 drop-shadow-md transition-transform group-hover:scale-105 sm:size-20" />
            <div className="text-left">
              <h1 className="text-lg leading-tight font-extrabold tracking-wide text-[#f5c400] drop-shadow-sm sm:text-2xl lg:text-[26px]">
                {t("parish.title")}
              </h1>
              <div className="mt-1 flex items-center gap-2 text-[11px] font-semibold tracking-[0.18em] text-blue-100 uppercase">
                <span className="h-px w-4 bg-blue-300/60" />
                <span>{t("parish.crestSub")}</span>
                <span className="h-px w-4 bg-blue-300/60" />
              </div>
            </div>
          </Link>

          <div className="text-center sm:text-right">
            <p className="text-sm font-bold tracking-wider text-[#fde047] sm:text-base">
              {t("parish.diocese")}
            </p>
            <p className="mt-0.5 text-xs text-blue-50 sm:text-sm">{t("parish.address")}</p>
            <p className="mt-0.5 text-xs text-blue-200">{t("parish.phone")}</p>
          </div>
        </div>

        {/* Sticky Primary Navigation Bar */}
        <div className="border-t border-white/15 bg-[#234d70]/95 backdrop-blur dark:bg-[#102537]/95">
          <div className="mx-auto flex max-w-7xl items-center justify-between px-3 py-1.5 sm:px-6">
            {/* Desktop NavigationMenu */}
            <div className="hidden lg:flex lg:w-full lg:items-center lg:justify-between">
              <NavigationMenu>
                <NavigationMenuList className="gap-1">
                  <NavigationMenuItem>
                    <NavigationMenuLink
                      render={<Link to="/" />}
                      className={`px-3 py-2 text-xs font-bold tracking-wider uppercase transition-colors ${
                        location.pathname === "/"
                          ? "bg-white/15 text-[#fde047]"
                          : "text-white hover:bg-white/10 hover:text-[#fde047]"
                      }`}
                    >
                      {t("nav.home")}
                    </NavigationMenuLink>
                  </NavigationMenuItem>

                  {/* HỘI ĐOÀN Dropdown */}
                  <NavigationMenuItem>
                    <NavigationMenuTrigger
                      className={`bg-transparent px-3 py-2 text-xs font-bold tracking-wider uppercase hover:bg-white/10 hover:text-[#fde047] focus:bg-white/10 data-popup-open:bg-white/15 data-open:bg-white/15 ${
                        location.pathname.startsWith("/hoi-doan") ? "text-[#fde047]" : "text-white"
                      }`}
                    >
                      {t("nav.hoiDoan")}
                    </NavigationMenuTrigger>
                    <NavigationMenuContent className="w-[300px] p-2">
                      <div className="mb-1.5 flex items-center justify-between border-b px-2 py-1.5">
                        <span className="text-xs font-bold text-primary uppercase">
                          {t("nav.hoiDoan")}
                        </span>
                        <Link
                          to="/hoi-doan"
                          className="text-xs font-medium text-primary hover:underline"
                        >
                          {t("nav.viewAll")}
                        </Link>
                      </div>
                      <div className="grid gap-1">
                        {HOI_DOAN_ITEMS.map((item) => (
                          <NavigationMenuLink
                            key={item.slug}
                            render={<Link to={`/hoi-doan/${item.slug}`} />}
                            className="justify-between rounded-md px-2.5 py-2 text-xs font-medium hover:bg-secondary"
                          >
                            <span>{pickLang(item.name, currentLang)}</span>
                            <ChevronRight className="size-3.5 shrink-0 opacity-50" />
                          </NavigationMenuLink>
                        ))}
                      </div>
                    </NavigationMenuContent>
                  </NavigationMenuItem>

                  {/* BAN NGÀNH Mega-Dropdown (All 20 Ministries) */}
                  <NavigationMenuItem>
                    <NavigationMenuTrigger
                      className={`bg-transparent px-3 py-2 text-xs font-bold tracking-wider uppercase hover:bg-white/10 hover:text-[#fde047] focus:bg-white/10 data-popup-open:bg-white/15 data-open:bg-white/15 ${
                        location.pathname.startsWith("/ban-nganh") ? "text-[#fde047]" : "text-white"
                      }`}
                    >
                      {t("nav.banNganh")}
                    </NavigationMenuTrigger>
                    <NavigationMenuContent className="w-[620px] p-3">
                      <div className="mb-2 flex items-center justify-between border-b pb-2">
                        <span className="text-xs font-bold text-primary uppercase">
                          {t("nav.banNganh")} ({BAN_NGANH_ITEMS.length})
                        </span>
                        <Link
                          to="/ban-nganh"
                          className="text-xs font-medium text-primary hover:underline"
                        >
                          {t("nav.viewAll")}
                        </Link>
                      </div>
                      <div className="grid grid-cols-2 gap-1">
                        {BAN_NGANH_ITEMS.map((item) => (
                          <NavigationMenuLink
                            key={item.slug}
                            render={<Link to={`/ban-nganh/${item.slug}`} />}
                            className="justify-between rounded-md px-2.5 py-1.5 text-xs font-medium hover:bg-secondary"
                          >
                            <span className="truncate">{pickLang(item.name, currentLang)}</span>
                            <ChevronRight className="size-3 shrink-0 opacity-50" />
                          </NavigationMenuLink>
                        ))}
                      </div>
                    </NavigationMenuContent>
                  </NavigationMenuItem>

                  <NavigationMenuItem>
                    <NavigationMenuLink
                      render={<Link to="/lien-lac" />}
                      className={`px-3 py-2 text-xs font-bold tracking-wider uppercase transition-colors ${
                        location.pathname === "/lien-lac"
                          ? "bg-white/15 text-[#fde047]"
                          : "text-white hover:bg-white/10 hover:text-[#fde047]"
                      }`}
                    >
                      {t("nav.lienLac")}
                    </NavigationMenuLink>
                  </NavigationMenuItem>

                  <NavigationMenuItem>
                    <NavigationMenuLink
                      render={<Link to="/chuong-trinh/donate-online" />}
                      className={`px-3 py-2 text-xs font-bold tracking-wider uppercase transition-colors ${
                        location.pathname.startsWith("/chuong-trinh")
                          ? "bg-white/15 text-[#fde047]"
                          : "text-white hover:bg-white/10 hover:text-[#fde047]"
                      }`}
                    >
                      {t("nav.donate")}
                    </NavigationMenuLink>
                  </NavigationMenuItem>
                </NavigationMenuList>
              </NavigationMenu>

              <div className="flex items-center gap-2">
                <Button
                  variant="ghost"
                  size="sm"
                  className="gap-1.5 text-xs font-bold tracking-wider text-white uppercase hover:bg-white/10 hover:text-[#fde047]"
                  render={
                    <a
                      href={PARISH_EXTERNAL_LINKS.facebook}
                      target="_blank"
                      rel="noreferrer"
                    />
                  }
                >
                  <span>{t("nav.facebook")}</span>
                  <ExternalLink className="size-3" />
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  className="gap-1.5 text-xs font-bold tracking-wider text-white uppercase hover:bg-white/10 hover:text-[#fde047]"
                  render={
                    <a
                      href={PARISH_EXTERNAL_LINKS.youtube}
                      target="_blank"
                      rel="noreferrer"
                    />
                  }
                >
                  <Video className="size-3.5 text-red-300" />
                  <span>{t("nav.youtube")}</span>
                </Button>
              </div>
            </div>

            {/* Mobile Top Action Row (iPhone & Android) */}
            <div className="flex w-full items-center justify-between gap-2 lg:hidden">
              <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
                <SheetTrigger
                  render={
                    <Button
                      variant="ghost"
                      size="sm"
                      className="min-h-11 gap-2 px-3 text-xs font-bold tracking-wider text-white uppercase hover:bg-white/15"
                    />
                  }
                >
                  <Menu className="size-5" />
                  <span>{t("nav.menu")}</span>
                </SheetTrigger>
                <SheetContent side="left" className="w-[88vw] max-w-sm p-0">
                  <SheetHeader className="bg-[#2e6089] text-white dark:bg-[#153048]">
                    <div className="flex items-center gap-3 pr-8">
                      <ParishCrest className="size-11 shrink-0" />
                      <div>
                        <SheetTitle className="text-left text-sm font-bold text-[#fde047]">
                          {t("parish.title")}
                        </SheetTitle>
                        <SheetDescription className="text-left text-xs text-blue-100">
                          {t("parish.address")}
                        </SheetDescription>
                      </div>
                    </div>
                  </SheetHeader>

                  <ScrollArea className="h-[calc(100vh-140px)] px-3 py-3">
                    <div className="flex flex-col gap-1">
                      <Button
                        variant="ghost"
                        className="min-h-11 justify-start gap-2.5 text-sm font-semibold"
                        onClick={() => setMobileOpen(false)}
                        render={<Link to="/" />}
                      >
                        <Home className="size-4 text-primary" />
                        <span>{t("nav.home")}</span>
                      </Button>

                      <Button
                        variant="ghost"
                        className="min-h-11 justify-start gap-2.5 text-sm font-semibold"
                        onClick={() => setMobileOpen(false)}
                        render={<Link to="/chuong-trinh/donate-online" />}
                      >
                        <HeartHandshake className="size-4 text-primary" />
                        <span>{t("sections.donateOnline")}</span>
                      </Button>

                      <Button
                        variant="ghost"
                        className="min-h-11 justify-start gap-2.5 text-sm font-semibold"
                        onClick={() => setMobileOpen(false)}
                        render={<Link to="/lien-lac" />}
                      >
                        <Mail className="size-4 text-primary" />
                        <span>{t("nav.lienLac")}</span>
                      </Button>
                    </div>

                    <Separator className="my-3" />

                    <Accordion multiple className="w-full">
                      <AccordionItem value="hoi-doan">
                        <AccordionTrigger className="min-h-11 text-sm font-bold text-primary">
                          {t("nav.hoiDoan")} ({HOI_DOAN_ITEMS.length})
                        </AccordionTrigger>
                        <AccordionContent className="flex flex-col gap-1 pl-2">
                          {HOI_DOAN_ITEMS.map((item) => (
                            <Button
                              key={item.slug}
                              variant="ghost"
                              className="min-h-11 justify-start text-left text-sm font-normal whitespace-normal"
                              onClick={() => setMobileOpen(false)}
                              render={<Link to={`/hoi-doan/${item.slug}`} />}
                            >
                              {pickLang(item.name, currentLang)}
                            </Button>
                          ))}
                        </AccordionContent>
                      </AccordionItem>

                      <AccordionItem value="ban-nganh">
                        <AccordionTrigger className="min-h-11 text-sm font-bold text-primary">
                          {t("nav.banNganh")} ({BAN_NGANH_ITEMS.length})
                        </AccordionTrigger>
                        <AccordionContent className="flex flex-col gap-1 pl-2">
                          {BAN_NGANH_ITEMS.map((item) => (
                            <Button
                              key={item.slug}
                              variant="ghost"
                              className="min-h-11 justify-start text-left text-sm font-normal whitespace-normal"
                              onClick={() => setMobileOpen(false)}
                              render={<Link to={`/ban-nganh/${item.slug}`} />}
                            >
                              {pickLang(item.name, currentLang)}
                            </Button>
                          ))}
                        </AccordionContent>
                      </AccordionItem>

                      <AccordionItem value="parish-council">
                        <AccordionTrigger className="min-h-11 text-sm font-bold text-primary">
                          {t("sections.parishCouncil")}
                        </AccordionTrigger>
                        <AccordionContent className="flex flex-col gap-1 pl-2">
                          {PARISH_COUNCIL_ITEMS.map((item) => (
                            <Button
                              key={item.slug}
                              variant="ghost"
                              className="min-h-11 justify-start text-left text-sm font-normal whitespace-normal"
                              onClick={() => setMobileOpen(false)}
                              render={<Link to={`/parish-council/${item.slug}`} />}
                            >
                              {pickLang(item.name, currentLang)}
                            </Button>
                          ))}
                        </AccordionContent>
                      </AccordionItem>

                      <AccordionItem value="cac-khoi">
                        <AccordionTrigger className="min-h-11 text-sm font-bold text-primary">
                          {t("sections.cacKhoi")}
                        </AccordionTrigger>
                        <AccordionContent className="flex flex-col gap-1 pl-2">
                          {CAC_KHOI_ITEMS.map((item) => (
                            <Button
                              key={item.slug}
                              variant="ghost"
                              className="min-h-11 justify-start text-left text-sm font-normal whitespace-normal"
                              onClick={() => setMobileOpen(false)}
                              render={<Link to={`/cac-khoi/${item.slug}`} />}
                            >
                              {pickLang(item.name, currentLang)}
                            </Button>
                          ))}
                        </AccordionContent>
                      </AccordionItem>

                      <AccordionItem value="ca-doan">
                        <AccordionTrigger className="min-h-11 text-sm font-bold text-primary">
                          {t("sections.caDoan")}
                        </AccordionTrigger>
                        <AccordionContent className="flex flex-col gap-1 pl-2">
                          {CA_DOAN_ITEMS.map((item) => (
                            <Button
                              key={item.slug}
                              variant="ghost"
                              className="min-h-11 justify-start text-left text-sm font-normal whitespace-normal"
                              onClick={() => setMobileOpen(false)}
                              render={<Link to={`/ca-doan/${item.slug}`} />}
                            >
                              {pickLang(item.name, currentLang)}
                            </Button>
                          ))}
                        </AccordionContent>
                      </AccordionItem>

                      <AccordionItem value="mau-don">
                        <AccordionTrigger className="min-h-11 text-sm font-bold text-primary">
                          {t("sections.mauDon")}
                        </AccordionTrigger>
                        <AccordionContent className="flex flex-col gap-1 pl-2">
                          {MAU_DON_ITEMS.map((item) => (
                            <Button
                              key={item.slug}
                              variant="ghost"
                              className="min-h-11 justify-start text-left text-sm font-normal whitespace-normal"
                              onClick={() => setMobileOpen(false)}
                              render={<Link to={`/mau-don/${item.slug}`} />}
                            >
                              {pickLang(item.name, currentLang)}
                            </Button>
                          ))}
                        </AccordionContent>
                      </AccordionItem>
                    </Accordion>

                    <div className="mt-4 space-y-2 pb-6">
                      <div className="grid grid-cols-2 gap-2">
                        <Button
                          variant="outline"
                          className="min-h-11 gap-1.5 text-xs"
                          render={
                            <a
                              href={PARISH_EXTERNAL_LINKS.facebook}
                              target="_blank"
                              rel="noreferrer"
                            />
                          }
                        >
                          <ExternalLink className="size-3.5" />
                          <span>{t("nav.facebook")}</span>
                        </Button>
                        <Button
                          variant="outline"
                          className="min-h-11 gap-1.5 text-xs"
                          render={
                            <a
                              href={PARISH_EXTERNAL_LINKS.youtube}
                              target="_blank"
                              rel="noreferrer"
                            />
                          }
                        >
                          <Video className="size-3.5 text-red-600 dark:text-red-400" />
                          <span>{t("nav.youtube")}</span>
                        </Button>
                      </div>
                      <Button
                        variant="outline"
                        className="min-h-11 w-full gap-2"
                        render={<a href="tel:9724463461" />}
                      >
                        <Phone className="size-4" />
                        <span>{t("parish.phone")}</span>
                      </Button>
                    </div>
                  </ScrollArea>
                </SheetContent>
              </Sheet>

              <div className="flex items-center gap-1.5">
                <Button
                  variant="ghost"
                  size="sm"
                  className="min-h-11 px-2.5 text-xs font-semibold text-white hover:bg-white/15"
                  render={<Link to="/hoi-doan" />}
                >
                  <Users className="mr-1 size-4" />
                  <span>{t("nav.hoiDoan")}</span>
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  className="min-h-11 px-2.5 text-xs font-semibold text-[#fde047] hover:bg-white/15"
                  render={<Link to="/ban-nganh" />}
                >
                  <CalendarClock className="mr-1 size-4" />
                  <span>{t("nav.banNganh")}</span>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Fixed Bottom Quick-Access Bar */}
      <nav
        aria-label="Mobile Quick Navigation"
        className="pb-safe fixed inset-x-0 bottom-0 z-40 border-t border-border bg-card/95 backdrop-blur supports-backdrop-filter:bg-card/90 lg:hidden"
      >
        <div className="mx-auto grid max-w-md grid-cols-5">
          <Link
            to="/"
            className={`flex min-h-12 flex-col items-center justify-center gap-0.5 py-1.5 text-[11px] font-medium ${
              location.pathname === "/" ? "font-bold text-primary" : "text-muted-foreground"
            }`}
          >
            <Home className="size-4" />
            <span>{t("nav.home")}</span>
          </Link>
          <Link
            to="/#mass-schedule"
            className="flex min-h-12 flex-col items-center justify-center gap-0.5 py-1.5 text-[11px] font-medium text-muted-foreground"
          >
            <CalendarClock className="size-4" />
            <span>{t("nav.massQuick")}</span>
          </Link>
          <Link
            to="/ban-nganh"
            className={`flex min-h-12 flex-col items-center justify-center gap-0.5 py-1.5 text-[11px] font-medium ${
              location.pathname.startsWith("/ban-nganh")
                ? "font-bold text-primary"
                : "text-muted-foreground"
            }`}
          >
            <Users className="size-4" />
            <span>{t("nav.ministriesQuick")}</span>
          </Link>
          <Link
            to="/chuong-trinh/donate-online"
            className={`flex min-h-12 flex-col items-center justify-center gap-0.5 py-1.5 text-[11px] font-medium ${
              location.pathname.startsWith("/chuong-trinh")
                ? "font-bold text-primary"
                : "text-muted-foreground"
            }`}
          >
            <HeartHandshake className="size-4" />
            <span>{t("nav.giveQuick")}</span>
          </Link>
          <Link
            to="/lien-lac"
            className={`flex min-h-12 flex-col items-center justify-center gap-0.5 py-1.5 text-[11px] font-medium ${
              location.pathname === "/lien-lac"
                ? "font-bold text-primary"
                : "text-muted-foreground"
            }`}
          >
            <Mail className="size-4" />
            <span>{t("nav.contactQuick")}</span>
          </Link>
        </div>
      </nav>
    </header>
  );
}

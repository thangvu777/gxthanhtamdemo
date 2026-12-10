import { useEffect, useState } from "react";
import { Outlet, useLocation } from "react-router-dom";
import { ParishFooter } from "@/components/ParishFooter";
import { ParishHeader } from "@/components/ParishHeader";
import { ParishSearchDialog } from "@/components/ParishSearchDialog";

export function Layout() {
  const [searchOpen, setSearchOpen] = useState(false);
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.slice(1));
      if (target) {
        target.scrollIntoView({ behavior: "smooth" });
        return;
      }
    }
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname, hash]);

  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <ParishHeader onOpenSearch={() => setSearchOpen(true)} />
      <main className="mx-auto w-full max-w-7xl flex-1 px-3 py-4 sm:px-6 sm:py-6">
        <Outlet />
      </main>
      <ParishFooter />
      <ParishSearchDialog open={searchOpen} onOpenChange={setSearchOpen} />
    </div>
  );
}

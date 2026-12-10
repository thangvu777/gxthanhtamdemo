import { cn } from "cn";
import parishLogo from "@/resources/images/logo/gxttcg.png";

export function ParishCrest({
  className = "size-16 sm:size-20",
}: {
  className?: string;
}) {
  return (
    <img
      src={parishLogo}
      alt="Sacred Heart of Jesus Christ Parish Logo"
      className={cn("rounded-full bg-white object-contain", className)}
    />
  );
}

"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Phone } from "lucide-react";
import { Button } from "../ui/button";
export function MobileActionBar() {
  const path = usePathname();
  if (path === "/book/" || path === "/book") return null;
  return (
    <nav
      aria-label="Booking"
      data-mobile-actions
      className="fixed inset-x-0 bottom-0 z-40 flex items-center gap-4 border-t bg-background px-5 pt-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))] md:hidden"
    >
      <Button asChild variant="ghost">
        <a href="tel:+13366550541">
          <Phone aria-hidden />
          Call
        </a>
      </Button>
      <Button asChild className="flex-1">
        <Link href="/book/">Check my dates</Link>
      </Button>
    </nav>
  );
}

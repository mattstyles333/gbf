"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Phone } from "lucide-react";
import { Button } from "../ui/button";
export function MobileActionBar({ chat }: { chat: React.ReactNode }) {
  const path = usePathname();
  const booking = path === "/book/" || path === "/book";
  if (booking && !chat) return null;
  return (
    <nav
      aria-label="Booking"
      data-mobile-actions
      className={`fixed inset-x-0 bottom-0 z-40 flex items-center border-t bg-background pt-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))] ${
        chat ? "justify-evenly gap-1 px-2 min-[375px]:gap-2 min-[375px]:px-5 md:contents" : "gap-4 px-5 md:hidden"
      }`}
    >
      <Button asChild variant="ghost" className={chat ? "md:hidden max-[375px]:has-[>svg]:px-2" : undefined}>
        <a href="tel:+13366550541">
          <Phone aria-hidden />
          Call
        </a>
      </Button>
      {chat}
      {!booking && (
        <Button asChild className="flex-1 md:hidden">
          <Link href="/book/">Check my dates</Link>
        </Button>
      )}
    </nav>
  );
}

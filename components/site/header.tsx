"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu } from "lucide-react";
import { Logo } from "../brand/logo";
import { nav, site } from "@/lib/site";
import { Button } from "../ui/button";
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuContent,
  NavigationMenuTrigger,
  NavigationMenuList,
  NavigationMenuLink,
} from "../ui/navigation-menu";
import {
  Sheet,
  SheetTrigger,
  SheetClose,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
} from "../ui/sheet";
import { Container } from "./section";

function DesktopNav() {
  return (
    <NavigationMenu
      aria-label="Main"
      viewport={false}
      className="hidden lg:flex"
    >
      <NavigationMenuList>
        {nav.map((item) => (
          <NavigationMenuItem key={item.href}>
            {item.children ? (
              <>
                <NavigationMenuTrigger className="h-11 px-3">
                  {item.label}
                </NavigationMenuTrigger>
                <NavigationMenuContent>
                  {item.children.map((link) => (
                    <NavigationMenuLink
                      key={link.href}
                      asChild
                      className="min-h-11 w-56 justify-center"
                    >
                      <Link href={link.href}>{link.label}</Link>
                    </NavigationMenuLink>
                  ))}
                </NavigationMenuContent>
              </>
            ) : (
              <NavigationMenuLink
                asChild
                className="min-h-11 justify-center px-3 font-medium"
              >
                <Link href={item.href}>{item.label}</Link>
              </NavigationMenuLink>
            )}
          </NavigationMenuItem>
        ))}
      </NavigationMenuList>
    </NavigationMenu>
  );
}
function MobileNav({ showBooking }: { showBooking: boolean }) {
  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button
          variant="ghost"
          aria-label="Open menu"
          size="icon"
          className="lg:hidden"
        >
          <Menu />
        </Button>
      </SheetTrigger>
      <SheetContent className="overflow-y-auto">
        <SheetHeader>
          <SheetTitle>{site.name}</SheetTitle>
          <SheetDescription className="sr-only">
            Site navigation
          </SheetDescription>
        </SheetHeader>
        <nav aria-label="Main" className="px-4 pb-8">
          {nav.map((item) => (
            <div key={item.href} className="border-t py-2">
              {item.children ? (
                <>
                  <h3 className="py-2 text-lg">{item.label}</h3>
                  {item.children.map((link) => (
                    <SheetClose key={link.href} asChild>
                      <Link
                        className="flex min-h-11 items-center hover:underline"
                        href={link.href}
                      >
                        {link.label}
                      </Link>
                    </SheetClose>
                  ))}
                </>
              ) : (
                <SheetClose asChild>
                  <Link
                    className="flex min-h-11 items-center font-heading text-lg font-bold hover:underline"
                    href={item.href}
                  >
                    {item.label}
                  </Link>
                </SheetClose>
              )}
            </div>
          ))}
          {showBooking && (
            <SheetClose asChild>
              <Button asChild>
                <Link href="/book/">Check my dates</Link>
              </Button>
            </SheetClose>
          )}
        </nav>
      </SheetContent>
    </Sheet>
  );
}
export function Header() {
  const path = usePathname();
  const showBooking = path !== "/book/" && path !== "/book";
  return (
    <header className="relative z-30 border-b bg-background">
      <Container className="flex min-h-16 items-center justify-between gap-3 lg:min-h-20">
        <Link
          href="/"
          className="flex min-h-11 items-center text-ocean-900"
        >
          <Logo />
        </Link>
        <DesktopNav />
        <div className="flex items-center gap-4">
          {showBooking && (
            <Button asChild className="hidden md:inline-flex">
              <Link href="/book/">Check my dates</Link>
            </Button>
          )}
          <MobileNav showBooking={showBooking} />
        </div>
      </Container>
    </header>
  );
}

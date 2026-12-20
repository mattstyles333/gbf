import { Logo } from "../brand/logo";
import Link from "next/link";
import { ChatLauncher } from "@/components/chat/chat-launcher";
import { site, nav } from "@/lib/site";
import { Container } from "./section";
import { RatingLine } from "./rating-line";
export function Footer() {
  return (
    <footer className="bg-ocean-950 py-16 text-sand-50 lg:py-24">
      <Container className="grid gap-8 md:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr] [&_a]:hover:underline">
        <div className="space-y-4">
          <Link
            href="/"
            className="inline-flex min-h-11 items-center"
          >
            <Logo inverse />
          </Link>
          <p>{site.address}</p>
          <RatingLine />
        </div>
        <nav aria-label="Footer" className="flex flex-col items-start">
          {[...nav, { label: "Gallery", href: "/gallery/" }].map((item) => (
            <Link
              key={item.href}
              className="flex min-h-11 items-center"
              href={item.href}
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <address className="flex flex-col items-start not-italic [&_a]:flex [&_a]:min-h-11 [&_a]:items-center">
          <Link className="font-semibold" href="/contact/">
            Contact us
          </Link>
          <a className="break-all" href={`mailto:${site.email}`}>
            {site.email}
          </a>
          <a className="underline" href="tel:+13366550541">
            USA {site.phoneUSA}
          </a>
          <a className="underline" href="tel:+16492416263">
            TCI {site.phoneTCI}
          </a>
          <a
            className="mt-4 underline"
            href="https://www.greatsailfishing.com/"
          >
            Sailfishing in Guatemala
          </a>
        </address>
      </Container>
      {process.env.NEXT_PUBLIC_CHATWOOT_BASE_URL?.trim() && process.env.NEXT_PUBLIC_CHATWOOT_WEBSITE_TOKEN?.trim() ? <ChatLauncher /> : null}
    </footer>
  );
}

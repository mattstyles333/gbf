import Link from "next/link";
import { Photo } from "@/components/site/photo";
import { RatingLine } from "@/components/site/rating-line";
import { Button } from "@/components/ui/button";
import { HeroVideo } from "./hero-video";
import { offers, site } from "@/lib/site";

export const poster = "/images/gallery/big-north-caicos-bonefish.jpg";
const sizes = "(min-width: 1024px) 50vw, 100vw";
const widths: number[] = JSON.parse(process.env.PHOTO_MANIFEST ?? "{}")[poster]?.widths ?? [];
const posterSet = widths.map(w => `${poster.replace("/images/", "/_img/").replace(".jpg", "")}-${w}.avif ${w}w`).join(", ");
const trip = offers.find((offer) => offer.featured)!;

export function Hero() {
  return (
    <section className="mx-auto grid max-w-[1200px] gap-x-8 gap-y-4 bg-background px-5 py-6 md:px-8 lg:grid-cols-2 lg:grid-rows-[auto_1fr] lg:py-8">
      {posterSet && <link rel="preload" as="image" type="image/avif" imageSrcSet={posterSet} imageSizes={sizes} fetchPriority="high" />}
      <div className="grid gap-3">
        <p className="text-sm">Guided bonefishing day trips from Providenciales</p>
        <h1>The local guide who puts you on bonefish.</h1>
        <p className="text-base leading-snug">Darrel grew up on Bottle Creek and has guided these flats for decades. Two anglers a boat, hard-bottom flats and creeks with no other anglers in sight, and a guide who spots the fish and tells you when to cast.</p>
      </div>
      <div className="contents text-sm lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:block">
        <div className="relative order-last -mx-5 aspect-[4/3] overflow-hidden md:mx-0">
          <Photo src={poster} alt="Two anglers with a bonefish beside the mangroves" priority
            width={1400} height={1281} sizes={sizes} className="size-full object-cover object-[50%_23%]" />
          <HeroVideo poster={poster} />
        </div>
        <div className="grid gap-2 lg:gap-4 lg:text-base">
          <RatingLine />
          <blockquote>“Darrel put me all over fish.” <cite className="whitespace-nowrap not-italic text-muted-foreground">Cullen H, Google</cite></blockquote>
          <blockquote>“a ‘bonefish whisperer’” <cite className="whitespace-nowrap not-italic text-muted-foreground">wheresmatt, Tripadvisor</cite></blockquote>
        </div>
      </div>
      <div className="grid content-start gap-3 border-t pt-4">
        <p className="text-base font-semibold">Ferry at 7:30 from Leeward. Fishing at 8. Back on Provo by about 5.</p>
        <div>
          <p className="text-xl font-semibold leading-tight">${trip.allInUsd} a boat for two, tax included (${trip.allInUsd / 2} each).</p>
          <p className="mt-1 text-sm text-muted-foreground">About $954 for two all in, with ferry and licences. <span className="lg:block">Sundays the first ferry is 8:00am.</span></p>
        </div>
        <div className="grid items-start gap-2 sm:grid-cols-[auto_1fr] sm:gap-4">
          <Button asChild><Link href={trip.cta.href}>{trip.cta.label}</Link></Button>
          <p className="text-sm">Tell us your Provo dates and we&apos;ll pick your best tide day. Nothing to pay now.</p>
        </div>
        <p className="text-sm">If we call off your trip for weather, your deposit comes back.</p>
        <div className="flex flex-wrap gap-x-6 text-sm underline-offset-4 [&_a]:inline-flex [&_a]:min-h-11 [&_a]:items-center [&_a]:underline">
          <Link href="/lodge/">Staying longer? Stay on the water →</Link>
          <a className="text-foreground" href="tel:+13366550541">Call {site.phoneUSA}</a>
        </div>
      </div>
    </section>
  );
}

import Link from "next/link";
import { Photo } from "@/components/site/photo";
import { RatingLine } from "@/components/site/rating-line";
import { Button } from "@/components/ui/button";
import { HeroVideo } from "./hero-video";
import { offers } from "@/lib/site";

export const poster = "/images/gallery/big-north-caicos-bonefish.jpg";
const trip = offers.find((offer) => offer.featured)!;

export function Hero() {
  return (
    <section className="grid bg-background lg:grid-cols-[1fr_minmax(0,568px)_minmax(0,568px)_1fr] lg:px-8">
      <div className="px-5 pt-8 pb-6 lg:col-start-2 lg:px-0 lg:py-16 lg:pr-12">
        <h1>Bonefish the flat across from your bed.</h1>
      </div>
      <div className="relative aspect-[3/2] overflow-hidden md:aspect-video lg:col-span-full lg:row-start-2 lg:-mx-8">
        <Photo src={poster} alt="Two anglers with a bonefish beside the mangroves" priority
          width={1400} height={1281} className="size-full object-cover object-[50%_23%] md:object-[50%_15%]" />
        <HeroVideo poster={poster} />
      </div>
      <div className="px-5 py-6 lg:col-start-3 lg:row-start-1 lg:self-center lg:px-0 lg:py-12 lg:pl-8">
        <p className="max-w-[54ch] text-lg leading-snug lg:text-xl">
          Four nights on Bottle Creek and one guided day with Darrel. ${trip.allInUsd.toLocaleString("en-US")} per angler with tax, based on two sharing.
        </p>
        <p className="mt-3 max-w-[48ch] text-muted-foreground">Fly into Providenciales, take the ferry to North Caicos, and we meet you at Sandy Point.</p>
        <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-1 border-t pt-4 text-sm">
          <Button asChild className="hidden md:inline-flex"><Link href="/book/">Check my dates</Link></Button>
          <Link className="inline-flex min-h-11 items-center underline underline-offset-4 max-md:order-last" href="/rates/#day">Staying on Provo? Book a guided day →</Link>
          <RatingLine />
        </div>
      </div>
    </section>
  );
}

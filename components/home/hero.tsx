import Link from "next/link";
import { Photo } from "@/components/site/photo";
import { RatingLine } from "@/components/site/rating-line";
import { Container } from "@/components/site/section";
import { Button } from "@/components/ui/button";
import { HeroVideo } from "./hero-video";
import { offers } from "@/lib/site";

export const poster = "/images/gallery/big-north-caicos-bonefish.jpg";
const trip = offers.find((offer) => offer.featured)!;

export function Hero() {
  return (
    <section className="relative flex items-end overflow-clip bg-ocean-950 text-sand-50">
      <div className="absolute inset-x-0 top-0 h-64 md:h-[42svh] [&_video]:object-top">
        <Photo src={poster} alt="Two anglers with a bonefish beside the mangroves" priority
          width={1400} height={1281} className="size-full object-cover object-[50%_34%] md:object-[50%_20%]" />
        <HeroVideo poster={poster} />
      </div>
      <div className="relative mt-56 w-full bg-ocean-950/95 py-8 md:mt-[36svh] lg:py-12">
        <Container className="lg:grid lg:grid-cols-[1.2fr_1fr] lg:items-center lg:gap-x-12">
          <h1 className="max-w-[18ch]">Bonefish the flat across from your bed.</h1>
          <div>
            <p className="mt-4 max-w-[54ch] text-lg text-pretty lg:mt-0 lg:text-xl">
              Four nights on Bottle Creek and one guided day with Darrel. ${trip.allInUsd.toLocaleString("en-US")} per angler with tax, based on two sharing.
            </p>
            <p className="mt-2 max-w-[48ch]">Fly into Providenciales, take the ferry to North Caicos, and we meet you at Sandy Point.</p>
            <div className="mt-3 flex flex-wrap items-center gap-x-6 gap-y-2 md:mt-6 md:mb-3">
              <Button asChild className="hidden border border-ocean-200 md:inline-flex"><Link href="/book/">Check my dates</Link></Button>
              <Link className="inline-flex min-h-11 items-center underline underline-offset-4" href="/rates/#day">Staying on Provo? Book a guided day →</Link>
            </div>
            <RatingLine />
          </div>
        </Container>
      </div>
    </section>
  );
}

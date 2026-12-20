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
    <section className="relative flex min-h-[80svh] items-end overflow-clip bg-ocean-950 text-sand-50">
      <Photo src={poster} alt="Two anglers with a bonefish beside the mangroves" priority
        width={1400} height={1281} className="absolute inset-x-0 top-0 h-72 w-full object-cover object-[50%_23%] md:h-full" />
      <HeroVideo poster={poster} />
      <div className="relative mt-36 w-full bg-linear-to-t from-ocean-950 from-60% via-ocean-950/85 via-85% to-transparent pt-24 pb-8 md:mt-0 md:from-0% md:pt-32 md:pb-16">
        <Container>
          <h1 className="max-w-[20ch] font-semibold text-balance">Bonefish the flat across from your bed.</h1>
          <p className="mt-4 max-w-[54ch] text-lg text-pretty lg:text-xl">
            Four nights on Bottle Creek and one guided day with Darrel. ${trip.allInUsd.toLocaleString("en-US")} per angler with tax, based on two sharing.
          </p>
          <p className="mt-2 max-w-[54ch]">Fly into Providenciales, take the ferry to North Caicos, and we meet you at Sandy Point.</p>
          <div className="mt-6 mb-3 flex flex-wrap items-center gap-x-6 gap-y-2">
            <Button asChild className="border border-ocean-200"><Link href="/book/">Check my dates</Link></Button>
            <Link className="inline-flex min-h-11 items-center underline underline-offset-4" href="/rates/#day">Staying on Provo? Book a guided day →</Link>
          </div>
          <RatingLine />
        </Container>
      </div>
    </section>
  );
}

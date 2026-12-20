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
    <section className="bg-aqua-4">
      <Container className="grid gap-x-8 gap-y-4 py-6 md:grid-cols-[1.12fr_1fr] md:gap-y-6 md:py-16 lg:gap-x-12">
        <h1 className="self-end">Bonefish the flat across from your bed.</h1>
        <div className="relative aspect-[5/3] overflow-hidden rounded-2xl rounded-tr-[40%] rounded-bl-[24%] shadow-sm md:col-start-2 md:row-span-2 md:row-start-1 md:aspect-auto md:min-h-96 md:[&_video]:object-left">
          <Photo
            src={poster}
            alt="Two anglers with a bonefish beside the mangroves"
            priority
            width={1400}
            height={1281}
            sizes="(min-width: 768px) 50vw, 100vw"
            className="absolute inset-0 size-full object-cover object-[50%_24%]"
          />
          <HeroVideo poster={poster} />
        </div>
        <div>
          <p className="max-w-[48ch] text-lg leading-snug lg:text-xl">
            Four nights on Bottle Creek and one guided day with Darrel. ${trip.allInUsd.toLocaleString("en-US")} per angler with tax, based on two sharing.
          </p>
          <p className="mt-2 max-w-[48ch]">Fly into Providenciales, take the ferry to North Caicos, and we meet you at Sandy Point.</p>
          <div className="mt-3 flex flex-wrap items-center gap-x-6 md:mt-6 md:mb-3 md:gap-y-2">
            <Button asChild size="lg" className="text-base"><Link href="/book/">Check my dates</Link></Button>
            <Link className="inline-flex min-h-11 items-center underline underline-offset-4 md:min-h-12" href="/rates/#day">Staying on Provo? Book a guided day →</Link>
          </div>
          <RatingLine />
        </div>
      </Container>
    </section>
  );
}

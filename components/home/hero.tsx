import Link from "next/link";
import { Photo } from "@/components/site/photo";
import { RatingLine } from "@/components/site/rating-line";
import { Container } from "@/components/site/section";
import { Button } from "@/components/ui/button";
import { HeroVideo } from "./hero-video";

export const poster = "/images/gallery/fishing-along-the-mangroves.jpg";

export function Hero() {
  return (
    <section className="relative flex min-h-[80svh] items-end overflow-clip bg-ocean-950 text-sand-50">
      <Photo src={poster} alt="Fishing along the mangroves on Bottle Creek" priority
        width={2000} height={1500} className="absolute inset-x-0 top-0 aspect-4/5 w-full object-cover md:aspect-video md:h-full" />
      <HeroVideo poster={poster} />
      <div className="relative w-full bg-linear-to-t from-ocean-950 from-40% via-ocean-950/70 via-80% to-transparent pt-32 pb-8 md:from-0% md:pb-16">
        <Container>
          <h1 className="max-w-[20ch] font-semibold text-balance">Bonefish the flat across from your bed.</h1>
          <p className="mt-4 max-w-[54ch] text-lg text-pretty lg:text-xl">
            Our lodge sits on Bottle Creek, North Caicos, across from our most productive flat. Four nights, a guided day with Darrel, then kayak the flats on your own tides. $1,250 per angler.
          </p>
          <p className="mt-2 text-sm">$1,400 with 12% TCI tax, based on two sharing.</p>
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

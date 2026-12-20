import Link from "next/link";
import { Photo } from "@/components/site/photo";
import { RatingLine } from "@/components/site/rating-line";
import { Button } from "@/components/ui/button";
import { HeroVideo } from "./hero-video";
import { AnswerBox } from "@/components/site/answer-box";
import { ferry, fishingHours, offers } from "@/lib/site";

export const poster = "/images/gallery/big-north-caicos-bonefish.jpg";
const trip = offers.find((offer) => offer.featured)!;

export function Hero() {
  return (
    <section className="grid bg-background lg:grid-cols-[1fr_minmax(0,568px)_minmax(0,568px)_1fr] lg:px-8">
      <div className="px-5 pt-8 pb-6 lg:col-start-2 lg:px-0 lg:py-16 lg:pr-12">
        <h1>Bonefish the empty flats of North Caicos, a ferry ride from Provo.</h1>
      </div>
      <div className="relative order-last aspect-[3/2] overflow-hidden md:aspect-video lg:col-span-full lg:row-start-2 lg:-mx-8">
        <Photo src={poster} alt="Two anglers with a bonefish beside the mangroves" priority
          width={1400} height={1281} className="size-full object-cover object-[50%_23%] md:object-[50%_15%]" />
        <HeroVideo poster={poster} />
      </div>
      <div className="px-5 pb-6 lg:col-start-3 lg:row-start-1 lg:self-center lg:px-0 lg:py-12 lg:pl-8">
        <AnswerBox>
          <p className="leading-snug lg:text-xl">Guided day: <strong>${trip.allInUsd} per boat</strong> · {trip.perAnglerNote}, tax included.</p>
          <p className="mt-3 max-w-[48ch] text-base text-muted-foreground lg:text-lg">
            Take the {ferry.crossingMinutes}-minute ferry from Leeward, Providenciales. We meet you at Sandy Point. Fish from {fishingHours} with tackle included. Ferry and licence extra.
          </p>
        </AnswerBox>
        <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-1 border-t pt-4 text-sm">
          <Button asChild><Link href={trip.cta.href}>{trip.cta.label}</Link></Button>
          <RatingLine />
          <Link className="inline-flex min-h-11 items-center underline underline-offset-4" href="/lodge/">Staying longer? Stay on the water →</Link>
        </div>
      </div>
    </section>
  );
}

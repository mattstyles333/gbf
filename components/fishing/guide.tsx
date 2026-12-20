import { ferry } from "@/lib/site";
import type { ReactNode } from "react";
import Link from "next/link";
import { PageHeader } from "@/components/site/page-header";
import { AnswerBox } from "@/components/site/answer-box";
import { Container, Section } from "@/components/site/section";
import { Photo } from "@/components/site/photo";
import { FaqList } from "@/components/site/faq-list";
import { CtaBand } from "@/components/site/cta-band";

export function Guide({
  title,
  answer,
  image,
  alt,
  children,
  faq,
}: {
  title: string;
  answer: string;
  image: string;
  alt: string;
  children: ReactNode;
  faq: { q: string; a: string }[];
}) {
  return (
    <>
      <div className="[&>section]:pb-0 [&_p:empty]:hidden">
        <PageHeader title={title} lead="" />
      </div>
      <Container className="pt-6 pb-16 lg:pb-24">
        <AnswerBox>{answer}</AnswerBox>
        <Photo
          src={image}
          alt={alt}
          priority
          width={1200}
          height={600}
          className="mt-8 aspect-[4/3] w-full rounded-xl object-cover md:aspect-[2/1]"
        />
      </Container>
      <Section ground="paper">
        <div className="space-y-16 [&_a]:inline-flex [&_a]:min-h-11 [&_a]:items-center [&_a]:underline [&_a]:underline-offset-4">
          {children}
        </div>
      </Section>
      <Section>
        <div className="max-w-3xl">
          <h2 className="mb-6">What else should I know?</h2>
          <FaqList items={faq} />
        </div>
      </Section>
      <CtaBand
        secondary={{ href: "/providenciales-bonefishing/", label: "Day trip from Provo →" }}
        heading="How do the tides look for your dates?"
        lead="Tell us when you’re coming and how you like to fish. If your dates have poor tides, we’ll tell you before you book."
      />
    </>
  );
}

export function Note({
  title,
  id,
  children,
  links = [],
}: {
  title: string;
  id?: string;
  children: ReactNode;
  links?: [string, string][];
}) {
  return (
    <section
      id={id}
      className="grid scroll-mt-24 gap-6 border-t pt-8 md:grid-cols-[2fr_3fr] md:gap-12"
    >
      <h2>{title}</h2>
      <div className="max-w-prose space-y-4 text-lg">
        {children}
        {links.length > 0 && (
          <div className="flex flex-wrap gap-x-6 text-base">
            {links.map(([label, path]) => (
              <Link key={path} href={path}>
                {label}
              </Link>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

export function Timeline() {
  return (
    <Note
      title="How does a guided day unfold, hour by hour?"
      links={[
        ["Getting here", "/travel/"],
        ["Where to fish by tide", "/fishing/tides/"],
      ]}
    >
      <p>
        <strong>Ferry arrival.</strong> We meet you at the {ferry.to} ferry terminal and take you
        to the boats. Sunday’s first ferry leaves Providenciales at 8am. Check
        Sunday and holiday times before booking.
      </p>
      <p>
        <strong>Usually around 8am.</strong> When conditions suit, we start by
        sight-fishing on foot.
      </p>
      <p>
        <strong>On the flats.</strong> Wade beside your guide in calf-deep water
        over firm sand. On softer or deeper ground, we can pole quietly into
        range in a classic flats skiff.
      </p>
      <p>
        <strong>About 2pm.</strong> We finish in time for the 4:30pm ferry back
        to Providenciales.
      </p>
    </Note>
  );
}

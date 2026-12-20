import Link from "next/link";
import type { ReactNode } from "react";
import { PageHeader } from "@/components/site/page-header";
import { AnswerBox } from "@/components/site/answer-box";
import { CtaBand } from "@/components/site/cta-band";
import { FaqList } from "@/components/site/faq-list";
import { Photo } from "@/components/site/photo";
import { Section, Container } from "@/components/site/section";

export function Guide({
  title,
  lead,
  answer,
  image,
  questions,
  links,
  children,
}: {
  title: string;
  lead: string;
  answer: string;
  image?: [string, string];
  questions?: [string, string][];
  links?: [string, string][];
  children?: ReactNode;
}) {
  return (
    <>
      <PageHeader title={title} lead={lead} />
      <Container className="-mt-12 grid items-start gap-8 pb-16 lg:-mt-16 lg:grid-cols-[3fr_2fr] lg:gap-16 lg:pb-24">
        <div className="contents min-w-0 lg:block lg:space-y-12">
          <AnswerBox>{answer}</AnswerBox>
          {children}
          {links && (
            <nav aria-label="Related pages" className="grid divide-y border-y">
              {links.map(([href, label]) => (
                <Link
                  key={href}
                  href={href}
                  className="flex min-h-11 items-center justify-between gap-4 py-3 font-medium hover:underline"
                >
                  {label}
                  <span aria-hidden>→</span>
                </Link>
              ))}
            </nav>
          )}
        </div>
        {image && (
          <Photo
            src={"/images/" + image[0]}
            alt={image[1]}
            width={800}
            height={600}
            priority
            className="col-start-1 row-start-2 h-auto w-full rounded-xl lg:sticky lg:top-24 lg:col-start-2 lg:row-start-1"
          />
        )}
      </Container>
      {questions && (
        <Section ground="paper">
          <div className="max-w-prose space-y-6">
            <h2>What else should I know?</h2>
            <FaqList items={questions.map(([q, a]) => ({ q, a }))} />
          </div>
        </Section>
      )}
      <CtaBand
        secondary={{ href: "/providenciales-bonefishing/", label: "Day trip from Provo →" }}
        heading="Which dates suit the tides?"
        lead="Tell us when you can fish. If your dates have poor tides, we’ll tell you before you book."
      />
    </>
  );
}

export function Notes({ items }: { items: [string, string, string?][] }) {
  return items.map(([heading, text, id]) => (
    <section key={heading} id={id} className="scroll-mt-24 space-y-4">
      <h2>{heading}</h2>
      <p className="leading-relaxed">{text}</p>
    </section>
  ));
}

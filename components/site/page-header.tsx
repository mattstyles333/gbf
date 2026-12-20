import Link from "next/link";
import { site } from "@/lib/site";
import { JsonLd } from "./json-ld";
import { Photo } from "./photo";
import { Section } from "./section";
export function PageHeader({
  title,
  lead,
  image,
  crumbs,
}: {
  title: string;
  lead: string;
  image?: { src: string; alt: string };
  crumbs?: { name: string; path: string }[];
}) {
  return (
    <Section>
      {crumbs?.length ? (
        <>
          <nav
            aria-label="Breadcrumb"
            className="mb-6 flex flex-wrap gap-3 text-sm text-muted-foreground"
          >
            {crumbs.map(({ name, path }, i) => (
              <span key={path}>
                {i > 0 && <span aria-hidden="true">/ </span>}
                <Link className="inline-flex min-h-6 underline" href={path}>
                  {name}
                </Link>
              </span>
            ))}
          </nav>
          <JsonLd
            data={{
              "@context": "https://schema.org",
              "@type": "BreadcrumbList",
              itemListElement: crumbs.map(({ name, path }, i) => ({
                "@type": "ListItem",
                position: i + 1,
                name,
                item: site.baseUrl + path,
              })),
            }}
          />
        </>
      ) : null}
      <h1>{title}</h1>
      <p className="mt-6 max-w-[54ch] text-lg">{lead}</p>
      {image && (
        <Photo
          {...image}
          width={1200}
          height={600}
          priority
          className="mt-8 aspect-video w-full rounded-xl object-cover"
        />
      )}
    </Section>
  );
}

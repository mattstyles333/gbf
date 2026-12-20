import { Guide, Note } from "@/components/fishing/guide";
import { JsonLd } from "@/components/site/json-ld";
import { Photo } from "@/components/site/photo";
import { site } from "@/lib/site";
import { pageMetadata } from "@/lib/seo";
const title = "Where to Bonefish in Turks & Caicos: Bottle Creek Guide";
const path = "/where-to-bonefish-turks-caicos/";
const image = "/images/gallery/bottle-creek-aerial-map.png";
const description =
  "Find moving water on Bottle Creek throughout the day. Learn how to choose flats by wind, light and tide, and what to wear for wading.";
export const metadata = pageMetadata({ title, path, image, description });
export default function Where() {
  return (
    <Guide
      title="Where to bonefish in the Turks & Caicos"
      image="/images/gallery/typical-flat-in-better.jpg"
      alt="Shallow water over the Bottle Creek flats"
      answer="Try Bottle Creek on North Caicos for year-round bonefishing. Several ocean inlets feed a broad network of shallow flats. Tide times can differ by up to about 3.5 hours across the creek. Move between flats to find feeding fish rather than waiting for one tide window."
      faq={[
        {
          q: "Does every flat flood together?",
          a: "No. One can still be draining while another fills.",
        },
        {
          q: "Do I need heavy wading boots?",
          a: "No. Light footwear protects against occasional rough patches and keeps you cooler.",
        },
        {
          q: "Does the month matter most?",
          a: "Local knowledge and moving with the conditions often matter more than the month you visit.",
        },
      ]}
    >
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Article",
          headline: title,
          description,
          image: site.baseUrl + image,
          mainEntityOfPage: site.baseUrl + path,
          author: { "@type": "Organization", name: site.name },
          publisher: { "@type": "Organization", name: site.name },
        }}
      />
      <Note id="why-bottle-creek" title="What makes Bottle Creek consistent?">
        <p>
          Channels connect extensive flats and mangrove edges to the ocean. The
          different angles of the flats offer shelter as winds change.
        </p>
        <p id="tidal-system">
          Water enters and leaves through several openings. There’s almost
          always moving water somewhere, even when the tide stops on the flat
          you’re fishing.
        </p>
        <p id="what-this-means">
          You can fish an incoming tide in one area and an outgoing tide in
          another.
        </p>
      </Note>
      <Photo
        src={image}
        alt="Aerial map of Bottle Creek flats and channels"
        width={1200}
        height={630}
        className="h-auto w-full rounded-xl"
      />
      <Note
        id="how-we-fish"
        title="How do we choose the next flat?"
        links={[["Where to fish by tide", "/fishing/tides/"]]}
      >
        <p id="consistency">
          Bonefish feed as they move between channels and flats. We follow those
          movements through the day, matching each location to its tide stage,
          wind and light.
        </p>
        <p id="location-matters">
          A large fishing area with staggered tides gives us options beyond a
          single short fishing window.
        </p>
      </Note>
      <Note
        id="flats"
        title="What’s underfoot?"
        links={[["What to wear bonefishing", "/what-to-wear-bonefishing/"]]}
      >
        <p>
          Look for cruising and tailing fish in clear shallows over firm sand
          and light turtle grass.
        </p>
        <p id="wading">
          We mostly fish from the boat, but a short wade can help. Teva-style
          sandals and neoprene socks protect against shell, coral and rough
          patches.
        </p>
      </Note>
      <Note
        id="more-guides"
        title="How should I plan my trip?"
        links={[
          ["Best time to bonefish", "/learn/seasons/"],
          ["DIY fishing", "/diy/"],
          ["Fishing trips", "/rates/"],
        ]}
      >
        <p id="plan-trip">
          Tell us your dates and experience level so we can suggest how to fish
          Bottle Creek.
        </p>
      </Note>
    </Guide>
  );
}

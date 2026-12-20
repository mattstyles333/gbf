import { site } from "@/lib/site";

export function Contact({ mailto = `mailto:${site.email}` }: { mailto?: string }) {
  return (
    <div className="flex flex-col items-start underline underline-offset-4 [&_a]:inline-flex [&_a]:min-h-11 [&_a]:items-center">
      <a href={mailto}>{site.email}</a>
      <a href={`tel:+1${site.phoneUSA.replace(/\D/g, "")}`}>USA {site.phoneUSA}</a>
      <a href={`tel:+1${site.phoneTCI.replace(/\D/g, "")}`}>Turks &amp; Caicos {site.phoneTCI}</a>
    </div>
  );
}

export function Help() {
  return (
    <aside className="border-t pt-6 lg:sticky lg:top-32">
      <h2 className="mb-4">Questions?</h2>
      <Contact />
    </aside>
  );
}

import { Link } from "@tanstack/react-router";
import { SiteHeader } from "./SiteHeader";
import { SiteFooter } from "./SiteFooter";
import { SeoJsonLd, getBreadcrumbSchema, getFaqSchema, getServiceSchema, SITE_URL } from "./SeoJsonLd";
import { brandRepairGuides, type BrandRepairKey } from "../content/brand-repair-guides";

export function brandRepairHead(brand: BrandRepairKey) {
  const name = brandRepairGuides[brand].name;
  const title = `${name} Phone Repair in Mumbai | Revora`;
  const description = `Ask Revora about ${name} phone repair in Mumbai. Share your exact model and symptoms to discuss assessment, parts and service availability.`;
  const url = `${SITE_URL}/${brand}-repair`;
  return {
    meta: [
      { title }, { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:url", content: url },
    ],
    links: [{ rel: "canonical", href: url }],
  };
}

export function BrandRepairGuide({ brand }: { brand: BrandRepairKey }) {
  const guide = brandRepairGuides[brand];
  const url = `${SITE_URL}/${brand}-repair`;
  const faqs = [
    { question: guide.question, answer: guide.answer },
    { question: "How is the repair estimate confirmed?", answer: "Share the model and symptoms with Revora. Parts availability and the fault can affect the estimate. Confirm the terms before approving work." },
    { question: "Should I back up my phone before repair?", answer: "Back up accessible data before handing over the phone. Ask what access is needed for testing." },
  ];
  return (
    <div className="min-h-screen bg-background text-ink flex flex-col">
      <SeoJsonLd schema={[
        getBreadcrumbSchema([{ name: "Home", url: SITE_URL }, { name: "Phone repair", url: `${SITE_URL}/repair` }, { name: guide.name, url }]),
        getServiceSchema({ name: `${guide.name} phone repair`, description: `Phone repair assessment enquiries for ${guide.name} devices in Mumbai.`, url }),
        getFaqSchema(faqs),
      ]} />
      <SiteHeader />
      <main className="mx-auto w-full max-w-4xl flex-1 px-4 py-10 sm:px-6 space-y-8">
        <nav aria-label="Breadcrumb" className="text-sm text-muted">
          <Link to="/">Home</Link> / <Link to="/repair">Phone repair</Link> / {guide.name}
        </nav>
        <section className="space-y-4">
          <h1 className="text-3xl font-bold sm:text-5xl">{guide.name} phone repair in Mumbai</h1>
          <p className="text-lg text-muted">Ask Revora about assessment for your {guide.name} phone. Share the exact model, symptoms and locality to confirm available options and terms.</p>
          <Link to="/contact" className="inline-flex rounded-lg bg-brand px-5 py-3 font-semibold text-white">Contact Revora</Link>
        </section>
        <section className="space-y-3">
          <h2 className="text-2xl font-bold">Before requesting an assessment</h2>
          <p className="text-muted">{guide.detail}</p>
        </section>
        <section className="space-y-4">
          <h2 className="text-2xl font-bold">Frequently asked questions</h2>
          {faqs.map(({ question, answer }) => <div key={question} className="space-y-1"><h3 className="font-semibold">{question}</h3><p className="text-muted">{answer}</p></div>)}
        </section>
        <section>
          <h2 className="text-2xl font-bold">Related services</h2>
          <ul className="mt-3 flex flex-wrap gap-5 text-brand underline">
            <li><Link to="/screen-repair">Screen repair</Link></li>
            <li><Link to="/battery-replacement">Battery replacement</Link></li>
            <li><Link to="/charging-port-repair">Charging port repair</Link></li>
          </ul>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}

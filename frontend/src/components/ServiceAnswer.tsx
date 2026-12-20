import { Link } from "@tanstack/react-router";
import { searchServices, type SearchServiceKey } from "../content/search-services";
import { siteConfig } from "../config/siteConfig";

const relatedPages = {
  "mobile-repair-mumbai": "Mobile repair in Mumbai",
  "screen-repair": "Screen replacement",
  "battery-replacement": "Battery replacement",
  "charging-port-repair": "Charging port repair",
  "phone-repair-thane": "Phone repair in Thane",
  "repair": "Phone repair",
  "sell-phone": "Sell a dead phone",
  "sell-dead-phone": "Dead phone buyback",
  "dead-phone-repair": "Dead phone repair",
  "fix-or-sell": "Repair or sell your phone",
  "phone-not-turning-on": "Phone not turning on",
  "how-we-wipe-your-data": "Device data handling",
} as const;

export function serviceHead(service: SearchServiceKey) {
  const { title, description } = searchServices[service];
  const url = `${siteConfig.siteUrl}/${service}`;
  return {
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:url", content: url },
      { property: "og:type", content: "website" },
      { property: "og:image", content: `${siteConfig.siteUrl}/images/revora-logo-horizontal.png` },
      { name: "twitter:card", content: "summary" },
    ],
    links: [{ rel: "canonical", href: url }],
  };
}

export function ServiceAnswer({ service }: { service: SearchServiceKey }) {
  return <p className="mx-auto mt-4 max-w-3xl text-base leading-relaxed text-muted">{searchServices[service].answer}</p>;
}

export function RelatedServices({ service }: { service: SearchServiceKey }) {
  const content = searchServices[service];
  return (
    <section aria-label="Assessment steps and related services" className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
      <h2 className="text-2xl font-bold text-ink">What to do next</h2>
      <ol className="mt-4 list-decimal space-y-2 pl-6 text-base text-muted">
        {content.steps.map((step) => <li key={step}>{step}</li>)}
      </ol>
      <h2 className="mt-8 text-xl font-bold text-ink">Related information</h2>
      <ul className="mt-3 flex flex-wrap gap-x-6 gap-y-3">
        {content.related.map((slug) => (
          <li key={slug}>
            <Link to={`/${slug}`} className="font-semibold text-brand underline underline-offset-4 focus-ring">
              {relatedPages[slug]}
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

import React from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteHeader } from "../components/SiteHeader";
import { SiteFooter } from "../components/SiteFooter";
import { SeoJsonLd, getBreadcrumbSchema, SITE_URL } from "../components/SeoJsonLd";
import { ArrowRight, Wrench, ShoppingBag } from "lucide-react";
import { siteConfig } from "../config/siteConfig";

export const Route = createFileRoute("/fix-or-sell")({
  head: () => ({
    meta: [
      { title: "Fix or Sell a Broken Phone? Repair Guide | Revora" },
      { name: "description", content: "Compare a phone repair estimate with the value of a working device. Learn what to check before repairing or selling a phone." },
      { property: "og:title", content: "Fix or Sell a Broken Phone? Repair Guide | Revora" },
      { property: "og:description", content: "Compare repair costs, device condition and buyback eligibility before deciding what to do with a broken phone." },
      { property: "og:url", content: `${SITE_URL}/fix-or-sell` },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: `${SITE_URL}/fix-or-sell` }],
  }),
  component: FixOrSellPage,
});

function FixOrSellPage() {
  const breadcrumbSchema = getBreadcrumbSchema([
    { name: "Home", url: SITE_URL },
    { name: "Fix or Sell", url: `${SITE_URL}/fix-or-sell` },
  ]);

  const articleSchema = {
    "@type": "Article",
    "@id": `${SITE_URL}/fix-or-sell#article`,
    headline: "Should I Fix or Sell My Broken Phone?",
    description: "Compare the real costs of repair versus purchasing a brand new smartphone.",
    author: { "@type": "Organization", name: siteConfig.brandName },
    publisher: { "@id": `${SITE_URL}/#org` },
    datePublished: "2026-10-09T00:00:00+00:00",
    dateModified: "2026-10-09T00:00:00+00:00",
  };

  return (
    <div className="min-h-screen bg-background text-ink flex flex-col selection:bg-brand selection:text-white">
      <SeoJsonLd schema={[breadcrumbSchema, articleSchema]} />
      <SiteHeader />

      <main className="flex-1">
        <div className="border-b border-line bg-white py-3">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-[13px] text-muted flex items-center gap-2">
            <Link to="/" className="hover:text-brand transition-colors p-1">Home</Link>
            <span>/</span>
            <span className="text-brand font-bold p-1">Repair Economics Guide</span>
          </div>
        </div>

        <article className="py-12 md:py-16 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl md:text-5xl font-black text-ink leading-tight mb-6">
            Should I fix my broken phone or sell it and buy new?
          </h1>

          <p className="text-[16px] md:text-[18px] text-ink leading-relaxed font-medium bg-brand-50 border border-brand-200 p-6 rounded-2xl mb-10">
            Repair can make sense when the fault is understood and the estimated cost fits your budget. If the phone will not power on, you can also ask Revora about buyback assessment. Compare the repair estimate, the value of a working phone and how long you plan to keep it.
          </p>

          <div className="mb-10 overflow-hidden rounded-2xl border border-line bg-white shadow-sm">
            <table className="w-full text-left text-[14px] md:text-[15px]">
              <tbody>
                <tr className="border-b border-line"><th className="bg-background py-4 px-6 w-1/3 font-bold text-ink">When to Repair</th><td className="py-4 px-6 text-muted">Screen damage, battery degradation, broken cameras, charging ports.</td></tr>
                <tr className="border-b border-line"><th className="bg-background py-4 px-6 font-bold text-ink">When to Sell</th><td className="py-4 px-6 text-muted">Phone will not power on and the repair estimate is too high for your needs. Ask about buyback eligibility.</td></tr>
                <tr className="border-b border-line"><th className="bg-background py-4 px-6 font-bold text-ink">Repair Timeline</th><td className="py-4 px-6 text-muted">Prompt service upon inspection</td></tr>
                <tr><th className="bg-background py-4 px-6 font-bold text-ink">Payout Timeline</th><td className="py-4 px-6 text-muted">Confirm any buyback offer and payment terms before handover</td></tr>
              </tbody>
            </table>
          </div>

          <h2 className="text-2xl font-bold text-ink mb-6">Compare the repair estimate</h2>
          <p className="text-[15px] md:text-[16px] text-muted leading-relaxed mb-6">
            Ask which part needs replacing, what the total estimate includes and whether the part supports features such as fingerprint recognition. Compare the estimate with the cost of a suitable replacement phone and consider the condition of the battery and other components.
          </p>

          <h2 className="text-2xl font-bold text-ink mb-6">When a phone will not turn on</h2>
          <p className="text-[15px] md:text-[16px] text-muted leading-relaxed mb-6">
            A black screen can have several causes, so ask for an assessment before deciding. Revora accepts buyback enquiries for phones that will not power on. If the device still starts, discuss repair options instead.
          </p>

          <h2 className="text-2xl font-bold text-ink mb-6">Device Replacement Considerations</h2>
          <p className="text-[15px] md:text-[16px] text-muted leading-relaxed mb-6">
            If your phone is truly beyond economical repair, choosing a certified pre-owned device allows you to avoid the steep initial depreciation hit of buying brand new.
          </p>

          <div className="mt-12 p-6 md:p-8 rounded-3xl bg-brand hover:bg-brand-600 transition text-white shadow-sm flex flex-col sm:flex-row items-center justify-between gap-6">
            <div>
              <h3 className="text-xl font-bold mb-2">Check the repair cost now</h3>
              <p className="text-[14px] text-white/90">Share your model, symptoms and locality to discuss an assessment.</p>
            </div>
            <Link to="/repair" className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white text-ink font-bold text-[15px] transition focus-ring shadow-sm whitespace-nowrap">
              <Wrench className="w-5 h-5 text-brand" /> Repair Estimator
            </Link>
          </div>

          <div className="text-[13px] text-muted border-t border-line pt-6 mt-12 flex justify-between items-center">
            <span>Repair and buyback guidance</span>
            <Link to="/blog" className="font-bold text-brand hover:underline p-2 -m-2">Back to Guides</Link>
          </div>
        </article>
      </main>

      <SiteFooter />
    </div>
  );
}

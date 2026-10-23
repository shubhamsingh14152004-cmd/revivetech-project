import React, { useState } from"react";
import { createFileRoute, Link } from"@tanstack/react-router";
import heroPhone from"../assets/hero-phone.jpg";
import { TradeInCalculator } from"../components/TradeInCalculator";
import { DiagnosticWizard } from"../components/DiagnosticWizard";
import { FaqSection } from"../components/FaqSection";
import { ExperienceHighlights } from "../components/ExperienceHighlights";
import { CustomerNames } from "../components/CustomerNames";
import { FloatingDock } from"../components/FloatingDock";
import { WhatsAppIcon } from"../components/WhatsAppIcon";
import { api } from"../services/api";
import {
 Sparkles,
 Zap,
 ShieldCheck,
 Truck,
 IndianRupee,
 Wrench,
 CheckCircle2,
 PhoneCall,
 Phone,
 Send,
 Star,
 MapPin,
 Clock,
 ArrowRight,
 Lock,
 Loader2,
 Gift,
 X,
} from"lucide-react";
import { toast } from"sonner";
import { SiteHeader } from"../components/SiteHeader";
import { SiteFooter } from"../components/SiteFooter";
import {
 SeoJsonLd,
 getLocalBusinessSchema,
 getWebSiteSchema,
 SITE_URL,
} from"../components/SeoJsonLd";
import { waHref } from"../lib/whatsapp";
import { siteConfig } from"../config/siteConfig";

export const Route = createFileRoute("/")({
 head: () => ({
    meta: [
      {
        title: "Expert Mobile Repair Services | Revora Mumbai",
      },
      {
        name: "description",
        content:
          "With over 7 years of mobile repair expertise and 1,200+ repairs completed, we focus on reliable service, quality workmanship, and customer satisfaction.",
      },
      {
        name: "keywords",
        content:
          "Revora, phone repair Mumbai, doorstep mobile repair, sell dead phone Mumbai, dead phone buyback",
      },
      {
        property: "og:title",
        content: "Expert Mobile Repair Services | Revora Mumbai",
      },
      {
        property: "og:description",
        content:
          "With over 7 years of mobile repair expertise and 1,200+ repairs completed, we focus on reliable service, quality workmanship, and customer satisfaction.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://www.sellrepairphone.org/" },
      { property: "og:image", content: "https://www.sellrepairphone.org/images/revora-logo-horizontal.png" },
      { name: "twitter:card", content: "summary_large_image" },
      {
        name: "twitter:title",
        content: "Revora | Sell Old Phones & Doorstep Mobile Repair",
      },
      {
        name: "twitter:description",
        content:
          "Sell your smartphone or book doorstep mobile repair with Revora across Mumbai, Navi Mumbai and Thane. Request a direct quote and pickup on WhatsApp.",
      },
      { name: "twitter:image", content: "https://www.sellrepairphone.org/images/revora-logo-horizontal.png" },
    ],
    links: [
      { rel: "canonical", href: "https://www.sellrepairphone.org/" },
      { rel: "preload", as: "image", href: heroPhone, fetchPriority: "high" },
    ],
  }),
 component: Index,
});

function Index() {
 const [activeTab, setActiveTab] = useState<"sell" |"repair" |"triage">("sell");
 const [isVideoMounted, setIsVideoMounted] = useState(false);

 React.useEffect(() => {
   setIsVideoMounted(true);
 }, []);

 // Custom Quote Form state
 const [quoteName, setQuoteName] = useState("");
 const [quotePhone, setQuotePhone] = useState("");
 const [quoteModel, setQuoteModel] = useState("");
 const [quoteService, setQuoteService] = useState("Sell your dead phone");
 const [quoteDetails, setQuoteDetails] = useState("");
 const [isSubmittingQuote, setIsSubmittingQuote] = useState(false);

 // Repair request modal state
 const [isRepairModalOpen, setIsRepairModalOpen] = useState(false);
 const [repairCustomerName, setRepairCustomerName] = useState("");
 const [repairPhone, setRepairPhone] = useState("");
 const [repairModel, setRepairModel] = useState("");
 const [repairIssue, setRepairIssue] = useState("");
 const [repairAddress, setRepairAddress] = useState("");
 const [isSubmittingRepair, setIsSubmittingRepair] = useState(false);

 const openRepairPopup = () => {
 setQuoteService("Repair your phone");
 setIsRepairModalOpen(true);
 };

 const handleRepairModalSubmit = async (e: React.FormEvent) => {
 e.preventDefault();
 if (!repairCustomerName || !repairPhone) {
 toast.error("Please provide your name and phone number");
 return;
 }
 setIsSubmittingRepair(true);
 try {
 const response = await api.submitRepairRequest({
 customerName: repairCustomerName.trim(),
 phoneNumber: repairPhone.trim(),
 phoneModel: repairModel.trim() ||"Phone Repair",
 serviceType:"Repair your phone",
 problemDescription: repairIssue.trim() || "General repair enquiry",
 address: repairAddress.trim(),
 preferredOption:"Phone repair assessment",
 });

 const ticket =
 response.data?.ticketNumber ||
 `RT-REP-${Math.floor(1000 + Math.random() * 9000)}`;
 toast.success(`Repair request submitted · Ref #${ticket}`, {
 description: `Revora will follow up about your repair enquiry at ${repairPhone}.`,
 duration: 7000,
 });

 setIsRepairModalOpen(false);
 setRepairCustomerName("");
 setRepairPhone("");
 setRepairModel("");
 setRepairIssue("");
 setRepairAddress("");
 } catch (err: any) {
 toast.error("Booking Failed", {
 description: err.message ||"Could not submit repair booking.",
 });
 } finally {
 setIsSubmittingRepair(false);
 }
 };

 const handleCustomQuoteSubmit = async (e: React.FormEvent) => {
 e.preventDefault();
 if (!quoteName || !quotePhone) {
 toast.error("Please fill in your name and phone number");
 return;
 }
 setIsSubmittingQuote(true);
 try {
 const response = await api.submitRepairRequest({
 customerName: quoteName,
 phoneNumber: quotePhone,
 phoneModel: quoteModel ||"Custom Phone Model",
 serviceType: quoteService,
 problemDescription: quoteDetails,
 });

 const ticket = response.data?.ticketNumber || `RT-Priority-${Math.floor(1000 + Math.random() * 9000)}`;
 toast.success(`Enquiry submitted · Ref #${ticket}`, {
 description: `Revora will follow up about your phone enquiry at ${quotePhone}.`,
 duration: 6000,
 });
 setQuoteName("");
 setQuotePhone("");
 setQuoteModel("");
 setQuoteDetails("");
 } catch (err: any) {
 toast.error("Submission Failed", {
 description: err.message ||"Could not submit quote request to server.",
 });
 } finally {
 setIsSubmittingQuote(false);
 }
 };

 const localBusinessSchema = getLocalBusinessSchema();
 const websiteSchema = getWebSiteSchema();

 return (
 <div className="min-h-screen w-full bg-background text-ink selection:bg-brand selection:text-white pb-24">
 <SeoJsonLd schema={[localBusinessSchema, websiteSchema]} />
 <SiteHeader onOpenRepairModal={openRepairPopup} />

 <main id="main-content">
 {/* Hero Section */}
 <section className="mx-auto max-w-7xl px-4 sm:px-6 pt-8 pb-10 md:pt-14 md:pb-16 overflow-hidden">
 <div className="grid items-center gap-8 lg:gap-12 lg:grid-cols-12">
 {/* Left Column (Text & CTAs) */}
 <div className="lg:col-span-7 flex flex-col items-start text-left">
 <div className="inline-flex items-center gap-2 rounded-full bg-brand-tint px-3.5 py-1.5 text-xs font-semibold tracking-wide text-brand-ink border border-brand/30">
 <span className="h-2 w-2 rounded-full bg-brand shrink-0" />
          <span>Phone repair and buyback · Mumbai region</span>
 </div>

 <h1 className="mt-5 text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold leading-[1.1] tracking-tight text-ink">
 Expert Mobile Repair Services <span className="text-brand block sm:inline">You Can Trust</span>
 </h1>

 <p className="mt-4 max-w-xl text-sm sm:text-base md:text-lg leading-relaxed text-muted">
            With over 7 years of mobile repair expertise and 1,200+ repairs completed, we focus on reliable service, quality workmanship, and customer satisfaction.
 </p>

 {/* Quick Action CTA Buttons */}
 <div className="mt-7 flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full sm:w-auto">
 <a
 href="#sell-calculator"
 className="inline-flex items-center justify-center gap-2 rounded-full bg-brand hover:bg-brand-ink px-6 py-3.5 text-sm font-bold text-white shadow-md transition cursor-pointer text-center"
 >
 <IndianRupee className="h-4 w-4 text-white" />
 <span>Sell Dead Phone (WhatsApp Quote)</span>
 </a>
 <button
 type="button"
 onClick={openRepairPopup}
 className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-6 py-3.5 text-sm font-bold text-ink hover:bg-background transition border border-line hover:border-brand cursor-pointer shadow-xs text-center"
 >
 <Wrench className="h-4 w-4 text-brand" />
          <span>Ask About Phone Repair</span>
 </button>
 </div>

 {/* Direct Helpline & WhatsApp */}
 <div className="mt-5 flex flex-wrap items-center gap-2.5 text-xs">
 <span className="text-muted font-medium">Direct Support:</span>
 <a
 href="tel:8591770877"
 className="inline-flex items-center gap-1.5 rounded-full bg-white hover:bg-background px-3 py-1 font-bold text-ink border border-line transition hover:text-brand"
 title="Call 8591770877"
 >
 <PhoneCall className="h-3.5 w-3.5 text-brand" />
 <span>8591770877</span>
 </a>
 <a
 href={waHref("GENERAL")}
 target="_blank"
 rel="noopener noreferrer"
 className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 hover:bg-emerald-100 px-3 py-1 font-bold text-emerald-800 border border-emerald-200 transition"
 title="WhatsApp 8591770877"
 >
 <WhatsAppIcon className="h-3.5 w-3.5 fill-emerald-800" />
 <span>WhatsApp</span>
 </a>
 </div>

 {/* Service area and contact details */}
 <div className="mt-8 border-t border-line pt-5 w-full text-sm text-muted">
 <p className="font-semibold text-ink">Phone repair and dead-phone buyback in {siteConfig.serviceAreas.join(", ")}</p>
 <p className="mt-1">Contact us to confirm current service availability for your area.</p>
 </div>
 </div>

 {/* Right Column (Hero Visual Card with Straight, Upright Cartoon Video - Watermark Clipped) */}
 <div className="lg:col-span-5 relative mx-auto w-full max-w-md lg:max-w-none">
 <div className="relative rounded-3xl bg-white p-2.5 sm:p-3 border border-line shadow-lg overflow-hidden">
 <div className="relative w-full overflow-hidden rounded-2xl border border-line bg-brand-ink/5">
 <div className="relative w-full overflow-hidden rounded-2xl aspect-[4/3] sm:aspect-square lg:aspect-[4/3]">
 {isVideoMounted ? (
 <video
 src="/videos/revora-animation.mp4"
 poster={heroPhone}
 autoPlay
 muted
 loop
 playsInline
 preload="none"
 aria-label="Animation showing the phone repair process"
 tabIndex={-1}
 className="w-full h-full object-cover scale-[1.09] -translate-x-[2%] -translate-y-[2%] rounded-2xl block mx-auto"
 >
 Your browser does not support the video tag.
 </video>
 ) : (
 <img
 src={heroPhone}
 alt="Revora phone repair process animation poster"
 width={623}
 height={779}
 fetchPriority="high"
 decoding="async"
 className="w-full h-full object-cover scale-[1.09] -translate-x-[2%] -translate-y-[2%] rounded-2xl block mx-auto"
 />
 )}
 </div>
  <Link
    to="/doorstep-phone-service-video"
    className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-brand hover:text-brand-ink transition-colors focus-ring rounded-md"
  >
    Watch how doorstep phone handoff works <ArrowRight className="h-4 w-4" aria-hidden="true" />
  </Link>
 </div>
 </div>
 </div>
 </div>
 </section>

 <ExperienceHighlights />

 {/* Interactive Tabs Navigation Hub */}
 <section className="mx-auto max-w-6xl px-5 py-6">
 <div className="flex flex-wrap items-center justify-center gap-2 rounded-3xl bg-white p-2 border border-line shadow-xs">
 {[
 { id:"sell", label:"Value & Sell Dead Phone", target:"sell-calculator" },
 { id:"repair", label:"Repair & Priority Quote", target:"quote" },
 { id:"triage", label:"Diagnostic Triage", target:"diagnostic-triage" },
 ].map((tab) => (
 <a
 key={tab.id}
 href={`#${tab.target}`}
 onClick={() => setActiveTab(tab.id as any)}
 className={`rounded-2xl px-4 py-2.5 text-xs font-bold transition cursor-pointer ${activeTab === tab.id
 ?"bg-brand text-white shadow-xs"
 :"text-ink hover:bg-background"
 }`}
 >
 {tab.label}
 </a>
 ))}
 </div>
 </section>

 {/* SECTION 1: Instant Trade-In Valuation Calculator */}
 <section id="sell-calculator" className="mx-auto max-w-6xl px-5 py-10 scroll-mt-24">
 <div id="sell" className="scroll-mt-24">
 <TradeInCalculator />
 </div>
 </section>

 {/* SECTION 2: AI Phone Diagnostic & Triage Troubleshooter */}
 <section id="diagnostic-triage" className="mx-auto max-w-6xl px-5 py-10 scroll-mt-24">
 <DiagnosticWizard />
 </section>

 {/* SECTION 8: Searchable FAQ Accordion */}
 <section id="faq" className="mx-auto max-w-6xl px-5 py-10 scroll-mt-24">
 <FaqSection />
 </section>

 <CustomerNames />

 {/* SECTION 9: Quote and service enquiry form */}
 <section id="quote" className="mx-auto max-w-6xl px-5 py-12 scroll-mt-24">
 {/* Repair enquiry information */}
 <div className="mb-6 rounded-3xl bg-brand-tint p-6 md:p-8 border border-brand/30 shadow-lg relative overflow-hidden">
 <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 relative z-10">
 <div className="space-y-3 max-w-2xl">
 <div className="flex flex-wrap items-center gap-2">
 <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 text-xs font-bold text-brand-ink border border-brand/30">
 <Truck className="h-3.5 w-3.5 text-brand" />
 Service area
 </span>
 <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 text-xs font-bold text-brand-ink border border-brand/30">
 <Gift className="h-3.5 w-3.5 text-brand" />
 Repair options
 </span>
 <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 text-xs font-bold text-ink border border-line">
 <Clock className="h-3.5 w-3.5 text-brand" />
 Availability varies
 </span>
 </div>
 <h2 className="text-2xl sm:text-3xl font-extrabold text-ink tracking-tight">
 Ask about repair options for your phone
 </h2>
 <p className="text-sm text-brand-ink leading-relaxed">
 Share your model, symptoms, and location. We can discuss assessment, current availability, pricing, and any applicable terms before you decide.
 </p>
 </div>
 <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0 w-full lg:w-auto">
 <button
 type="button"
 onClick={openRepairPopup}
 className="inline-flex items-center justify-center gap-2 rounded-full bg-brand hover:bg-brand-ink text-white px-6 py-3.5 text-sm font-bold shadow-md transition cursor-pointer"
 >
 <Wrench className="h-4 w-4 text-white" />
 <span>Ask About Repair Options</span>
 </button>
 </div>
 </div>
 </div>

 <div className="rounded-3xl bg-white p-6 md:p-10 border border-line shadow-lg relative overflow-hidden">
 <div className="mb-8 max-w-xl relative z-10">
 <div className="inline-flex items-center gap-2 rounded-full bg-brand-tint px-3.5 py-1 text-xs font-semibold text-brand-ink border border-brand/30 mb-2">
 <PhoneCall className="h-3.5 w-3.5 text-brand" />
 Contact Revora
 </div>
 <h3 className="text-3xl font-bold tracking-tight md:text-4xl text-ink">
 Request a Custom Priority Tech Quote
 </h3>
 <p className="mt-2 text-sm text-muted">
 Have a rare phone, bulk dead devices from your business, or a
 complex logic board fault? Message our master lab techs.
 </p>

 <div className="mt-4 flex flex-wrap items-center gap-3">
 <span className="text-xs text-muted font-medium">Or reach us directly:</span>
 <a
 href="tel:8591770877"
 className="inline-flex items-center gap-1.5 rounded-xl bg-background hover:bg-line border border-line px-3.5 py-1.5 text-xs font-bold text-ink transition hover:text-brand"
 title="Call 8591770877"
 aria-label="Call 8591770877"
 >
 <PhoneCall className="h-3.5 w-3.5 text-brand" />
 <span>Call 8591770877</span>
 </a>
 <a
 href={waHref("GENERAL")}
 target="_blank"
 rel="noopener noreferrer"
 className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 px-3.5 py-1.5 text-xs font-bold text-emerald-900 transition"
 title="WhatsApp 8591770877"
 aria-label="WhatsApp 8591770877"
 >
 <WhatsAppIcon className="h-3.5 w-3.5 fill-emerald-800" />
 <span>WhatsApp 8591770877</span>
 </a>
 </div>
 </div>

 <form onSubmit={handleCustomQuoteSubmit} className="grid gap-4 md:grid-cols-2 relative z-10">
 <label htmlFor="quote-name" className="text-xs text-ink">
 <span className="font-semibold">Full Name *</span>
 <input
 id="quote-name"
 type="text"
 required
 value={quoteName}
 onChange={(e) => setQuoteName(e.target.value)}
 placeholder="Alex Taylor"
 aria-label="Full Name"
 className="mt-1.5 w-full rounded-xl border border-line bg-white px-4 py-2.5 text-sm text-ink placeholder:text-slate-400 outline-none transition focus:border-brand focus:ring-1 focus:ring-brand/30"
 />
 </label>

 <label htmlFor="quote-phone" className="text-xs text-ink">
 <span className="font-semibold">Phone Number (For Fast SMS Quote) *</span>
 <input
 id="quote-phone"
 type="tel"
 required
 value={quotePhone}
 onChange={(e) => setQuotePhone(e.target.value)}
 placeholder="+91 98765 43210"
 aria-label="Phone Number"
 className="mt-1.5 w-full rounded-xl border border-line bg-white px-4 py-2.5 text-sm text-ink placeholder:text-slate-400 outline-none transition focus:border-brand focus:ring-1 focus:ring-brand/30"
 />
 </label>

 <label htmlFor="quote-model" className="text-xs text-ink">
 <span className="font-semibold">Phone Model & Storage</span>
 <input
 id="quote-model"
 type="text"
 value={quoteModel}
 onChange={(e) => setQuoteModel(e.target.value)}
 placeholder="e.g. iPhone 15 Pro Max 512GB, Galaxy S24 Ultra…"
 aria-label="Phone Model & Storage"
 className="mt-1.5 w-full rounded-xl border border-line bg-white px-4 py-2.5 text-sm text-ink placeholder:text-slate-400 outline-none transition focus:border-brand focus:ring-1 focus:ring-brand/30"
 />
 </label>

 <label htmlFor="quote-service" className="text-xs text-ink">
 <span className="font-semibold">Service Needed</span>
 <select
 id="quote-service"
 aria-label="Service Needed"
 value={quoteService}
 onChange={(e) => setQuoteService(e.target.value)}
 className="mt-1.5 w-full rounded-xl border border-line bg-white px-4 py-2.5 text-sm text-ink outline-none transition focus:border-brand focus:ring-1 focus:ring-brand/30 cursor-pointer"
 >
 <option value="Sell your dead phone" className="bg-white text-ink">
 Sell your dead phone
 </option>
 <option value="Repair your phone" className="bg-white text-ink">
 Repair your phone
 </option>
 </select>
 </label>

 <label htmlFor="quote-details" className="md:col-span-2 text-xs text-ink">
 <span className="font-semibold">Device Condition & Symptoms</span>
 <textarea
 id="quote-details"
 aria-label="Device Condition & Symptoms"
 rows={3}
 value={quoteDetails}
 onChange={(e) => setQuoteDetails(e.target.value)}
 placeholder="e.g. Dropped in water, won't charge, need photos recovered if possible…"
 className="mt-1.5 w-full resize-none rounded-xl border border-line bg-white px-4 py-2.5 text-sm text-ink placeholder:text-slate-400 outline-none transition focus:border-brand focus:ring-1 focus:ring-brand/30"
 />
 </label>

 <button
 type="submit"
 disabled={isSubmittingQuote}
 className="md:col-span-2 inline-flex items-center justify-center gap-2 rounded-full bg-brand hover:bg-brand-ink px-7 py-3.5 text-sm font-bold text-white shadow-md transition cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
 >
 {isSubmittingQuote ? (
 <>
 <Loader2 className="h-4 w-4 animate-spin" />
 <span>Registering Quote Request…</span>
 </>
 ) : (
 <>
 <Send className="h-4 w-4" />
 <span>Submit Enquiry</span>
 </>
 )}
 </button>
 </form>
 </div>
 </section>

 {/* Multilingual / Hinglish Popular Search Intents & FAQs */}
 <section className="mx-auto max-w-6xl px-5 py-12 border-t border-line">
 <div className="text-center max-w-2xl mx-auto mb-8">
 <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-brand-tint border border-brand/30 text-brand-ink text-xs font-semibold mb-3">
 <Sparkles className="w-3.5 h-3.5 text-brand" />
 अक्सर पूछे जाने वाले सवाल • Frequently Asked Questions
 </div>
 <h2 className="text-2xl sm:text-3xl font-bold text-ink">
 Phone Repair & Selling Guide in Hindi & Hinglish
 </h2>
 <p className="text-xs sm:text-sm text-muted mt-1">
 Answers to common questions for users searching in Hindi / Hinglish.
 </p>
 </div>

 <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs sm:text-sm">
 <div className="p-5 rounded-2xl bg-white border border-line hover:border-brand transition-colors shadow-xs">
 <h3 className="font-bold text-ink text-sm mb-2">
 Q: Purana phone ya dead phone bechna hai — kaise beche?
 </h3>
 <p className="text-muted leading-relaxed">
 Agar aapko purana ya band phone bechna hai, model aur condition humein batayein. Hum assessment ki availability aur aage ke steps share karenge.
 </p>
 <div className="mt-3">
 <a href="/dead-phone-buyback" className="text-brand font-semibold hover:underline inline-flex items-center gap-1 text-xs">
 <span>Dead Phone Becho (Ask for Assessment)</span>
 <ArrowRight className="w-3 h-3" />
 </a>
 </div>
 </div>

 <div className="p-5 rounded-2xl bg-white border border-line hover:border-brand transition-colors shadow-xs">
 <h3 className="font-bold text-ink text-sm mb-2">
 Q: Phone chalu nahi ho raha? Kya dead phone repair ho sakta hai?
 </h3>
 <p className="text-muted leading-relaxed">
 Phone on nahi ho raha? Humein model aur symptoms batayein. Hum assessment aur available repair options par baat karenge; outcome fault aur device condition par depend karta hai.
 </p>
 <div className="mt-3">
 <a href="/dead-phone-repair" className="text-brand font-semibold hover:underline inline-flex items-center gap-1 text-xs">
 <span>Band Phone Thik Karwao (Book Diagnosis)</span>
 <ArrowRight className="w-3 h-3" />
 </a>
 </div>
 </div>

 <div className="p-5 rounded-2xl bg-white border border-line hover:border-brand transition-colors shadow-xs">
 <h3 className="font-bold text-ink text-sm mb-2">
 Q: Phone ki screen toot gayi ya display me lines aa rahi hain?
 </h3>
 <p className="text-muted leading-relaxed">
 Screen repair options and parts depend on the phone model and fault. Contact us with your device details to discuss assessment, availability, pricing, and applicable terms.
 </p>
 <div className="mt-3">
 <a href="/screen-repair" className="text-brand font-semibold hover:underline inline-flex items-center gap-1 text-xs">
 <span>Screen Replacement Rates & Booking</span>
 <ArrowRight className="w-3 h-3" />
 </a>
 </div>
 </div>

 <div className="p-5 rounded-2xl bg-white border border-line hover:border-brand transition-colors shadow-xs">
 <h3 className="font-bold text-ink text-sm mb-2">
 Q: Phone ki battery jaldi khatam hoti hai ya charge nahi ho raha?
 </h3>
 <p className="text-muted leading-relaxed">
 Battery and charging issues can have different causes. Share the phone model and symptoms so we can discuss an assessment and available options.
 </p>
 <div className="mt-3">
 <a href="/battery-replacement" className="text-brand font-semibold hover:underline inline-flex items-center gap-1 text-xs">
 <span>Battery & Charging Port Options</span>
 <ArrowRight className="w-3 h-3" />
 </a>
 </div>
 </div>
 </div>
 </section>
 </main>

 {/* Site Comprehensive SEO Footer */}
 <SiteFooter />

 {/* Floating Dock & AI Chat Support Widget */}
 <FloatingDock onOpenRepairModal={openRepairPopup} />

 {/* Repair request modal */}
 {isRepairModalOpen && (
 <div
 role="dialog"
 aria-modal="true"
 className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-xs overflow-y-auto animate-in fade-in duration-200"
 onClick={() => setIsRepairModalOpen(false)}
 >
 <div
 className="relative w-full max-w-lg rounded-3xl bg-white border border-line shadow-2xl p-6 sm:p-8 text-ink max-h-[90vh] overflow-y-auto"
 onClick={(e) => e.stopPropagation()}
 >
 {/* Close Button */}
 <button
 type="button"
 onClick={() => setIsRepairModalOpen(false)}
 className="absolute top-5 right-5 grid h-9 w-9 place-items-center rounded-full bg-background hover:bg-line text-muted transition cursor-pointer border border-line"
 aria-label="Close modal"
 >
 <X className="h-5 w-5" />
 </button>

 {/* Modal heading */}
 <div className="flex items-center gap-2 mb-3">
 <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-tint px-3 py-1 text-xs font-bold text-brand-ink border border-brand/30">
 <Gift className="h-3.5 w-3.5 text-brand" />
 PHONE REPAIR ENQUIRY
 </span>
 <span className="inline-flex items-center gap-1 rounded-full bg-brand-tint px-2.5 py-1 text-xs font-bold text-brand-ink border border-brand/30">
 <Clock className="h-3 w-3 text-brand" />
 Availability varies
 </span>
 </div>

 <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-ink leading-tight">
 Repair Your Phone
 </h2>
 <p className="text-xs sm:text-sm text-muted mt-1">
 Share your phone model and symptoms to ask about an assessment and available options.
 </p>

 {/* Assessment guidance */}
 <div className="mt-4 rounded-2xl bg-background p-4 border border-line shadow-xs space-y-3">
 <div className="flex items-start gap-3">
 <div className="grid h-8 w-8 shrink-0 place-items-center rounded-xl bg-brand-tint text-brand border border-brand/30">
 <Truck className="h-4 w-4" />
 </div>
 <div>
 <h4 className="text-sm font-bold text-ink">
 Assessment and service area
 </h4>
 <p className="text-xs text-muted">
 Availability depends on your location and the service required. Contact us to confirm before booking.
 </p>
 </div>
 </div>

 <div className="border-t border-line pt-3 flex items-start gap-3">
 <div className="grid h-8 w-8 shrink-0 place-items-center rounded-xl bg-brand-tint text-brand border border-brand/30">
 <Gift className="h-4 w-4" />
 </div>
 <div>
 <h4 className="text-sm font-bold text-ink">
 Pricing and terms
 </h4>
 <p className="text-xs text-muted">
 Repair options, parts, pricing, and any applicable warranty depend on the device and fault. Confirm the details with Revora before proceeding.
 </p>
 </div>
 </div>
 </div>

 {/* Quick Contact Buttons inside Modal */}
 <div className="mt-4 flex items-center gap-2.5">
 <a
 href="tel:8591770877"
 className="flex-1 flex items-center justify-between gap-2 rounded-full bg-brand hover:bg-brand-ink text-white pl-4 pr-1.5 py-1.5 shadow-xs border border-brand transition"
 title="Call 8591770877"
 >
 <span className="text-xs font-bold">Call Us</span>
 <span className="grid h-6 w-6 place-items-center rounded-full bg-white/20">
 <Phone className="h-3 w-3 text-white stroke-[2.4]" />
 </span>
 </a>

 <a
 href={waHref("REPAIR", { note: "Interested in the doorstep repair offer" })}
 target="_blank"
 rel="noopener noreferrer"
 className="flex-1 flex items-center justify-between gap-2 rounded-full bg-green-700 hover:bg-green-900 text-white pl-4 pr-1.5 py-1.5 shadow-xs border border-green-700 transition"
 title="WhatsApp 8591770877"
 >
 <span className="text-xs font-bold">WhatsApp Us</span>
 <span className="grid h-6 w-6 place-items-center rounded-full bg-white/20">
 <WhatsAppIcon className="h-3.5 w-3.5 fill-white" />
 </span>
 </a>
 </div>

 {/* Quick Doorstep Repair Booking Form */}
 <form onSubmit={handleRepairModalSubmit} className="mt-5 space-y-3 text-left">
 <div>
 <label className="block text-[11px] font-medium text-ink mb-1">
 Full Name *
 </label>
 <input
 type="text"
 required
 placeholder="e.g. Rahul Sharma"
 value={repairCustomerName}
 onChange={(e) => setRepairCustomerName(e.target.value)}
 className="w-full rounded-xl border border-line bg-white px-3.5 py-2 text-xs text-ink placeholder:text-slate-400 focus:border-brand focus:outline-none"
 />
 </div>

 <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
 <div>
 <label className="block text-[11px] font-medium text-ink mb-1">
 Phone Number *
 </label>
 <input
 type="tel"
 required
 placeholder="e.g. 9876543210"
 value={repairPhone}
 onChange={(e) => setRepairPhone(e.target.value)}
 className="w-full rounded-xl border border-line bg-white px-3.5 py-2 text-xs text-ink placeholder:text-slate-400 focus:border-brand focus:outline-none"
 />
 </div>
 <div>
 <label className="block text-[11px] font-medium text-ink mb-1">
 Phone Model
 </label>
 <input
 type="text"
 placeholder="e.g. iPhone 13, OnePlus 9"
 value={repairModel}
 onChange={(e) => setRepairModel(e.target.value)}
 className="w-full rounded-xl border border-line bg-white px-3.5 py-2 text-xs text-ink placeholder:text-slate-400 focus:border-brand focus:outline-none"
 />
 </div>
 </div>

 <div>
 <label className="block text-[11px] font-medium text-ink mb-1">
 What needs to be fixed?
 </label>
 <input
 type="text"
 placeholder="e.g. Broken screen, battery dead, camera blur"
 value={repairIssue}
 onChange={(e) => setRepairIssue(e.target.value)}
 className="w-full rounded-xl border border-line bg-white px-3.5 py-2 text-xs text-ink placeholder:text-slate-400 focus:border-brand focus:outline-none"
 />
 </div>

 <div>
 <label className="block text-[11px] font-medium text-ink mb-1">
 Location / Area *
 </label>
 <textarea
 rows={2}
 required
 placeholder="Enter your area so we can check service availability"
 value={repairAddress}
 onChange={(e) => setRepairAddress(e.target.value)}
 className="w-full rounded-xl border border-line bg-white px-3.5 py-2 text-xs text-ink placeholder:text-slate-400 focus:border-brand focus:outline-none resize-none"
 />
 </div>

 <button
 type="submit"
 disabled={isSubmittingRepair}
 className="w-full mt-2 inline-flex items-center justify-center gap-2 rounded-xl bg-brand hover:bg-brand-ink text-white py-3 px-4 text-xs font-extrabold uppercase tracking-wider shadow-md transition disabled:opacity-50 cursor-pointer"
 >
 {isSubmittingRepair ? (
 <>
 <Loader2 className="h-4 w-4 animate-spin text-white" />
 <span>Submitting Enquiry...</span>
 </>
 ) : (
 <>
 <Wrench className="h-4 w-4 text-white" />
 <span>Submit Repair Enquiry</span>
 </>
 )}
 </button>

 <p className="text-[10px] text-muted text-center flex items-center justify-center gap-2 pt-1">
 <span>We will confirm service availability before arranging a repair.</span>
 </p>
 </form>
 </div>
 </div>
 )}
 </div>
 );
}

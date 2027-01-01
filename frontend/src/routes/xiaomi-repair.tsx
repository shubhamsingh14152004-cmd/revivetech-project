import React from"react";
import { createFileRoute, Link } from"@tanstack/react-router";
import { SiteHeader } from"../components/SiteHeader";
import { SiteFooter } from"../components/SiteFooter";
import {
 SeoJsonLd,
 getServiceSchema,
 getBreadcrumbSchema,
 getFaqSchema,
 SITE_URL,
} from"../components/SeoJsonLd";
import {
 ShieldCheck,
 Zap,
 Clock,
 CheckCircle2,
 ArrowRight,
 Sparkles,
 PhoneCall,
 Wrench,
 Cpu,
} from"lucide-react";
import heroPhone from"../assets/hero-phone.jpg";

const XIAOMI_SERVICES = [
 { title: "Screen and touch assessment", desc: "For cracked glass, display lines or touch problems, share the exact model and whether the image still appears. Display options depend on the model." },
 { title: "Battery and charging assessment", desc: "If your Redmi, POCO or Xiaomi phone drains quickly or charges intermittently, describe the symptoms and charger used. An assessment can help identify the cause." },
 { title: "Restart loops and phones that will not start", desc: "A phone stuck on the logo or showing a black screen can have several causes. Discuss assessment options before deciding on board level work." },
 { title: "Camera problems", desc: "For blurry images or damaged camera glass, describe whether the camera app works and whether the lens cover is cracked." },
];

const FAQS = [
 { question: "Can a POCO phone that will not turn on be repaired?", answer: "A black screen can come from the display, battery, charging circuit or main board. Share the model and symptoms with Revora to discuss an assessment before choosing a repair." },
 { question: "Will fast charging work after a charging port repair?", answer: "Fast charging depends on the model, charger, cable and the parts used. Ask about compatibility and testing for your specific device before approving the repair." },
 { question: "Can I request Redmi or POCO repairs in Mumbai?", answer: "Revora accepts repair enquiries for Xiaomi, Redmi and POCO phones in Mumbai, Navi Mumbai and Thane. Share your locality to confirm assessment and doorstep availability." },
 { question: "How much does Xiaomi phone repair cost?", answer: "The estimate depends on the model, fault and available parts. Share your model and symptoms to discuss an assessment, the expected cost and any warranty terms before booking." },
];

export const Route = createFileRoute("/xiaomi-repair")({
 head: () => ({
 meta: [
 {
 title:"Xiaomi, Redmi & POCO Repair in Mumbai | Revora",
 },
 {
 name:"description",
 content:
"Ask Revora about Xiaomi, Redmi and POCO phone repair in Mumbai, Navi Mumbai and Thane. Discuss screen, battery, charging and startup issues.",
 },
 {
 property:"og:title",
 content:"Xiaomi, Redmi & POCO Repair in Mumbai | Revora",
 },
 {
 property:"og:description",
 content:
"Explore Xiaomi, Redmi and POCO repair assessments in Mumbai. Share your model and symptoms to discuss options.",
 },
 {
 property:"og:url",
 content: `${SITE_URL}/xiaomi-repair`,
 },
 {
 property:"og:image",
 content: `${SITE_URL}/images/hero-phone.jpg`,
 },
 {
 name:"twitter:card",
 content:"summary_large_image",
 },
 ],
 links: [{ rel:"canonical", href: `${SITE_URL}/xiaomi-repair` }],
 }),
 component: XiaomiRepairPage,
});

function XiaomiRepairPage() {
 const breadcrumbSchema = getBreadcrumbSchema([
 { name:"Home", url: SITE_URL },
 { name:"Repair", url: `${SITE_URL}/repair` },
 { name:"Xiaomi Repair", url: `${SITE_URL}/xiaomi-repair` },
 ]);

 const serviceSchema = getServiceSchema({
 name:"Xiaomi, Redmi & POCO Smartphone Repair",
 description:
"Repair assessments for Xiaomi, Redmi and POCO smartphones with screen, battery, charging or startup issues in Mumbai, Navi Mumbai and Thane.",
 serviceType:"Xiaomi Mobile Repair",
 url: `${SITE_URL}/xiaomi-repair`,
 });

 const faqSchema = getFaqSchema(FAQS);

 return (
 <div className="min-h-screen bg-background text-ink flex flex-col selection:bg-brand selection:text-white">
 <SeoJsonLd schema={[breadcrumbSchema, serviceSchema, faqSchema]} />
 <SiteHeader />

 <main className="flex-1">
 {/* Breadcrumb Navigation */}
 <div className="border-b border-line bg-white py-3">
 <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-xs text-slate-500 flex items-center gap-2">
 <Link to="/" className="hover:text-brand transition-colors">
 Home
 </Link>
 <span>/</span>
 <Link to="/repair" className="hover:text-brand transition-colors">
 Repair
 </Link>
 <span>/</span>
 <span className="text-brand font-medium">Xiaomi Repair</span>
 </div>
 </div>

 {/* Hero Section */}
 <section className="relative py-14 md:py-20 overflow-hidden border-b border-line bg-gradient-to-b from-brand-tint/50 via-background to-background">
 <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center max-w-3xl">
 <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-brand-tint border border-brand/30 text-brand-ink text-xs font-semibold mb-6">
 <Sparkles className="w-3.5 h-3.5 text-brand" />
 Xiaomi, Redmi and POCO • Mumbai region
 </div>

 <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-ink tracking-tight leading-tight">
 Specialized{""}
 <span className="text-brand">
 Xiaomi, Redmi & POCO Repair
 </span>
 </h1>

 <p className="mt-4 text-base sm:text-lg text-muted leading-relaxed">
 For a cracked screen, charging issue or phone that will not start, share your model and symptoms with Revora. We can discuss assessment options and repair terms for Mumbai, Navi Mumbai and Thane.
 </p>

 <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
 <Link
 to="/repair"
 className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-brand hover:bg-brand-ink text-white font-semibold text-sm shadow-md shadow-brand/20 transition-all hover:scale-105"
 >
 <Wrench className="w-4 h-4" />
 <span>Book Xiaomi Repair Online</span>
 </Link>
 <a
 href="tel:+918591770877"
 className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-white hover:bg-slate-50 border border-line text-ink font-semibold text-sm transition-all"
 >
 <PhoneCall className="w-4 h-4 text-brand" />
 <span>Call Technician: +91 8591770877</span>
 </a>
 </div>

 <div className="mt-8 flex flex-wrap items-center justify-center gap-6 text-xs sm:text-sm text-slate-600">
 <div className="flex items-center gap-2">
 <Clock className="w-4 h-4 text-brand" />
 <span>Assessment before repair</span>
 </div>
 <div className="flex items-center gap-2">
 <ShieldCheck className="w-4 h-4 text-brand" />
 <span>Confirm warranty terms</span>
 </div>
 <div className="flex items-center gap-2">
 <CheckCircle2 className="w-4 h-4 text-brand" />
 <span>Ask about doorstep availability</span>
 </div>
 </div>
 </div>
 </section>

 {/* Services Grid */}
 <section className="py-14 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
 <div className="text-center max-w-2xl mx-auto mb-12">
 <h2 className="text-2xl sm:text-3xl font-bold text-ink">
 Xiaomi, Redmi and POCO repair options
 </h2>
 <p className="text-slate-500 text-sm mt-2">
 The right repair depends on your model and the cause of the problem.
 </p>
 </div>

 <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
 {XIAOMI_SERVICES.map((srv, idx) => (
 <div
 key={idx}
 className="bg-white border border-line p-6 rounded-2xl flex flex-col justify-between hover:border-brand transition-colors shadow-xs"
 >
 <div>
 <div className="flex items-center justify-between mb-4">
 <div className="w-10 h-10 rounded-xl bg-brand-tint border border-brand/30 flex items-center justify-center text-brand">
 <Cpu className="w-5 h-5" />
 </div>
 <span className="text-xs px-2.5 py-1 rounded-full bg-brand-tint text-brand-ink border border-brand/30 font-medium">
 Assessment
 </span>
 </div>
 <h3 className="text-lg font-bold text-ink mb-2">{srv.title}</h3>
 <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
 {srv.desc}
 </p>
 </div>
 <div className="mt-6 pt-4 border-t border-line flex items-center justify-between">
 <span className="text-xs text-brand font-semibold">Confirm terms</span>
 <Link
 to="/repair"
 className="text-xs font-semibold text-brand hover:text-brand-ink flex items-center gap-1"
 >
 <span>Book Fix</span>
 <ArrowRight className="w-3.5 h-3.5" />
 </Link>
 </div>
 </div>
 ))}
 </div>
 </section>

 {/* FAQs */}
 <section className="py-14 bg-background border-t border-line">
 <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
 <h2 className="text-2xl sm:text-3xl font-bold text-ink text-center mb-8">
 Frequently Asked Questions About Xiaomi Repairs
 </h2>

 <div className="space-y-4">
 {FAQS.map((faq, index) => (
 <details
 key={index}
 className="group bg-white border border-line rounded-xl p-5 open:bg-slate-50 transition-colors shadow-xs"
 >
 <summary className="font-semibold text-ink cursor-pointer flex items-center justify-between text-base">
 <span>{faq.question}</span>
 <span className="text-brand group-open:rotate-180 transition-transform ml-4">
 ▼
 </span>
 </summary>
 <p className="mt-3 text-sm text-muted leading-relaxed border-t border-line pt-3">
 {faq.answer}
 </p>
 </details>
 ))}
 </div>
 </div>
 </section>
 </main>

 <SiteFooter />
 </div>
 );
}

import React from"react";
import { createFileRoute, Link } from"@tanstack/react-router";
import { SiteHeader } from"../components/SiteHeader";
import { SiteFooter } from"../components/SiteFooter";
import { RepairBooking } from"../components/RepairBooking";
import {
 SeoJsonLd,
 getServiceSchema,
 getBreadcrumbSchema,
 getFaqSchema,
 SITE_URL,
} from"../components/SeoJsonLd";
import {
 Cpu,
 ShieldCheck,
 Clock,
 Sparkles,
 Zap,
 ArrowRight,
 PhoneCall,
 CheckCircle2,
 Wrench,
 AlertTriangle,
 Microscope,
} from"lucide-react";
import heroPhone from"../assets/hero-phone.jpg";

const FAQS = [
 { question: "Phone chalu nahi ho raha? Can a completely dead phone be repaired?",
   answer: "A phone that will not turn on can have several causes, including a battery, charging, display or board fault. Share the symptoms so we can discuss an assessment. Repair feasibility depends on the device and fault." },
 { question: "Band phone thik karne me kitna kharcha aur time lagta hai?",
   answer: "Cost and time depend on the model, diagnosis and parts needed. Ask for an estimate and applicable terms before approving a repair." },
 { question: "Will my data be safe during dead phone repair?",
   answer: "Data preservation cannot be guaranteed. If possible, back up your device before service and discuss data handling with the technician." },
 { question: "What if my dead phone cannot be repaired?",
   answer: "If the phone will not power on and repair is not suitable, you can ask about dead-phone buyback. Confirm the assessment and offer before handing it over." },
 { question: "Can I request doorstep pickup?",
   answer: "Contact Revora with your locality to confirm current pickup availability, any charges and the handling process." },
];

export const Route = createFileRoute("/dead-phone-repair")({
 head: () => ({
 meta: [
 {
 title:"Dead Phone Repair Near Me — Band Phone Thik Karna | Revora",
 },
 {
 name:"description",
 content:
"Phone chalu nahi ho raha? Ask Revora about assessment for phones that will not turn on, including battery, charging and motherboard faults in Mumbai.",
 },
 {
 property:"og:title",
 content:"Dead Phone Repair Near Me — Band Phone Thik Karna | Revora",
 },
 {
 property:"og:description",
 content:
"Phone not turning on? Ask about diagnosis, repair options and service availability for your model in Mumbai.",
 },
 {
 property:"og:url",
 content: `${SITE_URL}/dead-phone-repair`,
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
 links: [{ rel:"canonical", href: `${SITE_URL}/dead-phone-repair` }],
 }),
 component: DeadPhoneRepairPage,
});

function DeadPhoneRepairPage() {
 const breadcrumbSchema = getBreadcrumbSchema([
 { name:"Home", url: SITE_URL },
 { name:"Repair", url: `${SITE_URL}/repair` },
 { name:"Dead Phone Repair", url: `${SITE_URL}/dead-phone-repair` },
 ]);

 const serviceSchema = getServiceSchema({
 name:"Dead Phone & Motherboard IC Repair Service",
 description:
"Precision diagnosis and component-level micro-soldering for smartphones that fail to turn on, sudden death, power rail shorts, and damaged PMIC chips.",
 serviceType:"Electronics & Motherboard Repair",
 url: `${SITE_URL}/dead-phone-repair`,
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
 <span className="text-brand font-medium">Dead Phone Repair</span>
 </div>
 </div>

 {/* Hero Section */}
 <section className="relative py-14 md:py-20 overflow-hidden border-b border-line bg-gradient-to-b from-brand-tint/50 via-background to-background">
 <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center max-w-3xl">
 <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-brand-tint border border-brand/30 text-brand-ink text-xs font-semibold mb-6">
 <Microscope className="w-3.5 h-3.5 text-brand" />
 Dead phone diagnosis • Repair options
 </div>

 <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-ink tracking-tight leading-tight">
 Dead Phone Repair Service —{""}
 <span className="text-brand">
 Band Phone Thik Karwao
 </span>
 </h1>

 <p className="mt-4 text-base sm:text-lg text-muted leading-relaxed">
 Phone chalu nahi ho raha? If your phone stopped turning on or shows a black screen, share its model and symptoms. We can discuss diagnosis, repair options and applicable terms.
 </p>

 <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
 <a
 href="#book-dead-repair"
 className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-brand hover:bg-brand-ink text-white font-semibold text-sm shadow-md shadow-brand/20 transition-all hover:scale-105"
 >
 <Wrench className="w-4 h-4" />
 <span>Book Dead Phone Diagnosis</span>
 </a>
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
 <span>Component Short Isolation</span>
 </div>
 <div className="flex items-center gap-2">
 <ShieldCheck className="w-4 h-4 text-brand" />
 <span>Confirm Repair Terms</span>
 </div>
 <div className="flex items-center gap-2">
 <CheckCircle2 className="w-4 h-4 text-brand" />
 <span>Ask About Pickup</span>
 </div>
 </div>
 </div>
 </section>

 {/* Why Do Phones Go Dead? Causes & Solutions */}
 <section className="py-14 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
 <div className="text-center max-w-2xl mx-auto mb-12">
 <h2 className="text-2xl sm:text-3xl font-bold text-ink">
 Why Phones Stop Turning On (Phone Band Kyu Hota Hai?)
 </h2>
 <p className="text-slate-500 text-sm mt-2">
 A failed battery, display, charging circuit or motherboard can cause similar symptoms. An assessment helps determine which repair options are appropriate.
 </p>
 </div>

 <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
 <div className="bg-white border border-line p-6 rounded-2xl shadow-xs">
 <div className="w-10 h-10 rounded-xl bg-brand-tint border border-brand/30 flex items-center justify-center text-brand mb-4 font-bold">
 <Zap className="w-5 h-5" />
 </div>
 <h3 className="text-lg font-bold text-ink mb-2">Power Rail Short Circuit (VCC_MAIN)</h3>
 <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
 A short on a power rail can prevent a phone from starting. A technician can assess the board and explain the available options.
 </p>
 </div>

 <div className="bg-white border border-line p-6 rounded-2xl shadow-xs">
 <div className="w-10 h-10 rounded-xl bg-brand-tint border border-brand/30 flex items-center justify-center text-brand mb-4 font-bold">
 <Cpu className="w-5 h-5" />
 </div>
 <h3 className="text-lg font-bold text-ink mb-2">Power Management IC (PMIC) Failure</h3>
 <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
 Power management faults can affect startup and charging. Diagnosis is needed to identify the cause.
 </p>
 </div>

 <div className="bg-white border border-line p-6 rounded-2xl shadow-xs">
 <div className="w-10 h-10 rounded-xl bg-brand-tint border border-brand/30 flex items-center justify-center text-brand mb-4 font-bold">
 <Wrench className="w-5 h-5" />
 </div>
 <h3 className="text-lg font-bold text-ink mb-2">CPU / RAM Dry Solder (BGA Reballing)</h3>
 <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
 Board damage can affect connections between components. The appropriate repair depends on the diagnosis.
 </p>
 </div>
 </div>
 </section>

 {/* Interactive Booking Form */}
 <section id="book-dead-repair" className="py-12 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
 <div className="text-center mb-8">
 <h2 className="text-2xl sm:text-3xl font-bold text-ink">
 Book Your Dead Phone Repair
 </h2>
 <p className="text-slate-500 text-sm mt-2">
 Share your model and symptoms to confirm assessment options and pickup availability in your locality.
 </p>
 </div>

 <div className="bg-white rounded-2xl border border-line p-6 sm:p-8 shadow-xs">
 <RepairBooking />
 </div>
 </section>

 {/* FAQs */}
 <section className="py-14 bg-background border-t border-line">
 <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
 <h2 className="text-2xl sm:text-3xl font-bold text-ink text-center mb-8">
 Dead Phone Repair FAQs (अक्सर पूछे जाने वाले सवाल)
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

 <div className="mt-12 text-center p-6 rounded-2xl bg-white border border-line shadow-xs">
 <h3 className="text-lg font-bold text-ink">Prefer to sell your dead phone for cash instead?</h3>
 <p className="text-xs sm:text-sm text-slate-600 mt-1 mb-4">
 Ask about buyback for a phone that will not power on. Assessment and offer depend on the device and location.
 </p>
 <Link
 to="/dead-phone-buyback"
 className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-brand hover:bg-brand-ink text-white text-xs font-semibold transition-colors"
 >
 <span>Check Dead Phone Buyback Price (Dead Phone Becho)</span>
 <ArrowRight className="w-3.5 h-3.5" />
 </Link>
 </div>
 </div>
 </section>
 </main>

 <SiteFooter />
 </div>
 );
}

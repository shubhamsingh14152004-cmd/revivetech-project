import { Link } from "@tanstack/react-router";

const services = [
  { to: "/mobile-repair-mumbai", title: "Mobile repair in Mumbai", description: "Explore repair options and ask about service in your locality." },
  { to: "/screen-repair", title: "Screen replacement", description: "Ask about a cracked screen, display lines or touch issues." },
  { to: "/battery-replacement", title: "Battery replacement", description: "Discuss battery drain, charging symptoms and replacement options." },
  { to: "/dead-phone-repair", title: "Phone that will not turn on", description: "Find out how to request an assessment for a non-working phone." },
  { to: "/sell-dead-phone", title: "Sell a dead phone", description: "Check buyback eligibility and share your device details for assessment." },
  { to: "/phone-repair-navi-mumbai", title: "Repair in Navi Mumbai", description: "Check local repair availability before booking." },
  { to: "/phone-repair-thane", title: "Repair in Thane", description: "Check service coverage and discuss your phone's symptoms." },
  { to: "/xiaomi-repair", title: "Xiaomi, Redmi and POCO repair", description: "Discuss screen, battery, charging and startup issues." },
  { to: "/dead-phone-buyback", title: "Dead phone buyback", description: "Ask about an assessment for a phone that will not power on." },
  { to: "/fix-or-sell", title: "Repair or sell a broken phone", description: "Compare repair costs and buyback eligibility before deciding." },
] as const;

export function ServiceGuide() {
  return (
    <section aria-labelledby="service-guide-heading" className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <h2 id="service-guide-heading" className="text-2xl font-bold text-ink">Explore repair and buyback services</h2>
      <p className="mt-2 text-muted">Choose a service to learn more or ask about an assessment.</p>
      <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {services.map(({ to, title, description }) => (
          <li key={to} className="rounded-xl border border-line bg-background p-4">
            <Link to={to} className="font-semibold text-brand underline underline-offset-4 focus-ring">{title}</Link>
            <p className="mt-2 text-sm text-muted">{description}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

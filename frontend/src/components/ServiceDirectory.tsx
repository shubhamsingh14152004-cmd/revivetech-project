import { Link } from "@tanstack/react-router";

const areas = [
  ["/doorstep-mobile-repair-andheri", "Andheri"],
  ["/doorstep-mobile-repair-bandra", "Bandra"],
  ["/doorstep-mobile-repair-borivali", "Borivali"],
  ["/doorstep-mobile-repair-dadar", "Dadar"],
  ["/doorstep-mobile-repair-kurla", "Kurla"],
  ["/doorstep-mobile-repair-powai", "Powai"],
  ["/phone-repair-navi-mumbai", "Navi Mumbai"],
  ["/phone-repair-thane", "Thane"],
] as const;

const brands = [
  ["/iphone-repair", "iPhone"],
  ["/samsung-repair", "Samsung"],
  ["/google-pixel-repair", "Google Pixel"],
  ["/oneplus-repair", "OnePlus"],
  ["/xiaomi-repair", "Xiaomi"],
  ["/oppo-repair", "Oppo"],
  ["/vivo-repair", "Vivo"],
  ["/motorola-repair", "Motorola"],
  ["/realme-repair", "Realme"],
  ["/nothing-repair", "Nothing"],
] as const;

export function ServiceDirectory({ kind }: { kind: "areas" | "brands" }) {
  const entries = kind === "areas" ? areas : brands;
  return (
    <section aria-label={kind === "areas" ? "Repair by locality" : "Repair by brand"} className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
      <h2 className="text-2xl font-bold text-ink">{kind === "areas" ? "Repair by locality" : "Repair by phone brand"}</h2>
      <p className="mt-2 text-muted">{kind === "areas" ? "Choose your area to check local service information." : "Choose your brand to find repair information for your phone."}</p>
      <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-3">
        {entries.map(([to, label]) => (
          <li key={to}>
            <Link to={to} className="font-semibold text-brand underline underline-offset-4 focus-ring">{label} phone repair</Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

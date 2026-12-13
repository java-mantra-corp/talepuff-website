import Link from "next/link";
import { BrandLockup } from "@/components/brand-mark";
import { COMPANY, SUPPORT_EMAIL, legalLinks, nav } from "@/components/site-content";

export function SiteFooter() {
  return (
    <footer className="border-t border-line bg-bg">
      <div className="mx-auto grid max-w-6xl gap-10 px-6 py-14 sm:grid-cols-3">
        <div>
          <BrandLockup className="text-text" face="#0b1026" />
          <p className="mt-4 max-w-xs text-sm text-muted">
            A bedtime story owl for children. No screen, one big button, a new story every night.
          </p>
        </div>
        <div className="text-sm">
          <p className="mb-3 font-semibold">Talepuff</p>
          <ul className="space-y-2 text-muted">
            {nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="hover:text-text">{item.label}</Link>
              </li>
            ))}
            <li>
              <Link href="/status" className="hover:text-text">Service status</Link>
            </li>
            <li>
              <a href={`mailto:${SUPPORT_EMAIL}`} className="hover:text-text">{SUPPORT_EMAIL}</a>
            </li>
          </ul>
        </div>
        <div className="text-sm">
          <p className="mb-3 font-semibold">The small print</p>
          <ul className="space-y-2 text-muted">
            {legalLinks.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="hover:text-text">{item.label}</Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="border-t border-line">
        {/* The FCC's own words for a device shown before it is authorized (47 CFR 2.803). They go when the owl has its FCC ID. */}
        <p className="mx-auto max-w-6xl px-6 pt-5 text-sm text-muted">
          This device has not been authorized as required by the rules of the Federal Communications Commission. This device is not, and may not be, offered for sale or lease, or sold or leased, until authorization is obtained.
        </p>
        <p className="mx-auto max-w-6xl px-6 py-5 text-xs text-muted/80">
          © {new Date().getFullYear()} {COMPANY}. Talepuff is a trademark of {COMPANY}. Not affiliated with any board game or card product of a similar name.
        </p>
      </div>
    </footer>
  );
}

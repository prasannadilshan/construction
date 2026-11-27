import Link from "next/link";
import { companyInfo } from "@/data/company";

const quickLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/projects", label: "Projects" },
  { href: "/careers", label: "Careers" },
  { href: "/contact", label: "Contact" },
];

const serviceLinks = [
  { href: "/services/residential-construction", label: "Residential" },
  { href: "/services/commercial-construction", label: "Commercial" },
  { href: "/services/civil-engineering", label: "Civil Engineering" },
  { href: "/services/renovation-and-restoration", label: "Renovation" },
];

export function SiteFooter() {
  return (
    <footer className="bg-black text-white border-t border-[#1E293B]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-5">
            <div className="flex items-center gap-3">
              <span
                className="w-8 h-8 bg-[#1D4ED8] flex items-center justify-center shrink-0"
                aria-hidden="true"
              >
                <span className="w-3.5 h-3.5 border-2 border-white block" />
              </span>
              <span className="font-display text-sm font-extrabold tracking-[0.16em] uppercase text-white">
                {companyInfo.name}
              </span>
            </div>
            <p className="text-sm text-[#CBD5E1] leading-relaxed max-w-sm">
              {companyInfo.tagline} Multidisciplinary residential, commercial, and
              civil engineering construction practice serving Sri Lanka.
            </p>
            <p className="text-xs text-[#94A3B8] leading-relaxed border-l-2 border-[#1D4ED8] pl-3 max-w-sm">
              Portfolio Demonstration: Fictional corporate website created by
              Falconix Technologies. All projects, metrics, and profiles are
              sample content.
            </p>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h2 className="text-[11px] uppercase tracking-[0.2em] text-[#60A5FA] font-semibold mb-5">
              Quick Links
            </h2>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-[#E2E8F0] hover:text-[#60A5FA] transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Service Links */}
          <div className="lg:col-span-3">
            <h2 className="text-[11px] uppercase tracking-[0.2em] text-[#60A5FA] font-semibold mb-5">
              Services
            </h2>
            <ul className="space-y-3">
              {serviceLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-[#E2E8F0] hover:text-[#60A5FA] transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/request-quote"
                  className="text-sm text-[#60A5FA] hover:text-white transition-colors font-medium"
                >
                  Request a Quote →
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Details */}
          <div className="lg:col-span-3">
            <h2 className="text-[11px] uppercase tracking-[0.2em] text-[#60A5FA] font-semibold mb-5">
              Head Office (Sample)
            </h2>
            <address className="not-italic text-sm text-[#E2E8F0] space-y-2.5 leading-relaxed">
              <p>
                {companyInfo.contact.addressLine1}
                <br />
                {companyInfo.contact.addressLine2}
              </p>
              <p className="text-[#CBD5E1]">
                Tel:{" "}
                <span className="text-white">{companyInfo.contact.phone}</span>
              </p>
              <p className="text-[#CBD5E1]">
                Email:{" "}
                <span className="text-white">{companyInfo.contact.email}</span>
              </p>
              <p className="text-xs text-[#94A3B8] pt-1">
                {companyInfo.contact.hours}
              </p>
            </address>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-14 pt-8 border-t border-[#1E293B] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#94A3B8]">
          <p>
            © {new Date().getFullYear()} STRATUM BUILDWORKS (Fictional Sample).
            Demonstrated by Falconix Technologies.
          </p>
          <div className="flex items-center gap-6">
            <Link
              href="/login"
              className="hover:text-[#60A5FA] transition-colors"
            >
              Client Portal
            </Link>
            <Link
              href="/team"
              className="hover:text-[#60A5FA] transition-colors"
            >
              Leadership
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

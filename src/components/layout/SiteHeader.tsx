"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/services", label: "Services" },
  { href: "/projects", label: "Projects" },
  { href: "/team", label: "Our Team" },
  { href: "/careers", label: "Careers" },
  { href: "/contact", label: "Contact" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <header className="bg-white border-b border-[#E2E8F0] relative z-40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <div className="flex items-center justify-between h-20 gap-4">
          {/* Wordmark */}
          <Link
            href="/"
            className="flex items-center gap-3 group shrink-0"
            aria-label="STRATUM BUILDWORKS Home"
          >
            <span
              className="w-8 h-8 bg-black flex items-center justify-center shrink-0 transition-colors group-hover:bg-[#1D4ED8]"
              aria-hidden="true"
            >
              <span className="w-3.5 h-3.5 border-2 border-white block" />
            </span>
            <span className="flex flex-col leading-none">
              <span className="font-display text-sm sm:text-base font-extrabold tracking-[0.14em] text-black uppercase">
                STRATUM
              </span>
              <span className="text-[10px] tracking-[0.24em] text-[#1D4ED8] font-semibold uppercase mt-0.5">
                BUILDWORKS
              </span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav
            aria-label="Main Navigation"
            className="hidden lg:flex items-center gap-6 xl:gap-7"
          >
            {navLinks.map((link) => {
              const active = isActive(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`text-xs uppercase tracking-[0.14em] font-semibold transition-colors py-1.5 border-b-2 ${
                    active
                      ? "text-[#1D4ED8] border-[#1D4ED8]"
                      : "text-black border-transparent hover:text-[#1D4ED8]"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          {/* Desktop Actions */}
          <div className="hidden lg:flex items-center gap-3 shrink-0">
            <Link
              href="/login"
              className="px-4 py-2.5 text-xs uppercase tracking-[0.14em] font-semibold text-black border border-black bg-white hover:bg-[#EFF6FF] hover:border-[#1D4ED8] hover:text-[#1D4ED8] transition-colors"
            >
              Client Portal
            </Link>
            <Link
              href="/request-quote"
              className="px-5 py-2.5 text-xs uppercase tracking-[0.14em] font-semibold text-white bg-[#1D4ED8] border border-[#1D4ED8] hover:bg-[#1E40AF] hover:border-[#1E40AF] transition-colors"
            >
              Request a Quote
            </Link>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            className="lg:hidden inline-flex items-center gap-2 px-3 py-2 border border-black text-xs uppercase tracking-[0.16em] font-semibold text-black bg-white hover:bg-[#EFF6FF] transition-colors"
          >
            <span>{mobileOpen ? "Close" : "Menu"}</span>
            <svg
              width="16"
              height="16"
              viewBox="0 0 16 16"
              fill="none"
              aria-hidden="true"
              className="stroke-current"
            >
              {mobileOpen ? (
                <path
                  d="M3 3L13 13M13 3L3 13"
                  strokeWidth="1.5"
                  strokeLinecap="square"
                />
              ) : (
                <path
                  d="M2 4.5H14M2 8H14M2 11.5H14"
                  strokeWidth="1.5"
                  strokeLinecap="square"
                />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Menu Panel */}
      <div
        id="mobile-navigation"
        className={`lg:hidden border-t border-[#E2E8F0] bg-white overflow-hidden transition-[max-height,opacity] duration-300 ease-out ${
          mobileOpen ? "max-h-[600px] opacity-100" : "max-h-0 opacity-0 pointer-events-none"
        }`}
      >
        <nav
          aria-label="Mobile Navigation"
          className="px-4 sm:px-6 py-6 flex flex-col gap-1"
        >
          {navLinks.map((link) => {
            const active = isActive(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className={`py-3 px-2 text-sm uppercase tracking-[0.14em] font-semibold border-b border-[#E2E8F0] transition-colors ${
                  active
                    ? "text-[#1D4ED8]"
                    : "text-black hover:text-[#1D4ED8]"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
          <div className="pt-5 flex flex-col sm:flex-row gap-3">
            <Link
              href="/login"
              onClick={() => setMobileOpen(false)}
              className="flex-1 text-center px-4 py-3 text-xs uppercase tracking-[0.14em] font-semibold text-black border border-black bg-white hover:bg-[#EFF6FF] transition-colors"
            >
              Client Portal
            </Link>
            <Link
              href="/request-quote"
              onClick={() => setMobileOpen(false)}
              className="flex-1 text-center px-4 py-3 text-xs uppercase tracking-[0.14em] font-semibold text-white bg-[#1D4ED8] hover:bg-[#1E40AF] transition-colors"
            >
              Request a Quote
            </Link>
          </div>
        </nav>
      </div>
    </header>
  );
}

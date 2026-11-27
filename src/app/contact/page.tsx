import type { Metadata } from "next";
import { companyInfo } from "@/data/company";
import { PageBanner } from "@/components/ui/PageBanner";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { ContactForm } from "@/components/forms/ContactForm";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact STRATUM BUILDWORKS — sample Sri Lankan office details, office hours, and demonstration inquiry form.",
};

export default function ContactPage() {
  return (
    <>
      <PageBanner
        label="CONTACT US"
        title="Speak With Our Engineering & Planning Desk."
        description="Reach out to discuss residential builds, commercial tenders, or civil engineering works. Contact details below are fictional placeholders for this portfolio demonstration."
      />

      <section className="bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-16 lg:py-22">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
            {/* Contact Info + Neutral Map Placeholder */}
            <div className="lg:col-span-5 space-y-10">
              <div>
                <SectionLabel>OFFICE DETAILS (FICTIONAL SAMPLE)</SectionLabel>
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-black">
                  Colombo Head Office
                </h2>
                <address className="not-italic mt-6 space-y-5 text-sm text-[#090B0F] border-t border-[#CBD5E1] pt-6">
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.18em] text-[#475569] font-semibold mb-1">
                      Sample Address
                    </p>
                    <p>{companyInfo.contact.addressLine1}</p>
                    <p>{companyInfo.contact.addressLine2}</p>
                  </div>

                  <div>
                    <p className="text-[11px] uppercase tracking-[0.18em] text-[#475569] font-semibold mb-1">
                      Telephone (Placeholder)
                    </p>
                    <p>{companyInfo.contact.phone}</p>
                  </div>

                  <div>
                    <p className="text-[11px] uppercase tracking-[0.18em] text-[#475569] font-semibold mb-1">
                      Email (Placeholder)
                    </p>
                    <p>{companyInfo.contact.email}</p>
                  </div>

                  <div>
                    <p className="text-[11px] uppercase tracking-[0.18em] text-[#475569] font-semibold mb-1">
                      Office Hours
                    </p>
                    <p className="text-[#475569]">{companyInfo.contact.hours}</p>
                  </div>
                </address>
              </div>

              {/* Neutral Architectural Location Placeholder */}
              <div className="bg-[#F8FAFC] border border-[#CBD5E1] p-6 space-y-3">
                <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.18em] text-[#475569] font-semibold">
                  <span>Location Reference (Demo)</span>
                  <span className="text-[#1D4ED8]">Colombo 08</span>
                </div>
                <div className="h-44 bg-white border border-[#CBD5E1] flex flex-col items-center justify-center p-6 text-center">
                  <span className="text-xs font-mono uppercase tracking-[0.2em] text-black">
                    6.9147° N, 79.8778° E (Regional Area)
                  </span>
                  <p className="mt-2 text-xs text-[#475569] max-w-xs">
                    Neutral map placeholder — no real commercial office address
                    is claimed for this fictional brand.
                  </p>
                </div>
              </div>
            </div>

            {/* Form */}
            <div className="lg:col-span-7">
              <SectionLabel>SEND A MESSAGE</SectionLabel>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-black mb-6">
                General &amp; Project Inquiries
              </h2>
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

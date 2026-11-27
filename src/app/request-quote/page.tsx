import type { Metadata } from "next";
import { PageBanner } from "@/components/ui/PageBanner";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { QuoteForm } from "@/components/forms/QuoteForm";

export const metadata: Metadata = {
  title: "Request a Quote",
  description:
    "Request a construction or civil engineering project quotation from STRATUM BUILDWORKS (Portfolio Demonstration).",
};

interface RequestQuotePageProps {
  searchParams: Promise<{ type?: string }>;
}

export default async function RequestQuotePage({
  searchParams,
}: RequestQuotePageProps) {
  const { type } = await searchParams;

  return (
    <>
      <PageBanner
        label="PROJECT INQUIRY"
        title="Request a Project Quotation."
        description="Share your project parameters, location in Sri Lanka, and indicative LKR budget range. All submissions on this demonstration site are handled locally."
      />

      <section className="bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-16 lg:py-22">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
            <div className="lg:col-span-4 space-y-6">
              <SectionLabel>WHAT TO EXPECT</SectionLabel>
              <h2 className="font-display text-2xl font-bold text-black">
                Structured Estimation Process
              </h2>
              <p className="text-sm text-[#475569] leading-relaxed">
                In a live engagement, our Quantity Surveying and Engineering
                desk reviews your drawings, schedules a site reconnaissance, and
                prepares an itemised Bill of Quantities (BOQ).
              </p>
              <div className="border-t border-[#CBD5E1] pt-5 space-y-3 text-sm text-[#090B0F]">
                <p>01 — Preliminary Scope Review</p>
                <p>02 — Site Access &amp; Soil Assessment</p>
                <p>03 — Itemised BOQ &amp; Programme</p>
              </div>
            </div>

            <div className="lg:col-span-8">
              <QuoteForm initialType={type} />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

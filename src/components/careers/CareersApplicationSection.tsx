"use client";

import { useState } from "react";
import type { JobOpening } from "@/data/careers";

interface CareersApplicationSectionProps {
  openings: JobOpening[];
}

export function CareersApplicationSection({
  openings,
}: CareersApplicationSectionProps) {
  const [expandedId, setExpandedId] = useState<string | null>(
    openings[0]?.id ?? null
  );
  const [selectedPosition, setSelectedPosition] = useState<string>(
    openings[0]?.title ?? "Civil Engineer"
  );
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [coverLetter, setCoverLetter] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);

  const handleApplyClick = (title: string) => {
    setSelectedPosition(title);
    setSubmitted(false);
    const formEl = document.getElementById("careers-application-form");
    formEl?.scrollIntoView({ behavior: "smooth" });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors: Record<string, string> = {};

    if (!fullName.trim()) newErrors.fullName = "Full name is required.";
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      newErrors.email = "Please enter a valid email address.";
    }
    if (!phone.trim() || phone.trim().length < 7) {
      newErrors.phone = "Please enter a valid contact phone number.";
    }
    if (!coverLetter.trim() || coverLetter.trim().length < 20) {
      newErrors.coverLetter =
        "Please provide a brief cover note (at least 20 characters).";
    }

    setErrors(newErrors);
    if (Object.keys(newErrors).length === 0) {
      setSubmitted(true);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
      {/* Sample Openings Accordion */}
      <div className="lg:col-span-7 space-y-4">
        <div className="mb-6">
          <p className="text-xs uppercase tracking-[0.18em] text-[#1D4ED8] font-semibold">
            SAMPLE OPENINGS — DEMONSTRATION ONLY
          </p>
          <h2 className="mt-2 font-display text-2xl sm:text-3xl font-bold text-black">
            Current Sample Positions
          </h2>
        </div>

        {openings.map((job) => {
          const isOpen = expandedId === job.id;
          return (
            <div
              key={job.id}
              className="border border-[#CBD5E1] bg-white"
            >
              <button
                type="button"
                onClick={() => setExpandedId(isOpen ? null : job.id)}
                aria-expanded={isOpen}
                className="w-full text-left p-6 flex items-start justify-between gap-4 hover:bg-[#F8FAFC] transition-colors"
              >
                <div>
                  <span className="text-[11px] font-mono uppercase tracking-[0.16em] text-[#1D4ED8] font-semibold">
                    {job.code} · {job.department}
                  </span>
                  <h3 className="mt-1 font-display text-xl font-bold text-black">
                    {job.title}
                  </h3>
                  <p className="mt-1 text-xs uppercase tracking-[0.14em] text-[#475569]">
                    {job.location} — {job.experience}
                  </p>
                </div>
                <span
                  aria-hidden="true"
                  className="text-lg font-mono text-black shrink-0 pt-1"
                >
                  {isOpen ? "−" : "+"}
                </span>
              </button>

              {isOpen && (
                <div className="px-6 pb-6 pt-3 border-t border-[#CBD5E1] space-y-5 bg-[#F8FAFC]">
                  <p className="text-sm text-[#090B0F] leading-relaxed">
                    {job.summary}
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <h4 className="text-[11px] uppercase tracking-[0.16em] font-bold text-black mb-2">
                        Responsibilities
                      </h4>
                      <ul className="space-y-1.5 text-xs text-[#475569]">
                        {job.responsibilities.map((r) => (
                          <li key={r}>— {r}</li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <h4 className="text-[11px] uppercase tracking-[0.16em] font-bold text-black mb-2">
                        Requirements
                      </h4>
                      <ul className="space-y-1.5 text-xs text-[#475569]">
                        {job.requirements.map((req) => (
                          <li key={req}>— {req}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleApplyClick(job.title)}
                    className="px-5 py-2.5 bg-black text-white text-xs uppercase tracking-[0.16em] font-semibold hover:bg-[#1D4ED8] transition-colors"
                  >
                    Select Position to Apply →
                  </button>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Application Form */}
      <div
        id="careers-application-form"
        className="lg:col-span-5 bg-[#F8FAFC] p-7 sm:p-8 border border-[#CBD5E1]"
      >
        <p className="text-[11px] uppercase tracking-[0.18em] text-[#1D4ED8] font-semibold">
          DEMONSTRATION FORM
        </p>
        <h3 className="mt-2 font-display text-2xl font-bold text-black">
          Sample Application
        </h3>
        <p className="mt-2 text-xs text-[#475569] leading-relaxed">
          This is a frontend portfolio demonstration. Submitted details are
          validated locally and are not transmitted to a live recruitment
          system.
        </p>

        {submitted ? (
          <div
            role="status"
            className="mt-6 p-6 bg-black text-white space-y-3 border border-[#1E293B]"
          >
            <p className="text-xs uppercase tracking-[0.18em] text-[#60A5FA] font-semibold">
              Demonstration Submission Recorded Locally
            </p>
            <p className="text-sm leading-relaxed text-[#E2E8F0]">
              Thank you, {fullName}. Your sample application for{" "}
              <strong className="text-white">{selectedPosition}</strong> passed
              client-side validation. No personal data was transmitted or stored
              on a server.
            </p>
            <button
              type="button"
              onClick={() => {
                setSubmitted(false);
                setFullName("");
                setEmail("");
                setPhone("");
                setCoverLetter("");
              }}
              className="mt-2 px-4 py-2 border border-white text-xs uppercase tracking-[0.14em] font-semibold hover:bg-[#1D4ED8] transition-colors"
            >
              Reset Demo Form
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
            <div>
              <label
                htmlFor="career-name"
                className="block text-xs uppercase tracking-[0.14em] font-semibold text-black mb-1.5"
              >
                Full Name *
              </label>
              <input
                id="career-name"
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-white border border-[#CBD5E1] text-sm text-black focus:border-[#1D4ED8] focus:outline-none"
                placeholder="e.g. Kavinda Perera"
              />
              {errors.fullName && (
                <p className="mt-1 text-xs text-[#1D4ED8]">{errors.fullName}</p>
              )}
            </div>

            <div>
              <label
                htmlFor="career-email"
                className="block text-xs uppercase tracking-[0.14em] font-semibold text-black mb-1.5"
              >
                Email Address *
              </label>
              <input
                id="career-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-white border border-[#CBD5E1] text-sm text-black focus:border-[#1D4ED8] focus:outline-none"
                placeholder="name@example.com"
              />
              {errors.email && (
                <p className="mt-1 text-xs text-[#1D4ED8]">{errors.email}</p>
              )}
            </div>

            <div>
              <label
                htmlFor="career-phone"
                className="block text-xs uppercase tracking-[0.14em] font-semibold text-black mb-1.5"
              >
                Phone Number *
              </label>
              <input
                id="career-phone"
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-white border border-[#CBD5E1] text-sm text-black focus:border-[#1D4ED8] focus:outline-none"
                placeholder="+94 77 000 0000"
              />
              {errors.phone && (
                <p className="mt-1 text-xs text-[#1D4ED8]">{errors.phone}</p>
              )}
            </div>

            <div>
              <label
                htmlFor="career-position"
                className="block text-xs uppercase tracking-[0.14em] font-semibold text-black mb-1.5"
              >
                Position *
              </label>
              <select
                id="career-position"
                value={selectedPosition}
                onChange={(e) => setSelectedPosition(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-white border border-[#CBD5E1] text-sm text-black focus:border-[#1D4ED8] focus:outline-none"
              >
                {openings.map((job) => (
                  <option key={job.id} value={job.title}>
                    {job.title}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="career-cover"
                className="block text-xs uppercase tracking-[0.14em] font-semibold text-black mb-1.5"
              >
                Cover Note *
              </label>
              <textarea
                id="career-cover"
                rows={4}
                value={coverLetter}
                onChange={(e) => setCoverLetter(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-white border border-[#CBD5E1] text-sm text-black focus:border-[#1D4ED8] focus:outline-none"
                placeholder="Summarize your engineering or site supervision background..."
              />
              {errors.coverLetter && (
                <p className="mt-1 text-xs text-[#1D4ED8]">
                  {errors.coverLetter}
                </p>
              )}
            </div>

            <button
              type="submit"
              className="w-full py-3.5 bg-[#1D4ED8] text-white text-xs uppercase tracking-[0.16em] font-semibold hover:bg-[#1E40AF] transition-colors"
            >
              Preview Demo Submission →
            </button>
          </form>
        )}
      </div>
    </div>
  );
}

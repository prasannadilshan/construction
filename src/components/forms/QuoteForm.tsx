"use client";

import { useState } from "react";

const projectTypes = [
  "Residential",
  "Commercial",
  "Renovation",
  "Civil Engineering",
  "Other",
];

const budgetRangesLKR = [
  "LKR 15M – 30M",
  "LKR 30M – 60M",
  "LKR 60M – 120M",
  "LKR 120M – 250M",
  "Above LKR 250M",
];

export function QuoteForm({ initialType }: { initialType?: string }) {
  const matchedType = projectTypes.find(
    (t) => t.toLowerCase() === initialType?.toLowerCase()
  );

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [projectType, setProjectType] = useState(
    matchedType || projectTypes[0]
  );
  const [location, setLocation] = useState("");
  const [budget, setBudget] = useState(budgetRangesLKR[1]);
  const [startDate, setStartDate] = useState("");
  const [description, setDescription] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: Record<string, string> = {};

    if (!fullName.trim()) nextErrors.fullName = "Full name is required.";
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      nextErrors.email = "A valid email address is required.";
    }
    if (!phone.trim() || phone.trim().length < 7) {
      nextErrors.phone = "A valid phone number is required.";
    }
    if (!location.trim()) {
      nextErrors.location = "Please specify the project location in Sri Lanka.";
    }
    if (!startDate) {
      nextErrors.startDate = "Please select an expected start date.";
    }
    if (!description.trim() || description.trim().length < 20) {
      nextErrors.description =
        "Please provide a brief project description (at least 20 characters).";
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length === 0) {
      setSubmitted(true);
    }
  };

  if (submitted) {
    return (
      <div
        role="status"
        className="bg-black text-white p-8 sm:p-10 border border-[#1E293B] space-y-5"
      >
        <p className="text-xs uppercase tracking-[0.2em] text-[#60A5FA] font-semibold">
          Demonstration Quotation Summary
        </p>
        <h3 className="font-display text-2xl sm:text-3xl font-bold">
          Sample Quote Request Validated
        </h3>
        <p className="text-sm text-[#CBD5E1] leading-relaxed">
          Thank you, {fullName}. This confirms client-side validation for the
          STRATUM BUILDWORKS portfolio demonstration.{" "}
          <strong className="text-white">
            No quotation request was emailed or saved to a production system.
          </strong>
        </p>

        <div className="border-t border-[#1E293B] pt-5 grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
          <div>
            <span className="text-xs text-[#94A3B8] block">Project Type</span>
            <span className="font-medium">{projectType}</span>
          </div>
          <div>
            <span className="text-xs text-[#94A3B8] block">Location</span>
            <span className="font-medium">{location}</span>
          </div>
          <div>
            <span className="text-xs text-[#94A3B8] block">
              Estimated Budget
            </span>
            <span className="font-medium">{budget}</span>
          </div>
          <div>
            <span className="text-xs text-[#94A3B8] block">
              Expected Start
            </span>
            <span className="font-medium">{startDate}</span>
          </div>
        </div>

        <button
          type="button"
          onClick={() => {
            setSubmitted(false);
            setFullName("");
            setEmail("");
            setPhone("");
            setLocation("");
            setStartDate("");
            setDescription("");
          }}
          className="px-6 py-3 border border-white text-xs uppercase tracking-[0.16em] font-semibold hover:bg-[#1D4ED8] transition-colors"
        >
          Start Another Demo Quote
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-6">
      <div className="p-4 bg-[#EFF6FF] border-l-2 border-[#1D4ED8] text-xs text-black leading-relaxed">
        <strong>Portfolio Demonstration Form:</strong> All budget ranges are in
        Sri Lankan Rupees (LKR). Submitting this form demonstrates validation
        and confirmation UI using local browser state only.
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div>
          <label
            htmlFor="quote-name"
            className="block text-xs uppercase tracking-[0.14em] font-semibold text-black mb-2"
          >
            Full Name *
          </label>
          <input
            id="quote-name"
            type="text"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            className="w-full px-4 py-3 bg-white border border-[#CBD5E1] text-sm text-black focus:border-[#1D4ED8] focus:outline-none"
            placeholder="e.g. Ruwan Silva"
          />
          {errors.fullName && (
            <p className="mt-1.5 text-xs text-[#1D4ED8]">{errors.fullName}</p>
          )}
        </div>

        <div>
          <label
            htmlFor="quote-email"
            className="block text-xs uppercase tracking-[0.14em] font-semibold text-black mb-2"
          >
            Email Address *
          </label>
          <input
            id="quote-email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full px-4 py-3 bg-white border border-[#CBD5E1] text-sm text-black focus:border-[#1D4ED8] focus:outline-none"
            placeholder="name@example.com"
          />
          {errors.email && (
            <p className="mt-1.5 text-xs text-[#1D4ED8]">{errors.email}</p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div>
          <label
            htmlFor="quote-phone"
            className="block text-xs uppercase tracking-[0.14em] font-semibold text-black mb-2"
          >
            Phone Number *
          </label>
          <input
            id="quote-phone"
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="w-full px-4 py-3 bg-white border border-[#CBD5E1] text-sm text-black focus:border-[#1D4ED8] focus:outline-none"
            placeholder="+94 77 000 0000"
          />
          {errors.phone && (
            <p className="mt-1.5 text-xs text-[#1D4ED8]">{errors.phone}</p>
          )}
        </div>

        <div>
          <label
            htmlFor="quote-type"
            className="block text-xs uppercase tracking-[0.14em] font-semibold text-black mb-2"
          >
            Project Type *
          </label>
          <select
            id="quote-type"
            value={projectType}
            onChange={(e) => setProjectType(e.target.value)}
            className="w-full px-4 py-3 bg-white border border-[#CBD5E1] text-sm text-black focus:border-[#1D4ED8] focus:outline-none"
          >
            {projectTypes.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        <div>
          <label
            htmlFor="quote-location"
            className="block text-xs uppercase tracking-[0.14em] font-semibold text-black mb-2"
          >
            Project Location *
          </label>
          <input
            id="quote-location"
            type="text"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            className="w-full px-4 py-3 bg-white border border-[#CBD5E1] text-sm text-black focus:border-[#1D4ED8] focus:outline-none"
            placeholder="e.g. Nawala, Colombo"
          />
          {errors.location && (
            <p className="mt-1.5 text-xs text-[#1D4ED8]">{errors.location}</p>
          )}
        </div>

        <div>
          <label
            htmlFor="quote-budget"
            className="block text-xs uppercase tracking-[0.14em] font-semibold text-black mb-2"
          >
            Estimated Budget (LKR) *
          </label>
          <select
            id="quote-budget"
            value={budget}
            onChange={(e) => setBudget(e.target.value)}
            className="w-full px-4 py-3 bg-white border border-[#CBD5E1] text-sm text-black focus:border-[#1D4ED8] focus:outline-none"
          >
            {budgetRangesLKR.map((range) => (
              <option key={range} value={range}>
                {range}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="quote-date"
            className="block text-xs uppercase tracking-[0.14em] font-semibold text-black mb-2"
          >
            Expected Start Date *
          </label>
          <input
            id="quote-date"
            type="date"
            value={startDate}
            onChange={(e) => setStartDate(e.target.value)}
            className="w-full px-4 py-3 bg-white border border-[#CBD5E1] text-sm text-black focus:border-[#1D4ED8] focus:outline-none"
          />
          {errors.startDate && (
            <p className="mt-1.5 text-xs text-[#1D4ED8]">{errors.startDate}</p>
          )}
        </div>
      </div>

      <div>
        <label
          htmlFor="quote-description"
          className="block text-xs uppercase tracking-[0.14em] font-semibold text-black mb-2"
        >
          Project Description &amp; Land Status *
        </label>
        <textarea
          id="quote-description"
          rows={5}
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="w-full px-4 py-3 bg-white border border-[#CBD5E1] text-sm text-black focus:border-[#1D4ED8] focus:outline-none"
          placeholder="Outline approximate floor area (sq. ft.), number of storeys, whether architectural drawings are ready, and key site conditions..."
        />
        {errors.description && (
          <p className="mt-1.5 text-xs text-[#1D4ED8]">{errors.description}</p>
        )}
      </div>

      <button
        type="submit"
        className="px-8 py-4 bg-[#1D4ED8] text-white text-xs uppercase tracking-[0.16em] font-semibold hover:bg-[#1E40AF] transition-colors"
      >
        Preview Quotation Inquiry →
      </button>
    </form>
  );
}

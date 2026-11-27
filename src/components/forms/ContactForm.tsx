"use client";

import { useState } from "react";

const inquiryTypes = [
  "General Enquiry",
  "New Construction Project",
  "Commercial Tender",
  "Renovation & Restoration",
  "Engineering Consultation",
];

export function ContactForm() {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [inquiryType, setInquiryType] = useState(inquiryTypes[0]);
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: Record<string, string> = {};

    if (!fullName.trim()) nextErrors.fullName = "Please enter your full name.";
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      nextErrors.email = "Please enter a valid email address.";
    }
    if (!phone.trim() || phone.trim().length < 7) {
      nextErrors.phone = "Please enter a valid phone number.";
    }
    if (!message.trim() || message.trim().length < 15) {
      nextErrors.message =
        "Please include a brief message (at least 15 characters).";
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
        className="bg-black text-white p-8 border border-[#1E293B] space-y-4"
      >
        <p className="text-xs uppercase tracking-[0.2em] text-[#60A5FA] font-semibold">
          Demonstration Confirmation
        </p>
        <h3 className="font-display text-2xl font-bold">
          Validation Complete (Demo Mode)
        </h3>
        <p className="text-sm text-[#CBD5E1] leading-relaxed">
          Thank you, {fullName}. Your sample inquiry regarding{" "}
          <strong className="text-white">{inquiryType}</strong> has been
          validated locally. Because this is a portfolio demonstration website,
          no message was sent to an external server or email inbox.
        </p>
        <button
          type="button"
          onClick={() => {
            setSubmitted(false);
            setFullName("");
            setEmail("");
            setPhone("");
            setMessage("");
          }}
          className="px-5 py-3 border border-white text-xs uppercase tracking-[0.16em] font-semibold hover:bg-[#1D4ED8] transition-colors"
        >
          Send Another Demo Inquiry
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      <div className="p-4 bg-[#EFF6FF] border-l-2 border-[#1D4ED8] text-xs text-black leading-relaxed">
        <strong>Demonstration Notice:</strong> This contact form validates
        inputs in your browser for portfolio demonstration and does not transmit
        real messages.
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label
            htmlFor="contact-name"
            className="block text-xs uppercase tracking-[0.14em] font-semibold text-black mb-2"
          >
            Full Name *
          </label>
          <input
            id="contact-name"
            type="text"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            className="w-full px-4 py-3 bg-white border border-[#CBD5E1] text-sm text-black focus:border-[#1D4ED8] focus:outline-none"
            placeholder="Your full name"
          />
          {errors.fullName && (
            <p className="mt-1.5 text-xs text-[#1D4ED8]">{errors.fullName}</p>
          )}
        </div>

        <div>
          <label
            htmlFor="contact-email"
            className="block text-xs uppercase tracking-[0.14em] font-semibold text-black mb-2"
          >
            Email Address *
          </label>
          <input
            id="contact-email"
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

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label
            htmlFor="contact-phone"
            className="block text-xs uppercase tracking-[0.14em] font-semibold text-black mb-2"
          >
            Phone Number *
          </label>
          <input
            id="contact-phone"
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
            htmlFor="contact-type"
            className="block text-xs uppercase tracking-[0.14em] font-semibold text-black mb-2"
          >
            Inquiry Type *
          </label>
          <select
            id="contact-type"
            value={inquiryType}
            onChange={(e) => setInquiryType(e.target.value)}
            className="w-full px-4 py-3 bg-white border border-[#CBD5E1] text-sm text-black focus:border-[#1D4ED8] focus:outline-none"
          >
            {inquiryTypes.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label
          htmlFor="contact-message"
          className="block text-xs uppercase tracking-[0.14em] font-semibold text-black mb-2"
        >
          Message *
        </label>
        <textarea
          id="contact-message"
          rows={5}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className="w-full px-4 py-3 bg-white border border-[#CBD5E1] text-sm text-black focus:border-[#1D4ED8] focus:outline-none"
          placeholder="Describe your site location, project scope, or inquiry..."
        />
        {errors.message && (
          <p className="mt-1.5 text-xs text-[#1D4ED8]">{errors.message}</p>
        )}
      </div>

      <button
        type="submit"
        className="px-8 py-4 bg-[#1D4ED8] text-white text-xs uppercase tracking-[0.16em] font-semibold hover:bg-[#1E40AF] transition-colors"
      >
        Submit Demo Inquiry →
      </button>
    </form>
  );
}

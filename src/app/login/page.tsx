import Link from "next/link";
import { redirect } from "next/navigation";
import type { Metadata } from "next";
import {
  auth,
  isGoogleAuthConfigured,
  isMicrosoftAuthConfigured,
} from "@/auth";
import { signInWithGoogle, signInWithMicrosoft } from "./actions";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { AnimatedImage } from "@/components/ui/AnimatedImage";
import { AnimatedBackgroundImage } from "@/components/ui/AnimatedBackgroundImage";

export const metadata: Metadata = {
  title: "Client Portal Login",
  description:
    "Sign in to the STRATUM BUILDWORKS Client Portal using Google or Microsoft social authentication, or explore the Demo Portal Preview.",
};

export default async function LoginPage() {
  const session = await auth();
  if (session) {
    redirect("/portal");
  }

  return (
    <section className="bg-white border-b border-[#E2E8F0]">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 min-h-[calc(100vh-5rem)]">
        {/* Left Split — Animated Background + Compact Foreground Frame */}
        <div className="relative overflow-hidden lg:col-span-6 bg-black text-white flex flex-col justify-between p-8 sm:p-12 lg:p-14">
          <AnimatedBackgroundImage
            src="https://images.unsplash.com/photo-1590496793929-36417d3117de?auto=format&fit=crop&w=720&q=65"
            alt="Construction site architecture background"
            priority
            overlayClassName="bg-black/82"
          />

          <div className="relative z-10">
            <SectionLabel light>CLIENT PORTAL</SectionLabel>
            <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold leading-[1.08]">
              Transparent Milestone &amp; Site Governance.
            </h1>
            <p className="mt-4 text-sm sm:text-base text-[#CBD5E1] max-w-md leading-relaxed">
              Access sample construction progress logs, structural inspection
              milestones, and project documentation in one dedicated workspace.
            </p>
          </div>

          <div className="relative z-10 mt-8 max-w-md">
            <AnimatedImage
              src="https://images.unsplash.com/photo-1590496793929-36417d3117de?auto=format&fit=crop&w=640&q=65"
              alt="Architectural construction site — representative portal imagery"
              sizes="(max-width: 1024px) 90vw, 420px"
              priority
              aspectClassName="aspect-[16/10]"
              darkBorder
              caption="Site Progress Tracking (Sample)"
            />
          </div>

          <p className="relative z-10 mt-6 text-xs text-[#94A3B8]">
            STRATUM BUILDWORKS — Built on Precision. Designed to Last.
          </p>
        </div>

        {/* Right Split — OAuth + Demo Preview */}
        <div className="lg:col-span-6 flex items-center justify-center p-8 sm:p-12 lg:p-16 bg-[#F8FAFC]">
          <div className="w-full max-w-md space-y-8 bg-white border border-[#CBD5E1] p-7 sm:p-9">
            <div>
              <p className="text-[11px] uppercase tracking-[0.2em] text-[#1D4ED8] font-semibold">
                PORTAL ACCESS
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold text-black">
                Sign In to Client Portal
              </h2>
              <p className="mt-2 text-sm text-[#475569] leading-relaxed">
                Authenticate with your Google or Microsoft account to access the
                protected portal route.
              </p>
            </div>

            <div className="space-y-3">
              {isGoogleAuthConfigured ? (
                <form action={signInWithGoogle}>
                  <button
                    type="submit"
                    className="w-full flex items-center justify-center gap-3 px-5 py-3.5 bg-black text-white text-xs uppercase tracking-[0.15em] font-semibold hover:bg-[#1D4ED8] transition-colors"
                  >
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      aria-hidden="true"
                    >
                      <path d="M21.35 11.1h-9.17v2.73h6.51c-.33 3.81-3.5 5.44-6.5 5.44C8.36 19.27 5 16.25 5 12c0-4.1 3.2-7.27 7.2-7.27 3.09 0 4.9 1.97 4.9 1.97L19 4.72S16.56 2 12.1 2C6.42 2 2.03 6.8 2.03 12c0 5.05 4.13 10 10.22 10 5.35 0 9.25-3.67 9.25-9.09 0-1.15-.15-1.81-.15-1.81Z" />
                    </svg>
                    <span>Continue with Google</span>
                  </button>
                </form>
              ) : (
                <div className="p-4 border border-[#CBD5E1] bg-[#F8FAFC] text-xs text-black space-y-1">
                  <p className="font-semibold uppercase tracking-[0.12em]">
                    Google OAuth Ready to Configure
                  </p>
                  <p className="text-[#475569]">
                    Set <code className="font-mono">AUTH_GOOGLE_ID</code> and{" "}
                    <code className="font-mono">AUTH_GOOGLE_SECRET</code> in{" "}
                    <code className="font-mono">.env.local</code> to enable
                    Google sign-in.
                  </p>
                </div>
              )}

              {isMicrosoftAuthConfigured ? (
                <form action={signInWithMicrosoft}>
                  <button
                    type="submit"
                    className="w-full flex items-center justify-center gap-3 px-5 py-3.5 border border-black bg-white text-black text-xs uppercase tracking-[0.15em] font-semibold hover:bg-[#EFF6FF] transition-colors"
                  >
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      aria-hidden="true"
                    >
                      <path d="M11.4 2H2v9.4h9.4V2Zm10.6 0h-9.4v9.4H22V2ZM11.4 12.6H2V22h9.4v-9.4Zm10.6 0h-9.4V22H22v-9.4Z" />
                    </svg>
                    <span>Continue with Microsoft</span>
                  </button>
                </form>
              ) : (
                <div className="p-4 border border-[#CBD5E1] bg-[#F8FAFC] text-xs text-black space-y-1">
                  <p className="font-semibold uppercase tracking-[0.12em]">
                    Microsoft OAuth Ready to Configure
                  </p>
                  <p className="text-[#475569]">
                    Set{" "}
                    <code className="font-mono">AUTH_MICROSOFT_ENTRA_ID_ID</code>{" "}
                    and{" "}
                    <code className="font-mono">
                      AUTH_MICROSOFT_ENTRA_ID_SECRET
                    </code>{" "}
                    in <code className="font-mono">.env.local</code> to enable
                    Microsoft sign-in.
                  </p>
                </div>
              )}
            </div>

            {/* Demo Portal Preview */}
            <div className="pt-6 border-t border-[#CBD5E1] space-y-3">
              <p className="text-xs uppercase tracking-[0.16em] text-[#475569] font-semibold">
                Portfolio Demonstration Preview
              </p>
              <p className="text-xs text-[#475569] leading-relaxed">
                Viewing without OAuth credentials? Inspect the Client Portal UI
                using clearly labeled fictional sample records.
              </p>
              <Link
                href="/portal/demo"
                className="block w-full text-center px-5 py-3.5 bg-[#1D4ED8] text-white text-xs uppercase tracking-[0.16em] font-semibold hover:bg-[#1E40AF] transition-colors"
              >
                Open Demo Portal Preview →
              </Link>
            </div>

            <p className="text-[11px] text-[#475569] leading-relaxed">
              Privacy Notice: Authentication is handled server-side via Auth.js.
              Sample portal records shown after sign-in are static demonstration
              data and do not represent live client contracts.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

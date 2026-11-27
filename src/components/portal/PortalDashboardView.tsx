import Link from "next/link";
import { samplePortalData } from "@/data/portal";
import { signOutPortal } from "@/app/login/actions";
import { SectionLabel } from "@/components/ui/SectionLabel";

interface PortalDashboardViewProps {
  userName: string;
  userEmail?: string | null;
  isDemoMode: boolean;
}

export function PortalDashboardView({
  userName,
  userEmail,
  isDemoMode,
}: PortalDashboardViewProps) {
  const { project, milestones, recentUpdates, documents, demoBanner } =
    samplePortalData;

  return (
    <div className="bg-[#F8FAFC] min-h-[calc(100vh-5rem)]">
      {/* Demo / Sample Data Notice */}
      <div className="bg-[#1D4ED8] text-white border-b border-[#1E40AF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
          <p className="font-medium tracking-wide">
            {isDemoMode ? "DEMO PORTAL PREVIEW — " : "PORTAL DEMONSTRATION — "}
            {demoBanner}
          </p>
          {isDemoMode && (
            <Link
              href="/login"
              className="underline font-semibold uppercase tracking-[0.14em] shrink-0"
            >
              Sign-In Options
            </Link>
          )}
        </div>
      </div>

      {/* Portal Top Bar / Account Menu */}
      <section className="bg-black text-white border-b border-[#1E293B]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-10 sm:py-12 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <SectionLabel light>
              {isDemoMode ? "DEMO ACCOUNT" : "AUTHENTICATED CLIENT SESSION"}
            </SectionLabel>
            <h1 className="font-display text-2xl sm:text-4xl font-bold">
              Welcome, {userName}
            </h1>
            <p className="mt-1.5 text-xs text-[#CBD5E1]">
              {userEmail
                ? `Signed in as ${userEmail} — Viewing fictional sample project dossier`
                : "Viewing fictional sample project dossier for portfolio demonstration"}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 border-t md:border-t-0 border-[#1E293B] pt-4 md:pt-0">
            <Link
              href="/projects"
              className="px-4 py-2.5 border border-[#CBD5E1] text-xs uppercase tracking-[0.14em] font-semibold text-white hover:bg-[#1E293B] transition-colors"
            >
              Portfolio
            </Link>
            {isDemoMode ? (
              <Link
                href="/login"
                className="px-5 py-2.5 bg-[#1D4ED8] text-white text-xs uppercase tracking-[0.14em] font-semibold hover:bg-[#1E40AF] transition-colors"
              >
                Exit Demo Preview
              </Link>
            ) : (
              <form action={signOutPortal}>
                <button
                  type="submit"
                  className="px-5 py-2.5 bg-[#1D4ED8] text-white text-xs uppercase tracking-[0.14em] font-semibold hover:bg-[#1E40AF] transition-colors"
                >
                  Sign Out
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* Main Portal Content */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-12 lg:py-16 space-y-12">
        {/* Project Overview + Completion Progress */}
        <div className="bg-white border border-[#CBD5E1] p-6 sm:p-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-2">
              <span className="text-[11px] font-mono uppercase tracking-[0.18em] text-[#1D4ED8] font-semibold">
                {project.code}
              </span>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-black">
                {project.name}
              </h2>
              <p className="text-sm text-[#475569]">
                {project.category} · {project.location}
              </p>
            </div>

            <div className="lg:col-span-5 space-y-3">
              <div className="flex items-baseline justify-between">
                <span className="text-xs uppercase tracking-[0.16em] font-semibold text-black">
                  Overall Completion (Sample)
                </span>
                <span className="font-display text-3xl font-extrabold text-black">
                  {project.completionPercentage}%
                </span>
              </div>
              <div
                className="w-full h-3 bg-[#EFF6FF] border border-[#DBEAFE] overflow-hidden"
                role="progressbar"
                aria-valuenow={project.completionPercentage}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-label="Sample project completion percentage"
              >
                <div
                  className="h-full bg-[#1D4ED8]"
                  style={{ width: `${project.completionPercentage}%` }}
                />
              </div>
              <div className="flex justify-between text-xs text-[#475569]">
                <span>Started: {project.startDate}</span>
                <span>Target Handover: {project.estimatedHandover}</span>
              </div>
            </div>
          </div>

          <div className="mt-8 pt-6 border-t border-[#CBD5E1] grid grid-cols-1 sm:grid-cols-3 gap-6 text-sm">
            <div>
              <span className="text-[11px] uppercase tracking-[0.16em] text-[#475569] block">
                Indicative Contract Value
              </span>
              <span className="font-semibold text-black">
                {project.contractValue}
              </span>
            </div>
            <div>
              <span className="text-[11px] uppercase tracking-[0.16em] text-[#475569] block">
                Assigned Project Manager
              </span>
              <span className="font-semibold text-black">
                {project.projectManager.name}
              </span>
            </div>
            <div>
              <span className="text-[11px] uppercase tracking-[0.16em] text-[#475569] block">
                Record Classification
              </span>
              <span className="font-semibold text-[#1D4ED8]">
                Static Fictional Demo Record
              </span>
            </div>
          </div>
        </div>

        {/* Construction Milestones Timeline */}
        <div>
          <SectionLabel>CONSTRUCTION MILESTONES (SAMPLE)</SectionLabel>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-black mb-8">
            Phase-by-Phase Progress Schedule
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {milestones.map((ms, index) => {
              const statusStyle =
                ms.status === "Completed"
                  ? "bg-black text-white"
                  : ms.status === "In Progress"
                    ? "bg-[#1D4ED8] text-white"
                    : "bg-[#EFF6FF] text-[#1D4ED8] border border-[#DBEAFE]";

              return (
                <div
                  key={ms.id}
                  className="bg-white border border-[#CBD5E1] p-6 flex flex-col justify-between gap-4"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-4">
                      <span className="text-xs font-mono text-[#475569]">
                        PHASE 0{index + 1}
                      </span>
                      <span
                        className={`px-2.5 py-1 text-[10px] uppercase tracking-[0.15em] font-semibold ${statusStyle}`}
                      >
                        {ms.status}
                      </span>
                    </div>
                    <h3 className="font-display text-lg font-bold text-black">
                      {ms.phase}
                    </h3>
                    <p className="mt-2 text-sm text-[#475569] leading-relaxed">
                      {ms.summary}
                    </p>
                  </div>
                  <p className="pt-4 border-t border-[#E2E8F0] text-xs font-mono text-black">
                    {ms.dateRange}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Recent Updates + Sample Documents + Contact PM */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Recent Updates */}
          <div className="lg:col-span-7 space-y-5">
            <SectionLabel>SITE LOGS</SectionLabel>
            <h2 className="font-display text-2xl font-bold text-black">
              Recent Sample Updates
            </h2>
            <div className="bg-white border border-[#CBD5E1] divide-y divide-[#CBD5E1] px-6">
              {recentUpdates.map((upd) => (
                <article key={upd.id} className="py-5 space-y-1.5">
                  <div className="flex items-center justify-between gap-4 text-xs text-[#475569]">
                    <span className="font-mono text-[#1D4ED8] font-semibold">
                      {upd.date}
                    </span>
                    <span>Logged by {upd.author}</span>
                  </div>
                  <h3 className="font-display text-lg font-bold text-black">
                    {upd.title}
                  </h3>
                  <p className="text-sm text-[#475569] leading-relaxed">
                    {upd.summary}
                  </p>
                </article>
              ))}
            </div>
          </div>

          {/* Documents + Contact PM */}
          <div className="lg:col-span-5 space-y-8">
            <div className="bg-white border border-[#CBD5E1] p-6 sm:p-7 space-y-4">
              <h2 className="text-xs uppercase tracking-[0.18em] font-bold text-black">
                Sample Project Documents
              </h2>
              <ul className="divide-y divide-[#E2E8F0]">
                {documents.map((doc) => (
                  <li
                    key={doc.id}
                    className="py-3 flex items-start justify-between gap-4"
                  >
                    <div>
                      <p className="text-sm font-semibold text-black">
                        {doc.title}
                      </p>
                      <p className="text-xs text-[#475569]">
                        {doc.category} · Updated {doc.updatedAt}
                      </p>
                    </div>
                    <span className="text-[10px] uppercase tracking-[0.14em] text-[#475569] shrink-0 pt-1">
                      {doc.fileSize}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-black text-white p-6 sm:p-7 space-y-4 border border-[#1E293B]">
              <p className="text-[11px] uppercase tracking-[0.18em] text-[#60A5FA] font-semibold">
                Contact Project Manager (Sample)
              </p>
              <h3 className="font-display text-xl font-bold">
                {project.projectManager.name}
              </h3>
              <p className="text-xs text-[#CBD5E1]">
                {project.projectManager.designation}
              </p>
              <div className="pt-2 space-y-1 text-sm text-[#E2E8F0]">
                <p>Email: {project.projectManager.email}</p>
                <p>Tel: {project.projectManager.phone}</p>
              </div>
              <Link
                href="/contact"
                className="inline-block mt-2 px-5 py-2.5 bg-[#1D4ED8] text-white text-xs uppercase tracking-[0.14em] font-semibold hover:bg-[#1E40AF] transition-colors"
              >
                Send Site Inquiry →
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

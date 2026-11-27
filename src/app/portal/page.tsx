import { redirect } from "next/navigation";
import type { Metadata } from "next";
import { auth } from "@/auth";
import { PortalDashboardView } from "@/components/portal/PortalDashboardView";

export const metadata: Metadata = {
  title: "Client Portal",
  description:
    "Authenticated client portal demonstration for STRATUM BUILDWORKS.",
  robots: {
    index: false,
    follow: false,
  },
};

export default async function ClientPortalPage() {
  const session = await auth();

  if (!session?.user) {
    redirect("/login");
  }

  return (
    <PortalDashboardView
      userName={session.user.name || "Authenticated Client"}
      userEmail={session.user.email}
      isDemoMode={false}
    />
  );
}

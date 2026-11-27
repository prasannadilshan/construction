import type { Metadata } from "next";
import { PortalDashboardView } from "@/components/portal/PortalDashboardView";

export const metadata: Metadata = {
  title: "Demo Portal Preview",
  description:
    "Fictional demonstration preview of the STRATUM BUILDWORKS Client Portal.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function DemoPortalPreviewPage() {
  return (
    <PortalDashboardView
      userName="Demo Visitor"
      userEmail={null}
      isDemoMode={true}
    />
  );
}

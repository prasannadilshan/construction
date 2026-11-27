export interface PortalMilestone {
  id: string;
  phase: string;
  status: "Completed" | "In Progress" | "Upcoming";
  dateRange: string;
  summary: string;
}

export interface PortalUpdate {
  id: string;
  date: string;
  title: string;
  summary: string;
  author: string;
}

export interface PortalDocument {
  id: string;
  title: string;
  category: string;
  updatedAt: string;
  fileSize: string;
}

export const samplePortalData = {
  demoBanner:
    "DEMONSTRATION PORTAL — Fictional sample project data shown for portfolio preview. Not connected to live client records.",
  project: {
    code: "SB-2026-CLM-014 (SAMPLE)",
    name: "Nawala Courtyard Residence (Sample Project)",
    location: "Nawala, Colombo, Sri Lanka",
    category: "Residential Construction",
    completionPercentage: 54,
    startDate: "March 2026",
    estimatedHandover: "February 2027",
    contractValue: "LKR 68.5M (Sample Figure)",
    projectManager: {
      name: "Nadeesha Fernando (Sample)",
      designation: "Project Manager",
      email: "pm-demo@stratum-demo.example",
      phone: "+94 11 000 0148",
    },
  },
  milestones: [
    {
      id: "ms-01",
      phase: "Site Preparation",
      status: "Completed",
      dateRange: "Mar 2026 – Apr 2026",
      summary:
        "Boundary survey, site hoarding, temporary power/water, and excavation completed.",
    },
    {
      id: "ms-02",
      phase: "Foundation",
      status: "Completed",
      dateRange: "Apr 2026 – Jun 2026",
      summary:
        "Pad footings, plinth beams, anti-termite treatment, and ground slab poured and cured.",
    },
    {
      id: "ms-03",
      phase: "Structural Construction",
      status: "In Progress",
      dateRange: "Jul 2026 – Nov 2026",
      summary:
        "First-floor slab cast; second-level columns and masonry infill currently underway.",
    },
    {
      id: "ms-04",
      phase: "Roofing",
      status: "Upcoming",
      dateRange: "Dec 2026 – Jan 2027",
      summary:
        "Structural steel rafters, thermal insulation, and clay tile roof installation.",
    },
    {
      id: "ms-05",
      phase: "Interior Finishing",
      status: "Upcoming",
      dateRange: "Jan 2027 – Feb 2027",
      summary:
        "Plastering, waterproofing, floor tiling, timber joinery, and sanitaryware fit-off.",
    },
    {
      id: "ms-06",
      phase: "Final Inspection",
      status: "Upcoming",
      dateRange: "Late Feb 2027",
      summary:
        "MEP commissioning, snag rectification walkthrough, and as-built dossier handover.",
    },
  ] satisfies PortalMilestone[],
  recentUpdates: [
    {
      id: "upd-01",
      date: "24 Nov 2026",
      title: "Second-Level Column Reinforcement Inspected",
      summary:
        "Lead Civil Engineer completed bar-bending and cover-block verification for Grid A–D columns.",
      author: "Dilani Perera (Sample)",
    },
    {
      id: "upd-02",
      date: "18 Nov 2026",
      title: "28-Day Concrete Cube Test Results Passed",
      summary:
        "Grade 25 concrete samples from the first-floor slab exceeded target compressive strength.",
      author: "Site QA Log (Sample)",
    },
    {
      id: "upd-03",
      date: "10 Nov 2026",
      title: "Electrical Conduit Rough-In Approved",
      summary:
        "Ground-floor concealed conduit routing verified against architectural lighting schedule.",
      author: "Nadeesha Fernando (Sample)",
    },
  ] satisfies PortalUpdate[],
  documents: [
    {
      id: "doc-01",
      title: "Structural Drawing Set — Rev 03 (Sample)",
      category: "Engineering",
      updatedAt: "15 Nov 2026",
      fileSize: "Sample Metadata",
    },
    {
      id: "doc-02",
      title: "Interim Valuation #04 Summary (Sample)",
      category: "Commercial",
      updatedAt: "12 Nov 2026",
      fileSize: "Sample Metadata",
    },
    {
      id: "doc-03",
      title: "Concrete Cube Test Register (Sample)",
      category: "Quality Assurance",
      updatedAt: "18 Nov 2026",
      fileSize: "Sample Metadata",
    },
    {
      id: "doc-04",
      title: "Updated Master Construction Schedule (Sample)",
      category: "Programme",
      updatedAt: "02 Nov 2026",
      fileSize: "Sample Metadata",
    },
  ] satisfies PortalDocument[],
};

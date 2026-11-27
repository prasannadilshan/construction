export interface CompanyStat {
  id: string;
  value: string;
  label: string;
  note: string;
}

export interface ProcessStage {
  number: string;
  title: string;
  summary: string;
  deliverables: string[];
}

export interface CompanyTimelineItem {
  year: string;
  title: string;
  description: string;
}

export interface CoreValue {
  code: string;
  title: string;
  description: string;
}

export const companyInfo = {
  name: "STRATUM BUILDWORKS",
  shortName: "STRATUM",
  tagline: "Built on Precision. Designed to Last.",
  demoNotice:
    "Portfolio Demonstration Notice: STRATUM BUILDWORKS is a fictional construction and engineering brand created by Falconix Technologies. All statistics, projects, team profiles, and records are sample demonstration content.",
  market: "Sri Lanka",
  foundedYear: "2011 (Fictional Sample)",
  contact: {
    addressLine1: "No. 42, Baseline Mawatha (Sample Address)",
    addressLine2: "Colombo 08, Sri Lanka",
    phone: "+94 11 000 0140",
    email: "enquiries@stratum-demo.example",
    hours: "Monday – Friday: 08:30 – 17:30 | Saturday: 09:00 – 13:00",
  },
  hero: {
    label: "CONSTRUCTION & CIVIL ENGINEERING — SRI LANKA",
    headline: "WE BUILD WHAT\nCOMES NEXT.",
    subheadline:
      "From landmark commercial spaces to carefully crafted homes, we deliver construction solutions built on precision, integrity, and lasting value.",
    imageUrl:
      "https://images.unsplash.com/photo-1486325212027-8081e485255e?auto=format&fit=crop&w=720&q=65",
    imageAlt:
      "Modern glass and steel architectural facade — representative portfolio photography",
  },
  intro: {
    label: "WHO WE ARE",
    headline: "Engineering Spaces. Building Confidence.",
    body: "STRATUM BUILDWORKS is a multidisciplinary construction and civil engineering practice concept designed for Sri Lanka's evolving built environment. From tropical modernist residences in Colombo and Galle to commercial complexes and structural infrastructure, our methodology pairs disciplined engineering with architectural restraint.",
    secondaryBody:
      "Every engagement is structured around transparent cost control, documented site supervision, and material durability suited to coastal and highland climates.",
    imageUrl:
      "https://images.unsplash.com/photo-1479839672679-a46483c0e7c8?auto=format&fit=crop&w=720&q=65",
    imageAlt:
      "Architectural blueprints and structural engineering review on site — representative sample image",
  },
  stats: [
    {
      id: "years",
      value: "15+",
      label: "Years of Experience",
      note: "Fictional demonstration figure",
    },
    {
      id: "projects",
      value: "120+",
      label: "Completed Projects",
      note: "Sample portfolio metric",
    },
    {
      id: "engineers",
      value: "35+",
      label: "Engineering Professionals",
      note: "Sample team capacity",
    },
    {
      id: "satisfaction",
      value: "98%",
      label: "Client Satisfaction",
      note: "Fictional benchmark figure",
    },
  ] satisfies CompanyStat[],
  process: [
    {
      number: "01",
      title: "Consultation",
      summary:
        "Site feasibility assessment, climate and soil considerations, preliminary budget framing, and programme alignment.",
      deliverables: ["Site Reconnaissance", "Feasibility Brief", "Indicative Budget Range"],
    },
    {
      number: "02",
      title: "Planning & Design",
      summary:
        "Architectural coordination, structural engineering, MEP integration, bills of quantities, and statutory submission readiness.",
      deliverables: ["Structural Drawings", "Bill of Quantities", "Master Construction Schedule"],
    },
    {
      number: "03",
      title: "Construction",
      summary:
        "Disciplined site execution led by resident engineers, material testing, weekly progress logs, and strict safety protocols.",
      deliverables: ["Milestone Inspections", "Quality Assurance Logs", "Cost & Variation Tracking"],
    },
    {
      number: "04",
      title: "Delivery & Handover",
      summary:
        "Systems commissioning, snag rectification, as-built documentation, and structured post-handover maintenance guidance.",
      deliverables: ["As-Built Dossier", "Commissioning Sign-Off", "Defects Liability Support"],
    },
  ] satisfies ProcessStage[],
  values: [
    {
      code: "V—01",
      title: "Structural Integrity First",
      description:
        "We never compromise on reinforcement detailing, concrete curing discipline, or foundation engineering.",
    },
    {
      code: "V—02",
      title: "Tropical Climate Resilience",
      description:
        "Material selections and waterproofing systems engineered for Sri Lanka's monsoon cycles and coastal salinity.",
    },
    {
      code: "V—03",
      title: "Transparent Cost Governance",
      description:
        "Itemised bills of quantities and documented variation approvals keep budgets predictable from groundbreak to handover.",
    },
    {
      code: "V—04",
      title: "Site Safety Discipline",
      description:
        "Daily toolbox briefings, PPE compliance, and structured scaffolding inspections across every active site.",
    },
  ] satisfies CoreValue[],
  timeline: [
    {
      year: "2011",
      title: "Practice Foundation (Sample Milestone)",
      description:
        "Established as a boutique residential and structural contracting practice serving Greater Colombo.",
    },
    {
      year: "2015",
      title: "Commercial & Civil Expansion",
      description:
        "Expanded into multi-storey commercial offices, piling coordination, and regional infrastructure packages.",
    },
    {
      year: "2019",
      title: "Integrated Design-Build Division",
      description:
        "Unified architectural planning, quantity surveying, and site operations under one coordinated delivery model.",
    },
    {
      year: "2024",
      title: "Digital Client Reporting",
      description:
        "Introduced structured milestone tracking and transparent documentation workflows for residential and corporate clients.",
    },
  ] satisfies CompanyTimelineItem[],
};

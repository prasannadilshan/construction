export interface ServiceItem {
  id: string;
  slug: string;
  code: string;
  title: string;
  shortTitle: string;
  shortDescription: string;
  fullDescription: string;
  imageUrl: string;
  imageAlt: string;
  typicalScope: string[];
  keyDeliverables: string[];
  featuredOnHome: boolean;
}

export const servicesData: ServiceItem[] = [
  {
    id: "srv-residential",
    slug: "residential-construction",
    code: "01",
    title: "Residential Construction",
    shortTitle: "Residential",
    shortDescription:
      "Custom private residences, multi-unit apartments, and tropical modernist villas engineered for longevity.",
    fullDescription:
      "Our residential division delivers bespoke homes, boutique apartments, and coastal villas across Sri Lanka. Every residence balances passive ventilation, natural light, and durable structural framing tailored to local terrain and monsoon conditions.",
    imageUrl:
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=720&q=65",
    imageAlt:
      "Modern residential architectural facade with concrete and timber detailing — sample imagery",
    typicalScope: [
      "Custom single-family and multi-storey private residences",
      "Boutique residential apartment developments",
      "Site excavation, retaining walls, and drainage systems",
      "Architectural concrete, timber joinery, and MEP installation",
    ],
    keyDeliverables: [
      "Detailed construction programme and milestone schedule",
      "Itemised Bill of Quantities (BOQ) and material specification",
      "Weekly site progress photography and quality checklists",
      "Complete as-built drawings and maintenance manual",
    ],
    featuredOnHome: true,
  },
  {
    id: "srv-commercial",
    slug: "commercial-construction",
    code: "02",
    title: "Commercial Construction",
    shortTitle: "Commercial",
    shortDescription:
      "Grade-A office buildings, retail complexes, and corporate headquarters built on strict schedule discipline.",
    fullDescription:
      "We construct commercial offices, mixed-use retail centres, and corporate facilities designed for operational efficiency and long-term asset value. Our project managers coordinate complex MEP systems, facade glazing, and vertical circulation to meet commercial handover targets.",
    imageUrl:
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=720&q=65",
    imageAlt:
      "Contemporary commercial glass and concrete tower — sample imagery",
    typicalScope: [
      "Multi-storey corporate office buildings and business hubs",
      "Retail showrooms, hospitality spaces, and mixed-use complexes",
      "Curtain wall glazing, acoustic partitions, and fire-safety systems",
      "Backup power, HVAC, and building management infrastructure",
    ],
    keyDeliverables: [
      "Critical-path scheduling and subcontractor coordination",
      "Testing and commissioning records for all MEP systems",
      "Occupational safety compliance logs and site audits",
      "Structured handover dossier for facility management teams",
    ],
    featuredOnHome: true,
  },
  {
    id: "srv-civil",
    slug: "civil-engineering",
    code: "03",
    title: "Civil Engineering",
    shortTitle: "Civil Engineering",
    shortDescription:
      "Structural foundations, industrial slabs, retaining structures, and site infrastructure works.",
    fullDescription:
      "Our civil engineering team executes foundational and structural packages that demand rigorous geotechnical understanding. From deep foundations and post-tensioned slabs to industrial logistics yards and stormwater networks, precision governs every pour.",
    imageUrl:
      "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=720&q=65",
    imageAlt:
      "Structural steel and concrete civil engineering construction site — sample imagery",
    typicalScope: [
      "Reinforced concrete frames and heavy-load industrial slabs",
      "Earth retention, slope stabilization, and dewatering works",
      "Internal roadworks, culverts, and stormwater drainage networks",
      "Structural steel fabrication and warehouse portal frames",
    ],
    keyDeliverables: [
      "Concrete cube strength test reports and steel mill certificates",
      "Surveyor setting-out records and level verification",
      "Geotechnical coordination and foundation sign-off logs",
      "Infrastructure testing and drainage flow verification",
    ],
    featuredOnHome: true,
  },
  {
    id: "srv-renovation",
    slug: "renovation-and-restoration",
    code: "04",
    title: "Renovation & Restoration",
    shortTitle: "Renovation",
    shortDescription:
      "Adaptive reuse, structural strengthening, heritage restoration, and modern interior upgrades.",
    fullDescription:
      "We breathe new life into existing structures through careful structural assessment, sensitive heritage preservation, and contemporary spatial reconfiguration. Whether upgrading an older commercial asset or restoring a highland bungalow, we protect original character while meeting modern performance standards.",
    imageUrl:
      "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=720&q=65",
    imageAlt:
      "Restored architectural interior with timber beams and natural light — sample imagery",
    typicalScope: [
      "Structural condition surveys and load-bearing retrofits",
      "Heritage facade conservation and timber roof restoration",
      "Full interior strip-outs, MEP modernization, and acoustic upgrades",
      "Damp-proofing, waterproofing, and thermal envelope improvements",
    ],
    keyDeliverables: [
      "Pre-work structural dilapidation and condition report",
      "Phased demolition and shoring method statements",
      "Material matching samples for heritage finishes",
      "Updated as-built structural and services documentation",
    ],
    featuredOnHome: true,
  },
  {
    id: "srv-architecture",
    slug: "architecture-and-planning",
    code: "05",
    title: "Architecture & Planning",
    shortTitle: "Architecture & Planning",
    shortDescription:
      "Concept masterplanning, design coordination, statutory approvals, and buildability reviews.",
    fullDescription:
      "Bridging design intent and field execution, our planning studio coordinates architectural concepts, 3D spatial studies, structural efficiency reviews, and local authority documentation so projects transition smoothly from drawing board to site.",
    imageUrl:
      "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=720&q=65",
    imageAlt:
      "Architects and engineers reviewing site plans — sample imagery",
    typicalScope: [
      "Site masterplanning, massing studies, and orientation analysis",
      "Design-build coordination between architects and structural engineers",
      "Value engineering and constructability reviews",
      "Preparation of drawings for municipal and UDA-style submissions",
    ],
    keyDeliverables: [
      "Concept design package and spatial layouts",
      "Coordinated architectural, structural, and MEP drawing sets",
      "Preliminary cost plan and phasing strategy",
      "Technical specification schedule for tender or construction",
    ],
    featuredOnHome: false,
  },
];

export function getServiceBySlug(slug: string): ServiceItem | undefined {
  return servicesData.find((service) => service.slug === slug);
}

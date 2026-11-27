export interface JobOpening {
  id: string;
  code: string;
  title: string;
  department: string;
  location: string;
  type: string;
  experience: string;
  summary: string;
  responsibilities: string[];
  requirements: string[];
}

export const careerBenefits = [
  {
    title: "Structured Site Mentorship",
    description:
      "Direct field exposure alongside senior civil engineers, architects, and quantity surveyors.",
  },
  {
    title: "Safety-First Operations",
    description:
      "Strict adherence to site PPE standards, scaffolding audits, and safe working protocols.",
  },
  {
    title: "Multidisciplinary Projects",
    description:
      "Opportunity to work across custom residences, multi-storey commercial towers, and civil packages.",
  },
  {
    title: "Transparent Career Progression",
    description:
      "Annual technical reviews supporting professional chartership and leadership growth.",
  },
];

export const jobOpenings: JobOpening[] = [
  {
    id: "job-civil-engineer",
    code: "SB-HR-01 (SAMPLE)",
    title: "Civil Engineer",
    department: "Structural & Civil Engineering",
    location: "Colombo & Western Province",
    type: "Full-Time (Sample Opening)",
    experience: "3–5 Years",
    summary:
      "Sample demonstration listing: Supervise structural concrete works, reinforcement inspections, and daily engineering quality assurance on commercial and residential sites.",
    responsibilities: [
      "Verify reinforcement bar bending schedules prior to concrete pours",
      "Coordinate concrete cube sampling and slump testing",
      "Prepare daily site engineering logs and RFI submissions",
      "Liaise with structural consultants on site-specific clarifications",
    ],
    requirements: [
      "BSc in Civil Engineering or equivalent academic qualification",
      "Experience in multi-storey reinforced concrete construction",
      "Proficiency in reading structural and MEP coordination drawings",
    ],
  },
  {
    id: "job-site-supervisor",
    code: "SB-HR-02 (SAMPLE)",
    title: "Site Supervisor",
    department: "Field Operations",
    location: "Colombo / Kandy",
    type: "Full-Time (Sample Opening)",
    experience: "4+ Years",
    summary:
      "Sample demonstration listing: Direct daily trades, monitor material deliveries, enforce site safety checklists, and keep weekly build targets on schedule.",
    responsibilities: [
      "Coordinate masonry, formwork, steel-fixing, and finishing teams",
      "Conduct morning safety briefings and housekeeping inspections",
      "Track daily material consumption and site inventory",
      "Report progress milestones to the Project Manager",
    ],
    requirements: [
      "NCT / HNDE in Civil Engineering or proven site supervision track record",
      "Strong command of finishing tolerances and waterproofing sequences",
      "Clear communication skills across multilingual site teams",
    ],
  },
  {
    id: "job-quantity-surveyor",
    code: "SB-HR-03 (SAMPLE)",
    title: "Quantity Surveyor",
    department: "Commercial & Cost Control",
    location: "Colombo Head Office",
    type: "Full-Time (Sample Opening)",
    experience: "2–4 Years",
    summary:
      "Sample demonstration listing: Prepare accurate bills of quantities, evaluate subcontractor valuations, and maintain cost-to-complete forecasts.",
    responsibilities: [
      "Take off quantities from architectural and structural drawings",
      "Prepare interim payment certificates and variation assessments",
      "Evaluate supplier quotations and material rate comparisons",
      "Assist in tender documentation and contract administration",
    ],
    requirements: [
      "BSc in Quantity Surveying or equivalent qualification",
      "Strong spreadsheet modelling and measurement precision",
      "Familiarity with Sri Lankan standard methods of measurement",
    ],
  },
  {
    id: "job-architectural-designer",
    code: "SB-HR-04 (SAMPLE)",
    title: "Architectural Designer",
    department: "Architecture & Planning",
    location: "Colombo Head Office",
    type: "Full-Time (Sample Opening)",
    experience: "2–5 Years",
    summary:
      "Sample demonstration listing: Develop working drawings, joinery details, and 3D spatial coordination models for residential and commercial projects.",
    responsibilities: [
      "Produce detailed architectural construction and joinery drawings",
      "Coordinate ceiling, lighting, and wet-area layouts with MEP engineers",
      "Prepare material mood boards and sample schedules for clients",
      "Support site architects with detail clarifications during construction",
    ],
    requirements: [
      "B.Arch or Part I/II architectural qualification",
      "Fluency in CAD/BIM drafting workflows",
      "Keen eye for proportion, tropical detailing, and material junctions",
    ],
  },
];

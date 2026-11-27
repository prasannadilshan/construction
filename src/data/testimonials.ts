export interface TestimonialItem {
  id: string;
  quote: string;
  author: string;
  role: string;
  projectReference: string;
}

export const testimonialsData: TestimonialItem[] = [
  {
    id: "tst-01",
    quote:
      "Sample client feedback: Their weekly site reporting and transparent bill of quantities gave our family complete confidence throughout the 14-month build in Colombo.",
    author: "A. Wickramasuriya (Sample)",
    role: "Private Homeowner — Colombo 07",
    projectReference: "The Ridge Residence (Sample)",
  },
  {
    id: "tst-02",
    quote:
      "Sample client feedback: Structural discipline and schedule predictability set STRATUM apart. Every MEP milestone was documented and commissioned without last-minute surprises.",
    author: "M. De Silva (Sample)",
    role: "Operations Director — Commercial Sector",
    projectReference: "Marina Corporate Tower (Sample)",
  },
];

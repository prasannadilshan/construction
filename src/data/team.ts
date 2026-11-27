export interface TeamMember {
  id: string;
  name: string;
  designation: string;
  department: string;
  bio: string;
  imageUrl: string;
  imageAlt: string;
  experience: string;
}

export const teamData: TeamMember[] = [
  {
    id: "tm-01",
    name: "Rohan Jayawardena",
    designation: "Managing Director",
    department: "Executive Leadership",
    bio: "Fictional sample profile: Oversees corporate strategy, capital project governance, and long-term client partnerships across residential and commercial developments in Sri Lanka.",
    imageUrl:
      "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=400&q=65",
    imageAlt: "Portrait of Rohan Jayawardena — fictional team profile",
    experience: "18 Years Experience (Sample)",
  },
  {
    id: "tm-02",
    name: "Dilani Perera",
    designation: "Lead Civil Engineer",
    department: "Structural & Civil Engineering",
    bio: "Fictional sample profile: Directs structural design coordination, geotechnical foundation reviews, concrete quality testing, and civil infrastructure delivery.",
    imageUrl:
      "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&q=65",
    imageAlt: "Portrait of Dilani Perera — fictional team profile",
    experience: "14 Years Experience (Sample)",
  },
  {
    id: "tm-03",
    name: "Kasun Wickramasinghe",
    designation: "Senior Architect",
    department: "Architecture & Planning",
    bio: "Fictional sample profile: Leads tropical architectural detailing, passive climate orientation, spatial planning, and design-build documentation.",
    imageUrl:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=65",
    imageAlt: "Portrait of Kasun Wickramasinghe — fictional team profile",
    experience: "12 Years Experience (Sample)",
  },
  {
    id: "tm-04",
    name: "Nadeesha Fernando",
    designation: "Project Manager",
    department: "Project Delivery",
    bio: "Fictional sample profile: Coordinates multi-disciplinary site schedules, subcontractor packages, procurement milestones, and client progress reporting.",
    imageUrl:
      "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=400&q=65",
    imageAlt: "Portrait of Nadeesha Fernando — fictional team profile",
    experience: "11 Years Experience (Sample)",
  },
  {
    id: "tm-05",
    name: "Tharindu Senanayake",
    designation: "Site Operations Manager",
    department: "Field Operations & Safety",
    bio: "Fictional sample profile: Manages daily site logistics, workforce allocation, occupational health and safety briefings, and equipment readiness across active sites.",
    imageUrl:
      "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=400&q=65",
    imageAlt: "Portrait of Tharindu Senanayake — fictional team profile",
    experience: "15 Years Experience (Sample)",
  },
  {
    id: "tm-06",
    name: "Amaya Ratnayake",
    designation: "Quantity Surveyor",
    department: "Commercial & Cost Control",
    bio: "Fictional sample profile: Prepares detailed bills of quantities, tender evaluations, interim payment valuations, and transparent variation audits.",
    imageUrl:
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=65",
    imageAlt: "Portrait of Amaya Ratnayake — fictional team profile",
    experience: "9 Years Experience (Sample)",
  },
];

export type ProjectCategory =
  | "Residential"
  | "Commercial"
  | "Industrial"
  | "Renovation";

export interface ProjectItem {
  id: string;
  slug: string;
  title: string;
  category: ProjectCategory;
  location: string;
  year: string;
  status: "Completed" | "In Progress";
  projectSize: string;
  shortDescription: string;
  fullDescription: string;
  mainImage: string;
  mainImageAlt: string;
  galleryImages: { url: string; alt: string; caption: string }[];
  servicesProvided: string[];
  highlights: string[];
  featured: boolean;
}

export const projectsData: ProjectItem[] = [
  {
    id: "prj-01",
    slug: "the-ridge-residence-colombo",
    title: "The Ridge Residence",
    category: "Residential",
    location: "Colombo 07, Sri Lanka",
    year: "2024",
    status: "Completed",
    projectSize: "6,400 sq. ft.",
    shortDescription:
      "A three-level tropical modernist home defined by board-formed concrete planes, deep overhangs, and cross-ventilated courtyards.",
    fullDescription:
      "Sample Portfolio Case Study: Conceived for a narrow urban plot in Colombo 07, The Ridge Residence organizes living spaces around a central planted lightwell. Cantilevered concrete slabs shade the western facade from afternoon heat while slatted teak screens maintain privacy without obstructing monsoon breezes.",
    mainImage:
      "https://images.unsplash.com/photo-1479839672679-a46483c0e7c8?auto=format&fit=crop&w=720&q=65",
    mainImageAlt:
      "The Ridge Residence sample architectural exterior — representative photography",
    galleryImages: [
      {
        url: "https://images.unsplash.com/photo-1479839672679-a46483c0e7c8?auto=format&fit=crop&w=640&q=65",
        alt: "South-facing concrete architectural facade",
        caption: "Primary elevation with cantilevered sun-shading slabs",
      },
      {
        url: "https://images.unsplash.com/photo-1486325212027-8081e485255e?auto=format&fit=crop&w=640&q=65",
        alt: "Modern concrete and glass living volume",
        caption: "Double-height living volume opening onto the courtyard",
      },
    ],
    servicesProvided: [
      "Residential Construction",
      "Structural Concrete Works",
      "Custom Timber Joinery",
      "MEP & Solar Integration",
    ],
    highlights: [
      "Board-formed architectural concrete finished without external plaster",
      "Rainwater harvesting cistern integrated beneath the driveway",
      "Double-glazed low-E openings reducing solar heat gain",
      "Sample demonstration project — photography is representative",
    ],
    featured: true,
  },
  {
    id: "prj-02",
    slug: "marina-corporate-tower-colombo",
    title: "Marina Corporate Tower",
    category: "Commercial",
    location: "Colombo 03, Sri Lanka",
    year: "2024",
    status: "Completed",
    projectSize: "48,000 sq. ft.",
    shortDescription:
      "An eight-storey commercial office building featuring post-tensioned floor plates, unitized glazing, and an energy-efficient core.",
    fullDescription:
      "Sample Portfolio Case Study: Positioned along a busy commercial corridor in Colombo 03, Marina Corporate Tower provides column-free office floor plates suited to financial and technology tenants. A recessed service core minimizes western solar exposure while maximizing usable net-to-gross floor efficiency.",
    mainImage:
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=720&q=65",
    mainImageAlt:
      "Marina Corporate Tower sample commercial facade — representative photography",
    galleryImages: [
      {
        url: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=640&q=65",
        alt: "Commercial tower curtain wall facade",
        caption: "Unitized glass and aluminum fin facade",
      },
      {
        url: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=640&q=65",
        alt: "Open-plan corporate office floor",
        caption: "Column-free office floor plate prior to tenant fit-out",
      },
    ],
    servicesProvided: [
      "Commercial Construction",
      "Post-Tensioned Structural Frame",
      "Curtain Wall & Facade Coordination",
      "Central HVAC & Fire Protection",
    ],
    highlights: [
      "Deep bored pile foundation engineered for coastal soil conditions",
      "Two-level basement parking with automated ventilation",
      "Dedicated building management system for lighting and chillers",
      "Sample demonstration project — photography is representative",
    ],
    featured: true,
  },
  {
    id: "prj-03",
    slug: "evergreen-private-villa-kandy",
    title: "Evergreen Private Villa",
    category: "Residential",
    location: "Kandy, Sri Lanka",
    year: "2023",
    status: "Completed",
    projectSize: "5,100 sq. ft.",
    shortDescription:
      "A hillside residence anchored into terraced rubble-stone retaining walls overlooking the central highlands.",
    fullDescription:
      "Sample Portfolio Case Study: Designed to follow the natural contours of a sloping Kandy site, Evergreen Private Villa steps down three split levels to preserve mature trees. Local quarry stone retaining walls ground the upper timber-and-steel pavilion.",
    mainImage:
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=720&q=65",
    mainImageAlt:
      "Evergreen Private Villa hillside architecture — representative photography",
    galleryImages: [
      {
        url: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=640&q=65",
        alt: "Terraced villa exterior",
        caption: "Stepped hillside massing and landscaped terrace",
      },
      {
        url: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=640&q=65",
        alt: "Evening courtyard view",
        caption: "Poolside pavilion and cantilevered roof deck",
      },
    ],
    servicesProvided: [
      "Residential Construction",
      "Hillside Slope Stabilization",
      "Rubble Masonry & Structural Steel",
      "Landscape Civil Works",
    ],
    highlights: [
      "Engineered gabion and stone retaining walls for monsoon drainage",
      "Minimal site disturbance preserving existing hillside canopy",
      "Cross-laminated timber ceiling soffits with concealed services",
      "Sample demonstration project — photography is representative",
    ],
    featured: true,
  },
  {
    id: "prj-04",
    slug: "horizon-business-complex-negombo",
    title: "Horizon Business Complex",
    category: "Commercial",
    location: "Negombo, Sri Lanka",
    year: "2023",
    status: "Completed",
    projectSize: "26,500 sq. ft.",
    shortDescription:
      "A four-storey retail and professional services hub featuring shaded colonnades and modular office suites.",
    fullDescription:
      "Sample Portfolio Case Study: Serving Negombo's growing commercial corridor near the airport highway, Horizon Business Complex combines ground-level retail showrooms with three upper floors of flexible corporate suites.",
    mainImage:
      "https://images.unsplash.com/photo-1577495508048-b635879837f1?auto=format&fit=crop&w=720&q=65",
    mainImageAlt:
      "Horizon Business Complex commercial building — representative photography",
    galleryImages: [
      {
        url: "https://images.unsplash.com/photo-1577495508048-b635879837f1?auto=format&fit=crop&w=640&q=65",
        alt: "Commercial building facade",
        caption: "Street-facing retail and office elevation",
      },
      {
        url: "https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=640&q=65",
        alt: "Interior executive suite",
        caption: "Modular office interior with acoustic glazing",
      },
    ],
    servicesProvided: [
      "Commercial Construction",
      "Architecture & Planning",
      "MEP Coordination",
      "External Paving & Parking",
    ],
    highlights: [
      "Marine-grade exterior coatings specified for coastal humidity",
      "Dedicated service elevator and accessible ramp circulation",
      "Delivered within a 16-month sample construction programme",
      "Sample demonstration project — photography is representative",
    ],
    featured: false,
  },
  {
    id: "prj-05",
    slug: "industrial-logistics-facility-gampaha",
    title: "Industrial Logistics Facility",
    category: "Industrial",
    location: "Gampaha, Sri Lanka",
    year: "2024",
    status: "Completed",
    projectSize: "62,000 sq. ft.",
    shortDescription:
      "High-bay structural steel warehouse with laser-screeded super-flat flooring and covered loading docks.",
    fullDescription:
      "Sample Portfolio Case Study: Constructed on a 4-acre industrial parcel in Gampaha, this distribution facility features a 12-metre clear-span steel portal frame, fibre-reinforced concrete floor slabs, and eight hydraulic dock levellers.",
    mainImage:
      "https://images.unsplash.com/photo-1565008447742-97f6f38c985c?auto=format&fit=crop&w=720&q=65",
    mainImageAlt:
      "Industrial Logistics Facility structural steel frame — representative photography",
    galleryImages: [
      {
        url: "https://images.unsplash.com/photo-1565008447742-97f6f38c985c?auto=format&fit=crop&w=640&q=65",
        alt: "Industrial steel structure",
        caption: "Clear-span structural steel portal frame",
      },
      {
        url: "https://images.unsplash.com/photo-1581094794329-c8112a89af12?auto=format&fit=crop&w=640&q=65",
        alt: "Industrial engineering inspection",
        caption: "Structural and MEP systems commissioning",
      },
    ],
    servicesProvided: [
      "Civil Engineering",
      "Structural Steel Erection",
      "Heavy-Duty Industrial Flooring",
      "Stormwater & Yard Infrastructure",
    ],
    highlights: [
      "Super-flat warehouse slab rated for high-reach racking",
      "Insulated roof cladding with translucent ridge daylighting",
      "Heavy-vehicle concrete apron and perimeter security fencing",
      "Sample demonstration project — photography is representative",
    ],
    featured: true,
  },
  {
    id: "prj-06",
    slug: "coastal-retreat-residence-galle",
    title: "Coastal Retreat Residence",
    category: "Residential",
    location: "Galle, Sri Lanka",
    year: "2022",
    status: "Completed",
    projectSize: "4,800 sq. ft.",
    shortDescription:
      "A salt-resistant coastal home utilizing lime-washed masonry, terracotta roof tiles, and stainless structural hardware.",
    fullDescription:
      "Sample Portfolio Case Study: Situated near the southern coastline in Galle, this residence is engineered to withstand salt-laden winds. Marine-grade 316 stainless steel fasteners, breathable mineral renders, and shaded verandahs create a low-maintenance coastal sanctuary.",
    mainImage:
      "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=720&q=65",
    mainImageAlt:
      "Coastal Retreat Residence in Galle — representative photography",
    galleryImages: [
      {
        url: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=640&q=65",
        alt: "Coastal residence courtyard",
        caption: "Sheltered internal courtyard and lap pool",
      },
      {
        url: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=640&q=65",
        alt: "Verandah living space",
        caption: "Shaded living terrace overlooking the garden",
      },
    ],
    servicesProvided: [
      "Residential Construction",
      "Coastal Waterproofing",
      "Custom Masonry & Lime Plaster",
      "Pool & External Works",
    ],
    highlights: [
      "Epoxy-coated reinforcement steel for enhanced coastal durability",
      "316 stainless steel hardware throughout exterior joinery",
      "Passive stack ventilation eliminating daytime cooling demand",
      "Sample demonstration project — photography is representative",
    ],
    featured: false,
  },
  {
    id: "prj-07",
    slug: "heritage-residence-renovation-kandy",
    title: "Heritage Residence Renovation",
    category: "Renovation",
    location: "Kandy, Sri Lanka",
    year: "2023",
    status: "Completed",
    projectSize: "3,900 sq. ft.",
    shortDescription:
      "Sensitive structural restoration and contemporary services upgrade of a 1950s highland bungalow.",
    fullDescription:
      "Sample Portfolio Case Study: This restoration project preserved the original jak-wood roof trusses and verandah colonnades of a mid-century Kandy residence while introducing concealed modern plumbing, rewiring, damp-proofing, and a contemporary kitchen extension.",
    mainImage:
      "https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=720&q=65",
    mainImageAlt:
      "Heritage Residence Renovation interior — representative photography",
    galleryImages: [
      {
        url: "https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=640&q=65",
        alt: "Restored architectural interior",
        caption: "Refurbished structural ceiling and bright interior finish",
      },
      {
        url: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=640&q=65",
        alt: "Modernized glazed living extension",
        caption: "New glazed garden wing linked to original structure",
      },
    ],
    servicesProvided: [
      "Renovation & Restoration",
      "Structural Underpinning",
      "Timber Truss Conservation",
      "Complete MEP Modernization",
    ],
    highlights: [
      "Chemical damp-proof course injected across historic brick walls",
      "Original timber trusses catalogued, treated, and reinstated",
      "Seamless steel-and-glass garden pavilion addition",
      "Sample demonstration project — photography is representative",
    ],
    featured: false,
  },
  {
    id: "prj-08",
    slug: "urban-commercial-centre-kurunegala",
    title: "Urban Commercial Centre",
    category: "Commercial",
    location: "Kurunegala, Sri Lanka",
    year: "2025",
    status: "In Progress",
    projectSize: "34,000 sq. ft.",
    shortDescription:
      "A five-level regional banking and commercial hub engineered with precast facade panels and solar roofing.",
    fullDescription:
      "Sample Portfolio Case Study: Currently under construction in Kurunegala's central business district, Urban Commercial Centre brings together banking halls, medical suites, and corporate offices around a shaded central atrium.",
    mainImage:
      "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=720&q=65",
    mainImageAlt:
      "Urban Commercial Centre contemporary facade — representative photography",
    galleryImages: [
      {
        url: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=640&q=65",
        alt: "Commercial facade geometry",
        caption: "Precast concrete sunbreakers and recessed glazing",
      },
      {
        url: "https://images.unsplash.com/photo-1590496793929-36417d3117de?auto=format&fit=crop&w=640&q=65",
        alt: "Structural site works",
        caption: "Reinforced concrete superstructure under construction",
      },
    ],
    servicesProvided: [
      "Commercial Construction",
      "Reinforced Concrete Frame",
      "Precast Facade Elements",
      "Rooftop Solar Preparation",
    ],
    highlights: [
      "Precast concrete fins reducing western solar load by 35%",
      "Accessible vertical circulation with dual passenger lifts",
      "Structured rainwater detention tank for urban storm surge",
      "Sample demonstration project — photography is representative",
    ],
    featured: false,
  },
];

export function getProjectBySlug(slug: string): ProjectItem | undefined {
  return projectsData.find((project) => project.slug === slug);
}

export function getRelatedProjects(
  currentSlug: string,
  category: ProjectCategory,
  limit = 3
): ProjectItem[] {
  const sameCategory = projectsData.filter(
    (p) => p.slug !== currentSlug && p.category === category
  );
  const others = projectsData.filter(
    (p) => p.slug !== currentSlug && p.category !== category
  );
  return [...sameCategory, ...others].slice(0, limit);
}

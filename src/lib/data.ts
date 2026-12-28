export interface ServiceCategory {
  id: string;
  number: string;
  slug: string;
  title: string;
  shortTitle: string;
  shortDescription: string;
  overview: string;
  image: string;
  imageAlt: string;
  items: string[];
  idealFor: string[];
  highlights: {
    title: string;
    description: string;
  }[];
  metaTitle: string;
  metaDescription: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category:
    | "Waterproofing"
    | "Construction"
    | "Renovation"
    | "Marble & Flooring"
    | "Plumbing"
    | "Structural Repairs"
    | "Fabrication";
  image: string;
  alt: string;
  caption: string;
  isSample: true;
}

export const SITE_CONFIG = {
  name: "BV Construction",
  tagline: "Building Trust. Creating Excellence.",
  positioning: "Complete Construction & Property Solutions",
  city: "Pune, Maharashtra, India",
  // Contact details
  phoneDisplay: "+91 84828 51959",
  phoneHref: "tel:+918482851959",
  whatsappNumber: "918482851959",
  whatsappPrefill:
    "Hello BV Construction, I would like to enquire about a construction or property solution in Pune.",
  email: "info@bvconstruction.example",
  address: "[Office Address Placeholder], Pune, Maharashtra, India",
  hours: "Monday – Saturday: 9:00 AM – 6:30 PM (Placeholder)",
  mapEmbedUrl:
    "https://www.openstreetmap.org/export/embed.html?bbox=73.75%2C18.45%2C73.95%2C18.60&layer=mapnik&marker=18.5204%2C73.8567",
  googleMapsUrl: "https://www.google.com/maps/search/?api=1&query=Pune,+Maharashtra,+India",
};

export const OWNER_PROFILE = {
  name: "Rohit Choori",
  initials: "RC",
  role: "Owner & Manager",
  photo: "/images/Rohit.jpeg",
  summary:
    "Overseeing client consultation, site coordination, and quality execution across construction, waterproofing, renovation, and property solutions in Pune.",
};

export function getWhatsAppUrl(customMessage?: string) {
  const msg = encodeURIComponent(customMessage || SITE_CONFIG.whatsappPrefill);
  return `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${msg}`;
}

export const SERVICES: ServiceCategory[] = [
  {
    id: "waterproofing",
    number: "01",
    slug: "waterproofing-leakage-solutions",
    title: "Waterproofing & Leakage Solutions",
    shortTitle: "Waterproofing & Leakage",
    shortDescription:
      "Targeted waterproofing treatments and seepage repairs to protect terraces, roofs, bathrooms, walls, and water tanks against moisture damage.",
    overview:
      "Water seepage and dampness gradually weaken plaster, paint, and concrete elements. BV Construction delivers systematic waterproofing and leakage repair solutions tailored to residential, commercial, and housing society properties across Pune—addressing the root source of ingress rather than masking surface symptoms.",
    image: "/images/service-waterproofing.jpg",
    imageAlt:
      "Construction specialist applying protective waterproofing coating on a building terrace rooftop",
    items: [
      "Terrace Waterproofing",
      "Roof Waterproofing",
      "Bathroom Waterproofing",
      "Balcony Waterproofing",
      "External Wall Waterproofing",
      "Water Tank Waterproofing",
      "Dampness Treatment",
      "Crack Filling & Leakage Repair",
      "Injection Grouting",
    ],
    idealFor: [
      "Residential homes & bungalows",
      "Cooperative housing societies",
      "Commercial buildings & terraces",
      "Overhead and underground water tanks",
    ],
    highlights: [
      {
        title: "Source Identification",
        description:
          "Site inspection helps trace moisture paths, hollow plaster, joints, and active seepage zones before treatment begins.",
      },
      {
        title: "Surface Preparation",
        description:
          "Thorough cleaning, crack opening, and substrate preparation help waterproofing layers bond effectively to the concrete.",
      },
      {
        title: "Application Discipline",
        description:
          "Multi-step coating, sealing, or grouting carried out methodically for wet areas, roofs, balconies, and external elevations.",
      },
    ],
    metaTitle: "Waterproofing & Leakage Solutions in Pune | BV Construction",
    metaDescription:
      "Terrace, roof, bathroom, balcony, external wall, and water tank waterproofing, dampness treatment, crack filling, and injection grouting in Pune.",
  },
  {
    id: "basement-waterproofing",
    number: "02",
    slug: "basement-waterproofing",
    title: "Basement Waterproofing",
    shortTitle: "Basement Waterproofing",
    shortDescription:
      "Comprehensive underground seepage control, foundation protection, retaining wall waterproofing, and drainage solutions for below-grade spaces.",
    overview:
      "Below-grade spaces face constant hydrostatic pressure and soil moisture. Our basement waterproofing services are planned to help protect structural walls, floor slabs, lift pits, and retaining structures against water penetration, damp odor, and concrete deterioration.",
    image: "/images/service-basement.jpg",
    imageAlt:
      "Concrete structural foundation and basement construction preparation on site",
    items: [
      "Basement Wall Waterproofing",
      "Basement Floor Waterproofing",
      "Foundation Waterproofing",
      "Underground Water Seepage Treatment",
      "Retaining Wall Waterproofing",
      "Basement Leakage Repair",
      "Basement Drainage Solutions",
    ],
    idealFor: [
      "Apartment & commercial basements",
      "Underground parking levels",
      "Industrial retaining structures",
      "New building foundations",
    ],
    highlights: [
      {
        title: "Pressure-Aware Approach",
        description:
          "Assessments consider groundwater seepage points, wall-to-floor junctions, and retaining wall behavior.",
      },
      {
        title: "Junction & Joint Care",
        description:
          "Particular focus on covings, cold joints, and utility pipe penetrations where underground leaks commonly originate.",
      },
      {
        title: "Drainage Coordination",
        description:
          "Combining barrier treatments with practical drainage routing helps reduce water build-up around below-grade slabs.",
      },
    ],
    metaTitle: "Basement & Foundation Waterproofing in Pune | BV Construction",
    metaDescription:
      "Basement wall, floor, foundation, and retaining wall waterproofing, underground seepage treatment, leakage repair, and drainage solutions in Pune.",
  },
  {
    id: "marble-granite-flooring",
    number: "03",
    slug: "marble-granite-flooring",
    title: "Marble, Granite & Flooring",
    shortTitle: "Marble & Flooring",
    shortDescription:
      "Precision installation, polishing, restoration, and cladding for marble, granite, natural stone, tiles, and staircases.",
    overview:
      "Flooring and natural stone define the character and longevity of an interior. BV Construction undertakes careful surface leveling, stone laying, joint finishing, diamond polishing, and restoration work for homes, commercial lobbies, staircases, and feature walls.",
    image: "/images/service-marble.jpg",
    imageAlt:
      "Modern interior with polished natural marble flooring and clean architectural finishes",
    items: [
      "Marble Flooring Installation",
      "Granite Flooring",
      "Marble Polishing",
      "Marble Restoration",
      "Marble Wall Cladding",
      "Natural Stone Installation",
      "Tile Installation",
      "Staircase Marble Work",
    ],
    idealFor: [
      "Apartments, villas & bungalows",
      "Corporate lobbies & offices",
      "Showrooms & retail spaces",
      "Staircase & exterior stone upgrades",
    ],
    highlights: [
      {
        title: "Precision Alignment",
        description:
          "Careful layout planning, level checking, and clean joint spacing help natural stone surfaces sit flat and visually cohesive.",
      },
      {
        title: "Restoration & Gloss",
        description:
          "Polishing and restoration processes revive dull, scratched, or stained marble surfaces without unnecessary replacement.",
      },
      {
        title: "Clean Detailing",
        description:
          "Dedicated attention to skirting, staircase nosings, thresholds, and wall cladding edges for a refined finish.",
      },
    ],
    metaTitle: "Marble, Granite & Flooring Services in Pune | BV Construction",
    metaDescription:
      "Marble flooring installation, granite flooring, polishing, restoration, wall cladding, natural stone, tile installation, and staircase marble work in Pune.",
  },
  {
    id: "plumbing-sanitary",
    number: "04",
    slug: "plumbing-sanitary-services",
    title: "Plumbing & Sanitary Services",
    shortTitle: "Plumbing & Sanitary",
    shortDescription:
      "Dependable residential and commercial plumbing, pipeline installation, drainage systems, leakage detection, and sanitary fittings.",
    overview:
      "Well-executed plumbing keeps buildings dry, hygienic, and trouble-free. From new pipeline layouts and drainage lines to bathroom upgrades, pipe replacements, concealed leak detection, and sanitaryware fitting, we execute plumbing work with neat routing and practical maintainability.",
    image: "/images/service-plumbing.jpg",
    imageAlt:
      "Plumber carefully installing steel and water pipeline fittings indoors",
    items: [
      "Residential Plumbing",
      "Commercial Plumbing",
      "Bathroom Plumbing",
      "Kitchen Plumbing",
      "Pipeline Installation",
      "Pipe Replacement & Repair",
      "Drainage Systems",
      "Leakage Detection",
      "Sanitary Fittings Installation",
    ],
    idealFor: [
      "New construction projects",
      "Bathroom & kitchen renovations",
      "Housing society maintenance",
      "Offices & commercial properties",
    ],
    highlights: [
      {
        title: "Clean Pipe Routing",
        description:
          "Organized supply and waste line layouts simplify maintenance and minimize future wall or slab disruption.",
      },
      {
        title: "Leak Prevention Focus",
        description:
          "Careful jointing, alignment, and checks before tiling or concealing help avoid dampness inside walls and sunken slabs.",
      },
      {
        title: "Accurate Fixture Mounting",
        description:
          "Level installation of taps, mixers, basins, closets, and sanitary accessories tailored to bathroom and kitchen layouts.",
      },
    ],
    metaTitle: "Plumbing & Sanitary Services in Pune | BV Construction",
    metaDescription:
      "Residential and commercial plumbing, bathroom and kitchen lines, pipeline installation, pipe repair, drainage systems, leakage detection, and sanitary fittings.",
  },
  {
    id: "residential-commercial-construction",
    number: "05",
    slug: "residential-commercial-construction",
    title: "Residential & Commercial Construction",
    shortTitle: "Construction Works",
    shortDescription:
      "End-to-end civil construction including houses, villas, commercial buildings, RCC frameworks, foundations, brickwork, and plastering.",
    overview:
      "BV Construction executes residential and commercial civil construction projects with clear scope planning, structured supervision, and disciplined workmanship. From foundation excavation and RCC framing to masonry, plastering, and full civil contracting, every phase is coordinated for dependable delivery.",
    image: "/images/service-construction.jpg",
    imageAlt:
      "Multi-story building under construction featuring RCC structure and scaffolding",
    items: [
      "Residential Building Construction",
      "Commercial Building Construction",
      "New House Construction",
      "Villa & Bungalow Construction",
      "RCC Work",
      "Foundation Work",
      "Brickwork & Plastering",
      "Civil Contracting",
    ],
    idealFor: [
      "Independent house & villa owners",
      "Builders & developers",
      "Commercial property owners",
      "Industrial & institutional clients",
    ],
    highlights: [
      {
        title: "Structured Stage Execution",
        description:
          "Clear sequencing across earthwork, foundation, RCC framing, brickwork, plastering, and finishing stages.",
      },
      {
        title: "Drawing Alignment",
        description:
          "On-site coordination aligned with architectural and structural drawings provided for the project.",
      },
      {
        title: "Transparent Coordination",
        description:
          "Regular site updates and clearly defined project scopes keep owners, architects, and stakeholders aligned.",
      },
    ],
    metaTitle: "Residential & Commercial Construction in Pune | BV Construction",
    metaDescription:
      "Residential and commercial building construction, houses, villas, bungalows, RCC work, foundation work, brickwork, plastering, and civil contracting in Pune.",
  },
  {
    id: "home-property-renovation",
    number: "06",
    slug: "home-property-renovation",
    title: "Home & Property Renovation",
    shortTitle: "Home Renovation",
    shortDescription:
      "Thoughtful renovation and upgrading solutions for homes, apartments, bathrooms, kitchens, offices, and complete buildings.",
    overview:
      "Whether modernizing an apartment, reconfiguring an office interior, upgrading a bathroom or kitchen, or revitalizing an entire building, BV Construction manages civil, plumbing, flooring, repair, and finishing works together under one coordinated roof.",
    image: "/images/service-renovation.jpg",
    imageAlt:
      "Modern renovated kitchen with granite countertop opening into a contemporary living space",
    items: [
      "Complete Home Renovation",
      "Bathroom Renovation",
      "Kitchen Renovation",
      "Office Renovation",
      "Apartment Renovation",
      "Building Renovation",
      "Structural Repairs",
      "Property Maintenance",
    ],
    idealFor: [
      "Apartment & bungalow owners",
      "Office & workspace operators",
      "Older residential buildings",
      "Property investors & societies",
    ],
    highlights: [
      {
        title: "Coordinated Multi-Trade Work",
        description:
          "Integrating demolition, masonry, waterproofing, plumbing, flooring, and painting reduces handoff friction.",
      },
      {
        title: "Functional Upgrades",
        description:
          "Practical improvements designed to enhance day-to-day usability, aesthetics, and long-term property upkeep.",
      },
      {
        title: "Respectful Site Conduct",
        description:
          "Careful planning around existing structures, neighbors, and occupied premises during renovation activity.",
      },
    ],
    metaTitle: "Home & Property Renovation in Pune | BV Construction",
    metaDescription:
      "Complete home, apartment, bathroom, kitchen, office, and building renovation, structural repairs, and property maintenance services in Pune.",
  },
  {
    id: "painting-finishing",
    number: "07",
    slug: "painting-finishing-works",
    title: "Painting & Finishing Works",
    shortTitle: "Painting & Finishing",
    shortDescription:
      "Smooth interior and exterior painting, wall putty, decorative textures, waterproof coatings, and protective surface finishes.",
    overview:
      "A durable paint finish depends on meticulous surface preparation. We carry out wall putty leveling, sanding, priming, interior and exterior emulsions, decorative textures, waterproof exterior coatings, and protective applications designed for neat appearance and resilience.",
    image: "/images/service-painting.jpg",
    imageAlt:
      "Painter applying smooth coating to an interior wall using a roller",
    items: [
      "Interior Painting",
      "Exterior Painting",
      "Texture Painting",
      "Wall Putty & Finishing",
      "Decorative Wall Finishes",
      "Waterproof Paint Coating",
      "Protective Coatings",
    ],
    idealFor: [
      "Residential interiors & facades",
      "Housing society exterior repainting",
      "Offices, showrooms & retail interiors",
      "Newly plastered or renovated spaces",
    ],
    highlights: [
      {
        title: "Smooth Surface Prep",
        description:
          "Crack patching, scraping, wall putty, and priming establish an even base before finish coats are applied.",
      },
      {
        title: "Weather-Ready Exteriors",
        description:
          "Exterior and waterproof coating applications planned to help protect facades against seasonal rain and sun exposure.",
      },
      {
        title: "Clean Edges & Finish",
        description:
          "Consistent coverage, masked fixtures, and careful post-work cleanup keep spaces ready for immediate use.",
      },
    ],
    metaTitle: "Interior & Exterior Painting Services in Pune | BV Construction",
    metaDescription:
      "Interior painting, exterior painting, texture finishes, wall putty, decorative wall finishes, waterproof paint coatings, and protective coatings in Pune.",
  },
  {
    id: "structural-repair-maintenance",
    number: "08",
    slug: "structural-repair-maintenance",
    title: "Structural Repair & Maintenance",
    shortTitle: "Structural Repairs",
    shortDescription:
      "Targeted concrete, RCC column, beam, and slab repairs, crack restoration, rebar corrosion treatment, and annual building maintenance.",
    overview:
      "Cracking, spalling plaster, exposed reinforcement, and aging RCC members demand prompt, disciplined attention. BV Construction offers concrete and structural repair services alongside ongoing building restoration and maintenance plans to help safeguard existing structures.",
    image: "/images/service-structural.jpg",
    imageAlt:
      "Skilled worker repairing concrete wall surface with mortar and trowel",
    items: [
      "Concrete Repair",
      "RCC Structural Repair",
      "Column & Beam Repair",
      "Slab Repair",
      "Concrete Crack Repair",
      "Rebar Corrosion Treatment",
      "Plaster Repair",
      "Building Restoration",
      "Annual Building Maintenance",
    ],
    idealFor: [
      "Aging residential & society buildings",
      "Commercial & industrial premises",
      "Parking slabs, beams & columns",
      "Properties requiring periodic upkeep",
    ],
    highlights: [
      {
        title: "Condition Assessment",
        description:
          "Visual inspection of distressed concrete, spalling zones, plaster hollowness, and corrosion indicators before scoping repairs.",
      },
      {
        title: "Methodical Concrete Repair",
        description:
          "Careful removal of loose concrete, reinforcement cleaning and treatment, crack repair, and reinstatement plastering.",
      },
      {
        title: "Preventive Upkeep",
        description:
          "Annual building maintenance support helps housing societies and property managers address issues before they escalate.",
      },
    ],
    metaTitle: "Structural Repair & Building Maintenance in Pune | BV Construction",
    metaDescription:
      "Concrete and RCC structural repair, column, beam and slab repair, crack repair, rebar corrosion treatment, plaster repair, and building maintenance in Pune.",
  },
  {
    id: "fabrication-metal-works",
    number: "09",
    slug: "fabrication-metal-works",
    title: "Fabrication & Metal Works",
    shortTitle: "Fabrication",
    shortDescription:
      "Custom MS and SS fabrication, structural steel work, roofing sheds, gates, safety grills, railings, staircases, and welding repairs.",
    overview:
      "Strong, precisely finished metalwork plays an essential role in residential, commercial, and industrial properties. BV Construction delivers practical MS (mild steel) and SS (stainless steel) fabrication solutions—from structural framing and protective roofing sheds to custom gates, balcony grills, staircases, railings, and on-site welding repairs.",
    image: "/images/service-fabrication.jpg",
    imageAlt:
      "Skilled metal fabricator cutting and welding structural steel sections with protective gloves",
    items: [
      "MS & SS Fabrication",
      "Structural Steel Work",
      "Shed & Roofing Fabrication",
      "Gates & Grills",
      "Railings & Staircases",
      "Balcony & Safety Grills",
      "Steel Doors & Window Frames",
      "Welding & Repair Work",
      "Custom Metal Structures",
    ],
    idealFor: [
      "Residential homes & bungalows",
      "Cooperative housing societies",
      "Commercial buildings & shops",
      "Warehouses & industrial units",
    ],
    highlights: [
      {
        title: "Accurate Measurement & Fit",
        description:
          "On-site measurements and drawing checks ensure gates, grills, sheds, and railings align accurately with existing openings and structures.",
      },
      {
        title: "Solid Welding & Joints",
        description:
          "Disciplined fabrication, clean weld grinding, and structural bracing planned for dependable day-to-day strength.",
      },
      {
        title: "Protective Surface Finishing",
        description:
          "Primer and paint coating coordination helps protect exterior mild steel work against rust and seasonal weather exposure.",
      },
    ],
    metaTitle: "Fabrication & Metal Works in Pune | BV Construction",
    metaDescription:
      "MS & SS fabrication, structural steel work, sheds and roofing, gates, grills, railings, staircases, and welding repair services in Pune.",
  },
];

export const WHY_CHOOSE_US = [
  {
    icon: "ShieldCheck",
    title: "Quality Workmanship",
    description:
      "Consistent execution standards across every stage—from surface preparation and materials handling to final finishing.",
  },
  {
    icon: "CheckCircle2",
    title: "Reliable Solutions",
    description:
      "Practical engineering approaches aimed at resolving root causes such as seepage, cracks, and wear rather than quick fixes.",
  },
  {
    icon: "HardHat",
    title: "Skilled Professionals",
    description:
      "Experienced tradespeople and site coordinators aligned across civil, waterproofing, flooring, plumbing, and finishing work.",
  },
  {
    icon: "Users",
    title: "Customer-Focused Approach",
    description:
      "Transparent communication, respectful site conduct, and clear project scopes built around your property requirements.",
  },
  {
    icon: "Ruler",
    title: "Attention to Detail",
    description:
      "Careful focus on joints, levels, junctions, edges, and neat handovers that elevate both performance and appearance.",
  },
  {
    icon: "Layers",
    title: "Comprehensive Services",
    description:
      "Nine core construction and property solution categories coordinated under one dependable roof to save time and effort.",
  },
] as const;

export const WORK_PROCESS = [
  {
    step: "01",
    title: "Consultation",
    description: "Understanding the customer's requirements.",
  },
  {
    step: "02",
    title: "Site Inspection",
    description: "Assessing the property and project requirements.",
  },
  {
    step: "03",
    title: "Planning & Estimation",
    description: "Preparing the project scope and cost estimate.",
  },
  {
    step: "04",
    title: "Execution",
    description: "Carrying out the work with attention to quality.",
  },
  {
    step: "05",
    title: "Final Inspection",
    description: "Reviewing completed work and handing over the project.",
  },
] as const;

export const GALLERY_CATEGORIES = [
  "All",
  "Waterproofing",
  "Construction",
  "Renovation",
  "Marble & Flooring",
  "Plumbing",
  "Structural Repairs",
  "Fabrication",
] as const;

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "g-1",
    title: "Terrace Waterproofing Membrane",
    category: "Waterproofing",
    image: "/images/service-waterproofing.jpg",
    alt: "Sample visual: Roofer unrolling protective bituminous waterproofing membrane on a flat roof",
    caption: "Representative sample image illustrating flat roof waterproofing membrane installation.",
    isSample: true,
  },
  {
    id: "g-2",
    title: "Roof Layer Sealing & Roll Work",
    category: "Waterproofing",
    image: "/images/gallery-waterproofing-3.jpg",
    alt: "Sample visual: Technician aligning waterproof bitumen roll along terrace surface",
    caption: "Representative sample image illustrating overlap sealing for terrace waterproofing.",
    isSample: true,
  },
  {
    id: "g-3",
    title: "High-Rise RCC & Crane Construction",
    category: "Construction",
    image: "/images/service-construction.jpg",
    alt: "Sample visual: Multi-story building under construction with tower cranes and scaffolding",
    caption: "Representative sample image illustrating large-scale civil construction.",
    isSample: true,
  },
  {
    id: "g-4",
    title: "Polished Marble Living Floor",
    category: "Marble & Flooring",
    image: "/images/service-marble.jpg",
    alt: "Sample visual: Bright modern living room finished with mirror-polished marble flooring",
    caption: "Representative sample image illustrating luxury marble floor installation.",
    isSample: true,
  },
  {
    id: "g-5",
    title: "Modern Kitchen Renovation",
    category: "Renovation",
    image: "/images/service-renovation.jpg",
    alt: "Sample visual: Modern renovated kitchen with granite countertops and wood flooring",
    caption: "Representative sample image illustrating complete kitchen and home renovation.",
    isSample: true,
  },
  {
    id: "g-6",
    title: "Indoor Pipeline & Valve Assembly",
    category: "Plumbing",
    image: "/images/service-plumbing.jpg",
    alt: "Sample visual: Plumber installing steel pipe fittings during interior plumbing work",
    caption: "Representative sample image illustrating precision indoor plumbing installation.",
    isSample: true,
  },
  {
    id: "g-7",
    title: "Concrete & Mortar Plaster Repair",
    category: "Structural Repairs",
    image: "/images/service-structural.jpg",
    alt: "Sample visual: Close-up of gloved hand applying repair mortar with a masonry trowel",
    caption: "Representative sample image illustrating mortar patching and plaster restoration.",
    isSample: true,
  },
  {
    id: "g-8",
    title: "Natural Stone Staircase Finish",
    category: "Marble & Flooring",
    image: "/images/gallery-marble-staircase.jpg",
    alt: "Sample visual: Grand marble and granite staircase with carved stone balustrade",
    caption: "Representative sample image illustrating marble and granite staircase craftsmanship.",
    isSample: true,
  },
  {
    id: "g-9",
    title: "Active Apartment Tile & Wall Renovation",
    category: "Renovation",
    image: "/images/gallery-renovation-alt.jpg",
    alt: "Sample visual: Interior room undergoing wall finishing and tile installation with ladder",
    caption: "Representative sample image illustrating apartment renovation works in progress.",
    isSample: true,
  },
  {
    id: "g-10",
    title: "Copper Water Line & Shutoff Valve",
    category: "Plumbing",
    image: "/images/gallery-plumbing-2.jpg",
    alt: "Sample visual: Soldered copper water supply pipes and shutoff ball valve",
    caption: "Representative sample image illustrating durable water supply pipeline joints.",
    isSample: true,
  },
  {
    id: "g-11",
    title: "Foundation Formwork & Rebar Setup",
    category: "Construction",
    image: "/images/service-basement.jpg",
    alt: "Sample visual: Foundation excavation showing steel rebar, wooden formwork, and protective membrane",
    caption: "Representative sample image illustrating reinforced foundation preparation.",
    isSample: true,
  },
  {
    id: "g-12",
    title: "Concrete Crack & Joint Inspection",
    category: "Structural Repairs",
    image: "/images/gallery-struct-vertical.jpg",
    alt: "Sample visual: Close-up of weathered concrete surface with expansion joint and cracks",
    caption: "Representative sample image illustrating concrete cracking targeted for repair.",
    isSample: true,
  },
  {
    id: "g-13",
    title: "Structural Steel Fabrication & Cutting",
    category: "Fabrication",
    image: "/images/service-fabrication.jpg",
    alt: "Sample visual: Fabricator cutting structural hollow steel box sections with sparks",
    caption: "Representative sample image illustrating custom steel cutting and fabrication work.",
    isSample: true,
  },
];

export interface RealWorkPhoto {
  id: string;
  title: string;
  image: string;
  alt: string;
  caption: string;
  orientation: "portrait" | "landscape" | "square";
}

export interface RealWorkSection {
  id: string;
  number: string;
  title: string;
  serviceSlug: string;
  serviceLabel: string;
  description: string;
  photos: RealWorkPhoto[];
}

export const REAL_WORK_SECTIONS: RealWorkSection[] = [
  {
    id: "injection-grouting",
    number: "01",
    title: "Injection Grouting",
    serviceSlug: "waterproofing-leakage-solutions",
    serviceLabel: "Waterproofing & Leakage Solutions",
    description:
      "Actual on-site injection grouting execution including nozzle drilling, targeted seepage sealing, safety-equipped surface application, and protective waterproofing finish coats.",
    photos: [
      {
        id: "rw-ig-1",
        title: "Nozzle Installation & Wall Prep",
        image: "/BV/Injection%20grouting%204.jpeg",
        alt: "BV Construction site work showing drilled injection grouting nozzles along a concrete wall",
        caption: "Injection nozzles mounted along the concrete retaining wall prior to grouting.",
        orientation: "portrait",
      },
      {
        id: "rw-ig-2",
        title: "Grouting Ports Along Wall Junction",
        image: "/BV/Injection%20grouting%205.jpeg",
        alt: "BV Construction site work showing injection ports installed across damp wall joints",
        caption: "Targeted injection port layout sealing seepage paths at vertical wall joints.",
        orientation: "portrait",
      },
      {
        id: "rw-ig-3",
        title: "Surface Coating & Wall Treatment",
        image: "/BV/Injection%20grouting%202.jpeg",
        alt: "BV Construction technician wearing safety helmet applying waterproofing coat after grouting",
        caption: "Technician applying uniform protective coating across the treated concrete surface.",
        orientation: "portrait",
      },
      {
        id: "rw-ig-4",
        title: "Elevated Wall Grouting Application",
        image: "/BV/Injection%20grouting%203.jpeg",
        alt: "BV Construction worker in full safety harness and helmet working on elevated wall waterproofing",
        caption: "Harness-assisted waterproofing and finishing along upper concrete wall zones.",
        orientation: "portrait",
      },
      {
        id: "rw-ig-5",
        title: "Finished Waterproof Wall Surface",
        image: "/BV/Injection%20grouting%201.jpeg",
        alt: "Completed smooth grey waterproofed concrete wall by BV Construction",
        caption: "Clean, cured waterproofing finish on the completed concrete wall bay.",
        orientation: "portrait",
      },
    ],
  },
  {
    id: "concrete-beam-repair",
    number: "02",
    title: "Repairing a Concrete Beam",
    serviceSlug: "structural-repair-maintenance",
    serviceLabel: "Structural Repair & Maintenance",
    description:
      "On-site RCC structural inspection and beam rehabilitation documenting spalled concrete, exposed corroded reinforcement, and preparation for structural repair.",
    photos: [
      {
        id: "rw-cb-1",
        title: "Beam Underside Rebar Inspection",
        image: "/BV/Repairing%20a%20concrete%20beam%201.jpeg",
        alt: "Spalled RCC concrete beam underside showing exposed steel reinforcement bars inspected by BV Construction",
        caption: "Close-up inspection of spalled concrete and exposed reinforcement along beam soffit.",
        orientation: "portrait",
      },
      {
        id: "rw-cb-2",
        title: "Corroded Reinforcement Assessment",
        image: "/BV/Repairing%20a%20concrete%20beam%202.jpeg",
        alt: "Close-up view of deteriorated concrete cover and rusted rebar requiring structural repair",
        caption: "Exposed rebar mapping to determine chipping, cleaning, and anti-corrosion treatment scope.",
        orientation: "portrait",
      },
      {
        id: "rw-cb-3",
        title: "Overhead Beam Span Evaluation",
        image: "/BV/Repairing%20a%20concrete%20beam%203.jpeg",
        alt: "BV Construction engineers in yellow safety helmets assessing damaged overhead concrete beam span",
        caption: "On-site team evaluating damaged overhead RCC beam span beneath structural steel framing.",
        orientation: "landscape",
      },
      {
        id: "rw-cb-4",
        title: "Site-Wide Column & Beam Work Area",
        image: "/BV/Repairing%20a%20concrete%20beam%204.jpeg",
        alt: "Wide view of RCC columns and beam restoration site with BV Construction crew on floor",
        caption: "Full work area overview covering multiple concrete columns and interconnecting beams.",
        orientation: "landscape",
      },
    ],
  },
  {
    id: "terrace-waterproofing",
    number: "03",
    title: "Terrace Waterproofing",
    serviceSlug: "waterproofing-leakage-solutions",
    serviceLabel: "Waterproofing & Leakage Solutions",
    description:
      "Completed terrace waterproofing work covering parapet junction sealing, crack filling, mortar leveling, and protective waterproof coating application.",
    photos: [
      {
        id: "rw-tw-1",
        title: "Joint Sealing & Crack Filling",
        image: "/BV/Terece%20waterproofing%202.jpeg",
        alt: "Technician sealing parapet wall joints and filling terrace tile cracks before waterproofing",
        caption: "Detail sealing along terrace parapet junctions and open surface cracks.",
        orientation: "square",
      },
      {
        id: "rw-tw-2",
        title: "Surface Leveling Patch Coat",
        image: "/BV/Terece%20waterproofing%201.jpeg",
        alt: "Smooth cementitious leveling patch applied across concrete terrace floor",
        caption: "Cementitious leveling patch strengthening low spots prior to top waterproof coat.",
        orientation: "portrait",
      },
      {
        id: "rw-tw-3",
        title: "Protective Waterproof Top Coat",
        image: "/BV/Terece%20waterproofing%203.jpeg",
        alt: "Finished bright blue liquid waterproofing membrane coat across rooftop terrace",
        caption: "Completed waterproof membrane finish protecting the rooftop slab and parapet base.",
        orientation: "portrait",
      },
    ],
  },
  {
    id: "bathroom-tiles-grouting",
    number: "04",
    title: "Bathroom & Tiles Grouting",
    serviceSlug: "waterproofing-leakage-solutions",
    serviceLabel: "Waterproofing & Leakage Solutions",
    description:
      "Precision tile joint grouting for wet bathroom floors and expansive natural stone courtyard flooring to block water seepage and refresh joint appearance.",
    photos: [
      {
        id: "rw-tg-1",
        title: "Bathroom Floor Tile Grouting",
        image: "/BV/Bathroom%20tile%20grouting%201.jpeg",
        alt: "Completed bathroom floor tile joint grouting by BV Construction",
        caption: "Freshly sealed bathroom floor and wall-junction tile joints for seepage resistance.",
        orientation: "portrait",
      },
      {
        id: "rw-tg-2",
        title: "Stone Flooring Joint Grouting",
        image: "/BV/Tiles%20grouting%201.jpeg",
        alt: "Worker applying white grout across patterned natural stone courtyard floor tiles",
        caption: "Detailed grouting across patterned natural stone flooring joints.",
        orientation: "portrait",
      },
      {
        id: "rw-tg-3",
        title: "Full Courtyard Grouting Execution",
        image: "/BV/Tiles%20grouting%202.jpeg",
        alt: "Two workers completing tile joint grouting across a large covered residential courtyard",
        caption: "Completed joint sealing coverage across the expansive covered courtyard floor.",
        orientation: "portrait",
      },
    ],
  },
];

export const TARGET_CUSTOMERS = [
  "Residential property owners",
  "Commercial property owners",
  "Builders and developers",
  "Housing societies",
  "Architects and contractors",
  "Industrial and infrastructure clients",
];

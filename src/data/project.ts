export interface FloorPlanItem {
  id: string;
  tabLabel: string;
  title: string;
  bhk: string;
  units: string;
  levels: string;
  image: string;
  imageAlt: string;
  summary: string;
  highlights: string[];
  dimensions?: string[];
  whatsappPlanName: string;
}

export interface HeroSlide {
  id: string;
  label: string;
  caption: string;
  image: string;
  alt: string;
}

export interface ClubPhoto {
  id: string;
  title: string;
  subtitle: string;
  image: string;
  alt: string;
}

export type AmenityCategory =
  | "All"
  | "Club & Leisure"
  | "Sports & Wellness"
  | "Security & Greens";

export interface AmenityItem {
  name: string;
  category: Exclude<AmenityCategory, "All">;
}

export interface SpecificationItem {
  label: string;
  detail: string;
}

export interface PaymentMilestone {
  percentage: string;
  stage: string;
  cumulative: number;
}

export interface ProximityPoint {
  landmark: string;
  distance: string;
  note: string;
}

export const WHATSAPP_NUMBER = "917434001001";

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: "gate",
    label: "Entrance Avenue",
    caption: "Multi-arch chevron pergola entrance flanked by brick-clad imperial villas",
    image: "/assets/hero-gate.jpeg",
    alt: "Darshanam KingsVille Phase 2 illuminated chevron entrance gate and brick villas",
  },
  {
    id: "aerial",
    label: "Estate Aerial",
    caption: "146 residences across planned 7.5m and 9m internal avenues near Makarpura",
    image: "/assets/hero-aerial.jpeg",
    alt: "Aerial master perspective of Darshanam KingsVille Phase 2 villa enclave",
  },
  {
    id: "street",
    label: "Villa Streetscape",
    caption: "Gabled brick-and-charcoal facades with private front gardens and balconies",
    image: "/assets/street-view.jpeg",
    alt: "Internal paved street view lined with 3 and 4 BHK villas at KingsVille Phase 2",
  },
];

export const FLOOR_PLANS: FloorPlanItem[] = [
  {
    id: "master-layout",
    tabLabel: "Master Layout",
    title: "Phase 2 Master Site Plan",
    bhk: "146 Imperial Villas · 3 & 4 BHK",
    units: "Units 80 – 224 (incl. 112/1)",
    levels: "900 – 1,800 sq.ft. Plots",
    image: "/assets/master-layout.jpg",
    imageAlt: "Darshanam KingsVille Phase 2 Master Layout Plan showing all villa plots, internal roads, gardens, and clubhouse",
    summary:
      "A single-gated low-rise enclave anchored by a 9.00 m central spine avenue, 7.50 m internal streets, the East-corner KingsVille Club, and a landscaped West-corner garden and amphitheatre.",
    highlights: [
      "18.00 m wide approach roads on North and South boundaries",
      "East-corner KingsVille Club with pool, gym, library & banquet hall",
      "West-corner landscaped garden, kids' play area & open amphitheatre",
      "Clear east-west & north-south plot orientation across 8 villa typologies",
    ],
    whatsappPlanName: "Phase 2 Master Layout & Plot Availability",
  },
  {
    id: "type-a-plus",
    tabLabel: "Type A+ (4 BHK)",
    title: "Type A+ Independent Villa",
    bhk: "4 BHK · 4-Side Open",
    units: "Units 80 – 92",
    levels: "Ground + First + Second Floor",
    image: "/assets/Darshanam-Kingsville-Phase-2_Page_10.jpg",
    imageAlt: "Type A+ 4 BHK 4-Side Open Villa floor plan for Units 80 to 92",
    summary:
      "Corner-grade independent residences with 4-side open ventilation, generous front and rear gardens, dedicated car parking, and an expansive rooftop terrace with wooden deck.",
    highlights: [
      "4-Side Open independent villa footprint",
      "Private Garden on Front & Back",
      "Open Terrace with Deck (12'4\" × 17'0\") on Second Floor",
      "Dedicated Pooja niche, Study corner & 11'4\" × 15'10\" parking",
    ],
    whatsappPlanName: "Type A+ (4 BHK, 4-Side Open · Units 80–92)",
  },
  {
    id: "type-a-opt-1",
    tabLabel: "Type A Opt 1",
    title: "Type A Option 1 Villa",
    bhk: "4 BHK Villa",
    units: "Units 212, 214, 216, 218, 220, 222, 224",
    levels: "Ground + First + Second Floor",
    image: "/assets/Darshanam-Kingsville-Phase-2_Page_11.jpg",
    imageAlt: "Type A Option 1 4 BHK Villa floor plan for even-numbered Units 212 to 224",
    summary:
      "A three-level 4 BHK sanctuary balancing social living below, private bedroom suites on the first floor, and an upper-level master suite opening onto a landscaped terrace deck.",
    highlights: [
      "Private Garden on Front & Back",
      "Open Terrace with Deck (12'4\" × 17'0\")",
      "Living / Dining 13'9\" × 16'7\" + Front Foyer 6'0\" × 5'0\"",
      "Dedicated Study alcove, Pooja space & covered car parking",
    ],
    whatsappPlanName: "Type A Option 1 (4 BHK · Units 212–224)",
  },
  {
    id: "type-a-opt-2",
    tabLabel: "Type A Opt 2",
    title: "Type A Option 2 Villa",
    bhk: "4 BHK Villa",
    units: "Units 211, 213, 215, 217, 219, 221, 223",
    levels: "Ground + First + Second Floor",
    image: "/assets/Darshanam-Kingsville-Phase-2_Page_12.jpg",
    imageAlt: "Type A Option 2 4 BHK Villa floor plan for odd-numbered Units 211 to 223",
    summary:
      "Mirrored orientation of the Type A 4 BHK floor plan, designed to optimize daylight and cross-breeze for alternating plots along the main avenue.",
    highlights: [
      "Private Garden on Front & Back",
      "Open Terrace with Deck (12'4\" × 17'0\")",
      "Walk-in Dress / Toilet suite on First Floor",
      "10'0\" × 15'10\" private parking bay & side utility passage",
    ],
    whatsappPlanName: "Type A Option 2 (4 BHK · Units 211–223)",
  },
  {
    id: "type-a2",
    tabLabel: "Type A2 (3 BHK)",
    title: "Type A2 Villa",
    bhk: "3 BHK Villa",
    units: "Units 176 – 181, 184 – 189, 192 – 194",
    levels: "Ground + First Floor",
    image: "/assets/Darshanam-Kingsville-Phase-2_Page_13.jpg",
    imageAlt: "Type A2 3 BHK Villa floor plan for Units 176 to 194",
    summary:
      "Streamlined two-story 3 BHK residences with a ground-floor guest/parent bedroom, expansive living-dining room, and two full first-floor suites with study alcove.",
    highlights: [
      "Private Garden on Front & Back",
      "Ground-floor Bedroom (10'6\" × 11'0\") + rear green space",
      "Two large First-Floor Bedrooms (12'1\" × 13'4\" & 12'1\" × 13'3\")",
      "Dedicated Study space (7'6\" × 5'4\") & front balcony",
    ],
    whatsappPlanName: "Type A2 (3 BHK · Units 176–194)",
  },
  {
    id: "type-a2-plus",
    tabLabel: "Type A2+ (3 BHK)",
    title: "Type A2+ Corner Villa",
    bhk: "3 BHK Villa",
    units: "Units 175, 182, 183, 190, 191, 195",
    levels: "Ground + First Floor",
    image: "/assets/Darshanam-Kingsville-Phase-2_Page_14.jpg",
    imageAlt: "Type A2+ 3 BHK Villa floor plan for Units 175 to 195",
    summary:
      "Enhanced-width 3 BHK corner plots featuring a traditional front otta sit-out, wide 19'7\" × 10'10\" parking court, and generous master suite with walk-in dress.",
    highlights: [
      "Private Garden on Front & Back",
      "Broad 18'7\" × 12'10\" Master Suite with Dress / Toilet",
      "Traditional front Otta porch + 19'7\" × 10'10\" car parking",
      "Separate ground & upper store rooms + Pooja alcove",
    ],
    whatsappPlanName: "Type A2+ (3 BHK · Units 175–195)",
  },
  {
    id: "type-a3-opt-1",
    tabLabel: "Type A3 Opt 1",
    title: "Type A3 Option 1 Villa",
    bhk: "3 BHK Villa",
    units: "Units 94–110 (even), 111, 196–210 (even)",
    levels: "Ground + First Floor",
    image: "/assets/Darshanam-Kingsville-Phase-2_Page_15.jpg",
    imageAlt: "Type A3 Option 1 3 BHK Villa floor plan for Units 94 to 210",
    summary:
      "Well-proportioned 3 BHK family villas featuring an inviting front otta and lawn, thoughtful kitchen-utility flow, and quiet upstairs bedrooms with study and balcony.",
    highlights: [
      "Private Garden on Front & Back",
      "Front Otta porch + dedicated Parking (9'4\" × 13'1\")",
      "Living / Dining (11'6\" × 17'1\") + Kitchen (8'3\" × 11'3\")",
      "First-floor Study alcove, Pooja space & balcony",
    ],
    whatsappPlanName: "Type A3 Option 1 (3 BHK · Units 94–210)",
  },
  {
    id: "type-a3-opt-2",
    tabLabel: "Type A3 Opt 2",
    title: "Type A3 Option 2 Villa",
    bhk: "3 BHK Villa",
    units: "Units 93–109 (odd), 197–209 (odd)",
    levels: "Ground + First Floor",
    image: "/assets/Darshanam-Kingsville-Phase-2_Page_16.jpg",
    imageAlt: "Type A3 Option 2 3 BHK Villa floor plan for Units 93 to 209",
    summary:
      "Complementary mirrored layout of the Type A3 3 BHK residence, pairing front and rear green buffers with practical circulation across both floors.",
    highlights: [
      "Private Garden on Front & Back",
      "Front Otta sit-out & 9'4\" × 13'1\" private parking",
      "3'0\" wide ground passage with side utility access",
      "Two upstairs bedrooms with attached baths & front balcony",
    ],
    whatsappPlanName: "Type A3 Option 2 (3 BHK · Units 93–209)",
  },
  {
    id: "type-a4",
    tabLabel: "Type A4 (3 & 4 BHK)",
    title: "Type A4 Dual-Configuration Villa",
    bhk: "4 BHK (112/1–126) · 3 BHK (127–174)",
    units: "Units 112/1 – 174",
    levels: "G+1 (3 BHK) · G+2 (4 BHK)",
    image: "/assets/Darshanam-Kingsville-Phase-2_Page_17.jpg",
    imageAlt: "Type A4 3 and 4 BHK Villa floor plans for Units 112/1 to 174",
    summary:
      "Offered in both three-level 4 BHK (Units 112/1 to 126) and two-level 3 BHK (Units 127 to 146, 148 to 155, 157 to 159, 163 to 168, 172 to 174) configurations along the northern avenues.",
    highlights: [
      "Private Garden on Front & Back across both configurations",
      "Open Terrace with Deck (12'3\" × 15'0\") on 4 BHK Units 112/1–126",
      "Ground-floor bedroom + 12'0\" × 18'1\" Living / Dining",
      "First-floor Study nook, Pooja niche & dual attached suites",
    ],
    whatsappPlanName: "Type A4 (3 & 4 BHK · Units 112/1–174)",
  },
];

export const CLUB_PHOTOS: ClubPhoto[] = [
  {
    id: "clubhouse",
    title: "The KingsVille Club",
    subtitle: "Brick-clad clubhouse pavilion, shaded pergola colonnade & landscaped lawn",
    image: "/assets/clubhouse.jpeg",
    alt: "KingsVille Club exterior facade with brick masonry and wooden pergola colonnade",
  },
  {
    id: "pool",
    title: "Poolside & Glass Gymnasium",
    subtitle: "Temperature-balanced lap pool, loungers & floor-to-ceiling fitness studio",
    image: "/assets/pool.jpeg",
    alt: "KingsVille Club swimming pool deck beside glass-walled gymnasium",
  },
  {
    id: "theatre",
    title: "Private Mini Theatre",
    subtitle: "Acoustic tiered screening room with plush recliner seating",
    image: "/assets/theatre.jpeg",
    alt: "KingsVille Club private acoustic screening theatre with recliner seating",
  },
  {
    id: "banquet",
    title: "Banquet & Celebration Hall",
    subtitle: "Double-ceiling multipurpose venue for private family gatherings",
    image: "/assets/banquet.jpeg",
    alt: "KingsVille Club banquet and multipurpose celebration hall",
  },
];

export const AMENITIES: AmenityItem[] = [
  // Club & Leisure
  { name: "Theater", category: "Club & Leisure" },
  { name: "Art Room", category: "Club & Leisure" },
  { name: "Library", category: "Club & Leisure" },
  { name: "Pool Table", category: "Club & Leisure" },
  { name: "Entertainment Lounge", category: "Club & Leisure" },
  { name: "Multipurpose Hall / Party Area", category: "Club & Leisure" },
  { name: "Café / Deck", category: "Club & Leisure" },
  // Sports & Wellness
  { name: "Swimming Pool", category: "Sports & Wellness" },
  { name: "Kids' Pool", category: "Sports & Wellness" },
  { name: "Gymnasium", category: "Sports & Wellness" },
  { name: "Yoga / Zumba Deck", category: "Sports & Wellness" },
  { name: "Pickleball Court", category: "Sports & Wellness" },
  { name: "Box Cricket", category: "Sports & Wellness" },
  { name: "Skating Rink", category: "Sports & Wellness" },
  { name: "Multipurpose Sports Court", category: "Sports & Wellness" },
  { name: "Indoor Games", category: "Sports & Wellness" },
  { name: "Meditation & Wellness Areas", category: "Sports & Wellness" },
  // Security & Greens
  { name: "Single Gated Community Entrance", category: "Security & Greens" },
  { name: "Controlled Entry & Exit", category: "Security & Greens" },
  { name: "24x7 Security", category: "Security & Greens" },
  { name: "CCTV Surveillance", category: "Security & Greens" },
  { name: "Gazebo Seating", category: "Security & Greens" },
  { name: "Children's & Toddler Play Areas", category: "Security & Greens" },
  { name: "Mud Play Zone", category: "Security & Greens" },
  { name: "Senior Citizen Sitting Areas", category: "Security & Greens" },
  { name: "Walking Spaces", category: "Security & Greens" },
  { name: "Landscape Gardens", category: "Security & Greens" },
];

export const SPECIFICATIONS: SpecificationItem[] = [
  {
    label: "Structure",
    detail: "Earthquake-resistant RCC frame & brick masonry structure",
  },
  {
    label: "Flooring",
    detail: "Premium vitrified tile flooring across all living rooms & bedrooms",
  },
  {
    label: "Kitchen",
    detail: "Granite kitchen platform with stainless-steel sink & dado tiling",
  },
  {
    label: "Windows",
    detail: "Powder-coated aluminium sliding windows with clear glazing",
  },
  {
    label: "Electrical",
    detail: "Concealed copper wiring with modular switches & separate AC point in Master Bedroom",
  },
  {
    label: "Doors",
    detail: "Decorative main entrance door & laminated flush internal doors",
  },
  {
    label: "Wall Finishes",
    detail: "Smooth interior putty finish & double-coat weatherproof exterior paint",
  },
  {
    label: "Plumbing",
    detail: "Concealed plumbing lines with quality branded sanitary & CP fittings",
  },
];

export const PAYMENT_MILESTONES: PaymentMilestone[] = [
  { percentage: "30%", stage: "Booking", cumulative: 30 },
  { percentage: "15%", stage: "Plinth", cumulative: 45 },
  { percentage: "20%", stage: "Ground Floor Slab", cumulative: 65 },
  { percentage: "15%", stage: "First Floor Slab", cumulative: 80 },
  { percentage: "10%", stage: "Outside Plaster", cumulative: 90 },
  { percentage: "5%", stage: "Flooring", cumulative: 95 },
  { percentage: "5%", stage: "Finishing", cumulative: 100 },
];

export const LEGACY_METRICS = [
  { value: "25+", label: "Years of Excellence" },
  { value: "50+", label: "Delivered Projects" },
  { value: "10M+", label: "Sq.Ft Developed" },
  { value: "10,000+", label: "Happy Families" },
];

export const PROXIMITY_POINTS: ProximityPoint[] = [
  {
    landmark: "Makarpura Airforce Station",
    distance: "Immediate Vicinity",
    note: "Quiet, established southern corridor of Vadodara",
  },
  {
    landmark: "D-Mart Makarpura",
    distance: "~2 km",
    note: "Everyday groceries & household retail",
  },
  {
    landmark: "Podar World School",
    distance: "~3 km",
    note: "K-12 CBSE schooling minutes away",
  },
  {
    landmark: "Bankers Super Speciality Hospital",
    distance: "~3 km",
    note: "24/7 tertiary & emergency medical care",
  },
  {
    landmark: "Jambuva Bridge Junction",
    distance: "~3 km",
    note: "Direct connectivity to NH-48 & ring corridors",
  },
];

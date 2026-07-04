export interface Product {
  id: string;
  name: string;
  brand: "HP" | "Canon";
  category: "printer" | "laptop" | "consumable";
  price: string;
  desc: string;
  image: string;
  specs: Record<string, string>;
  features: string[];
}

export interface ServiceDetail {
  id: string;
  title: string;
  iconName: string;
  badge: string;
  shortDesc: string;
  fullDesc: string;
  pricing: string;
  turnaround: string;
  steps: string[];
  reviews: { author: string; rating: number; text: string }[];
}

export interface BlogPost {
  id: string;
  title: string;
  category: string;
  date: string;
  readTime: string;
  author: string;
  summary: string;
  content: string;
  image: string;
  tags: string[];
}

export const PRODUCTS: Product[] = [
  {
    id: "hp-m1005",
    name: "HP LaserJet M1005 MFP Printer",
    brand: "HP",
    category: "printer",
    price: "₹18,499",
    desc: "Surat's favorite monochrome multi-function laser printer. Print, copy, and scan with high durability and cheap toner refilling cost.",
    image: "/image/hp_image.webp",
    specs: {
      "Print Speed": "Up to 14 ppm",
      "Resolution": "600 x 600 dpi",
      "Connectivity": "USB 2.0",
      "Paper Tray": "150 Sheets Capacity",
      "Duty Cycle": "Up to 5,000 pages monthly",
      "Functions": "Print, Copy, Scan",
    },
    features: [
      "Extremely robust print engine with long lifespan",
      "Highly economical 12A toner compatibility",
      "Flatbed scanner for easy copying",
      "Simple control panel for instant usage",
    ],
  },
  {
    id: "canon-g3010",
    name: "Canon PIXMA G3010 Wireless InkTank",
    brand: "Canon",
    category: "printer",
    price: "₹15,199",
    desc: "High-yield wireless print, copy, and scan InkTank printer. Features cheap per-page printing costs, perfect for home and small business photo printing.",
    image: "/image/canon_image.webp",
    specs: {
      "Ink Bottle Yield": "Black: 6,000 pages, Color: 7,000 pages",
      "Print Speed": "8.8 ipm (Mono) / 5.0 ipm (Color)",
      "Wireless Direct": "Supported via mobile app",
      "Borderlines": "Supports borderless photo printing",
      "Display": "1.2 inch Segment LCD",
    },
    features: [
      "Built-in integrated ink tanks for clean refills",
      "Support PIXMA Cloud Link app printing",
      "Highly durable CA91/CA92 printheads",
      "Frictionless paper handling tray",
    ],
  },
  {
    id: "hp-probook-450",
    name: "HP ProBook 450 G10 Laptop",
    brand: "HP",
    category: "laptop",
    price: "₹72,500",
    desc: "Commercial grade laptop featuring high-performance computing, advanced security, and lightweight metal chassis.",
    image: "/image/hp_image.webp",
    specs: {
      "Processor": "Intel Core i5-1335U (13th Gen)",
      "Memory": "16GB DDR4 RAM (Upgradable)",
      "Storage": "512GB NVMe M.2 SSD",
      "Display": "15.6 Inch Full HD Anti-Glare",
      "Battery Life": "Up to 8 hours backup",
      "OS": "Windows 11 Professional",
    },
    features: [
      "Fingerprint reader & camera privacy shutter",
      "Dual-channel memory expansion slot",
      "Spill-resistant backlit keyboard",
      "USB-C Power Delivery and HDMI port",
    ],
  },
  {
    id: "canon-ir2206",
    name: "Canon imageRUNNER 2206N A3 Copier",
    brand: "Canon",
    category: "printer",
    price: "₹65,000",
    desc: "Heavy-duty A3 networking monochrome multi-function printer. Ideal for busy corporate setups and local printing shops in Surat.",
    image: "/image/canon_image.webp",
    specs: {
      "Speed": "22 pages per minute (A4)",
      "Sizes Supported": "A3, A4, A5, B4, B5",
      "Connectivity": "Ethernet Network, USB, Wi-Fi",
      "RAM": "512 MB",
      "Toner Yield": "Approx. 10,200 pages (NPG-59)",
    },
    features: [
      "Robust A3 copy scanning engine",
      "User-friendly touch segment interface",
      "Low power consumption sleep mode",
      "Secure print release options",
    ],
  },
  {
    id: "hp-pavilion-15",
    name: "HP Pavilion 15 Sleek Laptop",
    brand: "HP",
    category: "laptop",
    price: "₹59,990",
    desc: "Elegant computing laptop with Bang & Olufsen sound tuning, micro-edge display, and fast charging battery.",
    image: "/image/hp_image.webp",
    specs: {
      "Processor": "AMD Ryzen 5-5625U 6-Core",
      "Memory": "8GB DDR4 RAM",
      "Storage": "512GB PCIe NVMe SSD",
      "Graphic": "AMD Radeon Integrated",
      "Audio": "B&O Dual Speakers",
    },
    features: [
      "Precision metal keyboard deck",
      "Fast charging: 50% in 45 minutes",
      "FHD IPS wide viewing angle screen",
      "Pristine thermal cooling design",
    ],
  },
];

export const SERVICES_DETAILS: ServiceDetail[] = [
  {
    id: "hp-canon-printer",
    title: "HP & Canon Printer Servicing",
    iconName: "Printer",
    badge: "Certified Specialists",
    shortDesc: "Specialized repair and servicing for HP LaserJet, SmartTank, and Canon PIXMA/MAXIFY print setups.",
    fullDesc: "Our high-precision printer lab diagnoses formatter board failures, stuck fuser rollers, optical laser scanner dirt, and ink line dry clogs. We align mechanics and calibrates printing for sharp outputs.",
    pricing: "Starts from ₹350 (Excluding parts)",
    turnaround: "1 to 4 Hours",
    steps: [
      "Visual intake and initial hardware diagnostic checkup",
      "Code analysis & formatter card testing",
      "Paper tray, pickup roller and separation pad cleaning",
      "Fuser unit heating element health estimation",
      "Calibrated test prints and paper path test runs",
    ],
    reviews: [
      { author: "Jignesh Shah", rating: 5, text: "Excellent fuser repair on my HP LaserJet M1005. Working like brand new!" },
      { author: "Kirti Patel", rating: 4.8, text: "Canon G3010 ink lines were completely empty. The engineers primed it in 1 hour." },
    ],
  },
  {
    id: "hp-laptop-pc",
    title: "HP Laptop & PC Repairs",
    iconName: "Laptop",
    badge: "Same-Day Diagnostic",
    shortDesc: "Expert repairs for HP Pavilion, ProBook, and EliteBook computers. Motherboard-level chip repairs and screens.",
    fullDesc: "We perform micro-soldering repairs on HP laptop mainboards, fix broken hinges, install original screens, replace sticky keyboards, and debug Blue Screen boot loops.",
    pricing: "Starts from ₹500",
    turnaround: "Same-Day / 24 Hours",
    steps: [
      "Detailed thermal inspection & voltage rail tests",
      "Hinge structural tension alignment",
      "Liquid damage cleaning & board baking",
      "Keyboard key mapping tests",
      "Windows kernel health audit",
    ],
    reviews: [
      { author: "Hardik Patel", rating: 5, text: "Hinges of my HP ProBook were completely snapped. They fixed it structurally with high strength. Recommended!" },
    ],
  },
  {
    id: "spare-parts-supply",
    title: "Original Spare Parts Supply",
    iconName: "Wrench",
    badge: "100% Genuine Parts",
    shortDesc: "Direct supplier of genuine HP & Canon printer parts and original laptop batteries/adapters with warranty.",
    fullDesc: "Access premium replacement parts directly. We source fuser assemblies, scanner units, formatters, and power supplies directly from brand channels, providing full guarantees in Surat.",
    pricing: "Varies by Part Model",
    turnaround: "Instant Store Pickup / 2-Hour Delivery",
    steps: [
      "Part compatibility lookup using serial code",
      "Physical inspection for authentic holographic badges",
      "Voltage/resistance compatibility checking",
      "Safe antistatic bubble wrap sealing",
    ],
    reviews: [
      { author: "Rajesh Solanki", rating: 5, text: "Got original HP JC04 battery with GST invoice. Battery backup is back to 4.5 hours." },
    ],
  },
  {
    id: "toner-refill-ink",
    title: "Toner Refilling & Inks",
    iconName: "RefreshCw",
    badge: "Premium Refills",
    shortDesc: "High-grade refilling for HP LaserJet toner cartridges and official Canon PIXMA GI-790 / GI-71 ink bottle refills.",
    fullDesc: "Get premium quality prints at fractional costs. We use micro-fine high-density black toner dust and authentic pigment inks to guarantee deep blacks and vivid colors without clogging nozzles.",
    pricing: "Starts from ₹300",
    turnaround: "30 Minutes",
    steps: [
      "Cartridge waste toner vacuum evacuation",
      "OPC drum and doctor blade checkup",
      "Gram-calibrated precise toner powder fill",
      "Smart microchip reset/replacement",
      "Test page print validation",
    ],
    reviews: [
      { author: "Snehal Shah", rating: 5, text: "Best refilling center in Adajan. High density powder, prints are super dark." },
    ],
  },
];

export const BLOG_POSTS: BlogPost[] = [
  {
    id: "canon-printhead-clog",
    title: "How to Clear Faded Lines & Clog Errors in Canon G-Series InkTank",
    category: "Printer Care",
    date: "June 25, 2026",
    readTime: "4 Mins Read",
    author: "Denish Goswami",
    summary: "Experiencing empty ink lines or missing color grids on your Canon G2010/G3010? Learn simple steps to trigger printhead flush utilities.",
    content: "If your Canon Pixma G-series (G1000, G2000, G3000, G4000 or G1010, G2010, G3010) is printing faded pages, the culprit is usually air lock or dried ink. \n\n1. Run a Nozzle Check pattern from the Maintenance panel. \n2. If grid lines are broken, run 1 cleaning cycle. \n3. Check the ink tubes: if they are dry or empty, run a System Cleaning/Printhead Flush. Note: This consumes considerable waste ink, so ensure your ink reservoirs are at least 50% full. \n4. If problem persists, the CA91 printhead nozzle is likely clogged with dry residue and needs manual ultrasonic cleaning at our service center.",
    image: "/image/canon_image.webp",
    tags: ["Canon InkTank", "Printhead Cleaning", "Printer DIY"],
  },
  {
    id: "slow-laptop-hdd-ssd",
    title: "Why Upgrading HDD to SSD Will Make Your Old HP Laptop 5x Faster",
    category: "Laptop Performance",
    date: "May 14, 2026",
    readTime: "5 Mins Read",
    author: "IT Support Team",
    summary: "Frustrated with long boot up times and loading freezes on your laptop? Discover why solid state drives are the ultimate speed upgrade.",
    content: "Older HP laptops (Pavilion, 250 G6, ProBooks) built before 2020 typically run on mechanical Hard Disk Drives (HDDs). These rely on physical spinning platters. Over time, file fragmentation and physical wear drag read speeds down to 80MB/s.\n\nBy upgrading to a SATA or NVMe Solid State Drive (SSD), you replace mechanical parts with instant flash chips. Read speeds jump to 500MB/s - 3500MB/s! \n\n**Benefits include:**\n- Boot up times slashed from 3 minutes to 10 seconds.\n- Apps load instantly without freezes.\n- Battery life increases by 15% due to lower power draw.",
    image: "/image/hp_image.webp",
    tags: ["SSD Upgrade", "Laptop Speedup", "HP Care"],
  },
  {
    id: "hp-laserjet-paperjam",
    title: "How to Resolve Constant Paper Jam Errors on HP LaserJet Printers",
    category: "Troubleshooting",
    date: "April 02, 2026",
    readTime: "3 Mins Read",
    author: "Printer Specialist",
    summary: "Paper getting stuck in the toner zone or refusing to pull from the tray? Here is a step-by-step guide to check your pickup roller rollers.",
    content: "Frequent paper jams on standard laser printers like the HP LaserJet 1020 or M1005 MFP are usually caused by three factors: worn out pickup rollers, dirty separation pads, or poor paper storage.\n\n1. Check the rubber pickup roller: if it is smooth or shiny, it has lost its grip. It can be cleaned with a lint-free cloth dipped in isopropyl alcohol, but replacement is the permanent fix. \n2. Ensure the paper is dry. Surat's high humidity often makes paper damp, causing multiple sheets to stick together. \n3. Look at the fuser: if paper wraps around the heating tube, the fuser sleeve is torn and needs professional replacement.",
    image: "/image/hp_image.webp",
    tags: ["HP LaserJet", "Paper Jam", "Maintenance"],
  },
];

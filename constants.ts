import { 
  ScanText, 
  FileSpreadsheet, 
  Users, 
  Workflow, 
  Bot, 
  Receipt, 
  ShieldCheck, 
  IdCard, 
  Gauge, 
  UserPlus, 
  Handshake, 
  Archive,
  Cpu,
  Zap,
  FileText,
  PenTool,
  Settings,
  Box
} from 'lucide-react';

export const COLORS = {
  deep: '#3E2F6C',
  mid: '#506096',
  teal: '#8BBCC4',
  mint: '#E0F5F2',
};

export const NAV_LINKS = [
  { name: 'Expertise', href: '#services' },
  { name: 'Vision', href: '#about' },
];

export const COMPANY_LINKS = [
  "About Us",
  "Privacy Policy",
  "Terms of Service",
  "Service",
  "FAQs",
  "Contact Us"
];

// The 3 items for the Homepage Hero/Services section
export const SERVICES = [
  {
    id: 'hyperautomation',
    title: 'Component of Hyperautomation',
    description: 'Orchestrating AI, RPA, and Machine Learning to automate complex business processes end-to-end.',
    icon: Cpu,
    image: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?q=80&w=2070&auto=format&fit=crop',
  },
  {
    id: 'impact',
    title: 'Impact of Hyperautomation in Business',
    description: 'Delivering exponential ROI through reduced operational costs, error elimination, and accelerated throughput.',
    icon: Zap,
    image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=2000&auto=format&fit=crop',
  },
  {
    id: 'idp',
    title: 'Intelligent Document Processing',
    description: 'Transforming unstructured data from documents into structured, actionable insights using advanced OCR and NLP.',
    icon: FileText,
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2070&auto=format&fit=crop',
  },
];

export const PRODUCTS = [
  {
    title: 'SequelExtract',
    description: 'Template-less AI data extraction with 90%+ accuracy for any document format',
    icon: PenTool,
  },
  {
    title: 'SequelInvoice',
    description: 'End-to-end invoice automation with SAP integration and compliance',
    icon: FileSpreadsheet,
  },
  {
    title: 'SequelVendor',
    description: 'Self-service vendor management with lifecycle tracking and compliance',
    icon: Users,
  },
  {
    title: 'SequelFlow',
    description: 'Customizable workflow automation for approvals and business processes',
    icon: Settings,
  },
  {
    title: 'SequelChat',
    description: '24/7 multilingual NLP bots for customer support and internal services',
    icon: Bot,
  },
  {
    title: 'SequelExpense',
    description: 'Automated expense management with policy enforcement and analytics',
    icon: Receipt,
  },
  {
    title: 'SequelComply',
    description: 'Continuous compliance monitoring and audit readiness automation',
    icon: ShieldCheck,
  },
  {
    title: 'SequelCard',
    description: 'AI-powered visiting card scanner with CRM integration',
    icon: IdCard,
  },
  {
    title: 'SequelMeter',
    description: 'Automated utility meter reading with GPS tagging and real-time data',
    icon: Gauge,
  },
  {
    title: 'SequelCustomer',
    description: 'Mobile-first customer onboarding with photo-based eKYC',
    icon: UserPlus,
  },
  {
    title: 'SequelVendorOnboard',
    description: 'Zero-form vendor onboarding with automated PAN/GST verification',
    icon: Handshake,
  },
  {
    title: 'SequelDigitize',
    description: 'Document digitization with AI-powered OCR and intelligent indexing',
    icon: Box,
  },
];

export const COMPANY_INFO = {
  name: "SequelString AI",
  tagline: "Weaving Data into Digital Success",
  address: "123 Innovation Drive, Tech Valley, CA 94000",
  email: "contact@sequelstring.ai",
};

// Updated to REAL Case Studies based on client list
export const NEWS_ARTICLES = [
  {
    id: 'mahindra-home-finance',
    title: "Mahindra Home Finance: Automating Loan Operations",
    description: "How we streamlined loan disbursement and customer KYC processing for one of India's largest housing finance companies using Intelligent Automation.",
    date: "December 15, 2024",
    readTime: "Case Study",
    imagePrompt: "A professional, photorealistic office setting with a glass tablet displaying a glowing digital loan approval interface, Mahindra Home Finance theme, corporate red and white lighting accents, 4k resolution.",
    heroPrompt: "A wide cinematic shot of a modern financial district in Mumbai at dusk, digital financial data streams overlay in the sky, representing automated finance, 8k resolution."
  },
  {
    id: 'ondc-network',
    title: "ONDC: Enabling the Open Network for Digital Commerce",
    description: "Building the connector nodes for retailers to join India's ONDC revolution. Seamless catalog digitization and inventory sync for millions of sellers.",
    date: "December 10, 2024",
    readTime: "Case Study",
    imagePrompt: "A futuristic digital network map of India, glowing nodes connecting small shops to large marketplaces, ONDC branding colors, high tech visualization, 3d render.",
    heroPrompt: "A busy Indian marketplace street scene merging with digital holograms of shopping carts and payment icons, symbolizing the ONDC digital revolution, photorealistic."
  },
  {
    id: 'hero-motocorp',
    title: "Hero MotoCorp: Vendor Onboarding Transformation",
    description: "Accelerating the supply chain for the world's largest two-wheeler manufacturer by automating vendor verification and SAP onboarding processes.",
    date: "November 28, 2024",
    readTime: "Case Study",
    imagePrompt: "A sleek modern motorcycle assembly line, robotic arms working in sync, digital overlays showing 'Vendor Verified' status, industrial automation style, 4k.",
    heroPrompt: "A close up of a high-tech motorcycle engine part with digital schematics floating around it, representing precision engineering and automated supply chain."
  },
  {
    id: 'delhi-metro',
    title: "Delhi Metro: The QR Ticketing Revolution",
    description: "Implementing the 'OneTicket' system to enable seamless QR-based entry and exit across DMRC stations, reducing queue times by 40%.",
    date: "November 15, 2024",
    readTime: "Case Study",
    imagePrompt: "A busy modern metro station in Delhi, commuters using smartphones to scan QR codes at sleek turnstiles, motion blur of moving trains, futuristic transit vibe.",
    heroPrompt: "A long exposure shot of a metro train moving through a tunnel, light trails turning into binary code, symbolizing digital transit infrastructure."
  },
  {
    id: 'times-group',
    title: "Times Group: Archiving History with AI",
    description: "Digitizing and indexing over 100 years of media archives using advanced OCR and NLP to preserve India's history for the digital age.",
    date: "November 02, 2024",
    readTime: "Case Study",
    imagePrompt: "An old vintage newspaper transforming into a glowing digital tablet, dust particles turning into pixels, dramatic lighting, library background.",
    heroPrompt: "A massive digital library interface, walls of screens showing historical newspaper headlines from The Times of India, futuristic archive room."
  },
  {
    id: 'luminous-power',
    title: "Luminous: Illuminating Supply Chain Visibility",
    description: "Deploying intelligent bots to track inventory movement and predict demand spikes for India's leading power solutions provider.",
    date: "October 20, 2024",
    readTime: "Case Study",
    imagePrompt: "A smart warehouse with solar inverters and batteries stacked neatly, glowing green status lights, automated drones scanning barcodes, clean energy tech vibe.",
    heroPrompt: "A glowing inverter circuit board macro shot, energy flowing through pathways, symbolizing smart power management and automation."
  },
  {
    id: 'cosmo-films',
    title: "Cosmo Films: Quality Control Automation",
    description: "Leveraging computer vision to detect manufacturing defects in real-time, ensuring zero-defect delivery for specialty films.",
    date: "October 05, 2024",
    readTime: "Case Study",
    imagePrompt: "A high-tech manufacturing roll of film being scanned by a red laser beam for defects, macro shot, industrial precision, dark background with neon accents.",
    heroPrompt: "Abstract macro photography of transparent film layers with light refracting through them, overlaid with a digital quality check grid."
  }
];
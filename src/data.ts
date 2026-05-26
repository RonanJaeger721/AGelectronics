/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Product, ServiceItem, Testimonial, FAQ, Industry, Stat } from "./types";

export const SERVICES: ServiceItem[] = [
  {
    id: "cctv-systems",
    title: "Security Cameras & CCTV Systems",
    description: "Premium high-definition 4K surveillance systems with AI-driven human detection, real-time night vision, and cloud/mobile continuous remote monitoring.",
    icon: "Camera",
    features: ["4K UHD Resolution", "AI Human & Vehicle Detection", "Superior Night Color Vision", "Worldwide Mobile View Setup"],
    badge: "Most Popular"
  },
  {
    id: "home-alarms",
    title: "Intelligent Alarm Systems",
    description: "Multi-zone wireless and wired security alarms integrated with anti-tamper sensors, backup power modules, and localized SMS alert dispatchers.",
    icon: "ShieldAlert",
    features: ["Instant Mobile Alerts", "12dB High-Decibel Horns", "Anti-Tamper Technology", "72-Hour Battery Backup"],
    badge: "Essential Security"
  },
  {
    id: "gate-motors",
    title: "Gate Motors & Automation",
    description: "Heavy-duty driveway gate automation systems with fast slide/swing speed mechanics, key fob controllers, and smartphone visual status checks.",
    icon: "Cpu",
    features: ["Sleek High-Speed Motors", "Obstacle Detection Sensors", "Robust Backup Battery", "Heavy Drag Capacity (Up to 1000kg)"]
  },
  {
    id: "access-control",
    title: "Biometric & Access Control",
    description: "Ensure restricted entry using modern facial recognition scanners, advanced fingerprint keypads, RFID cards, and professional audio/video intercoms.",
    icon: "Fingerprint",
    features: ["Biometric & RFID Readers", "Audio/Video Intercom Systems", "Magnetic Door Lock Integration", "Automatic Time Logging Logs"]
  },
  {
    id: "industrial-solutions",
    title: "Industrial Security & Perimeter Defense",
    description: "Military-grade electric fencing, long-range motion beams, bulletproof enclosures, and high-performance perimeter security integration.",
    icon: "Shield",
    features: ["Active Motion Laser Beams", "Electric Fencing Energizers", "Vibration Anti-Cut Sensors", "Central Command Panel Integration"],
    badge: "Enterprise"
  },
  {
    id: "smart-home",
    title: "Smart Home Security Solutions",
    description: "Integrate smart locks, automated light triggers, smoke/water detectors, and voice-assisted control units for complete modern residential orchestration.",
    icon: "Home",
    features: ["Fingerprint Smart Locks", "Smart Lighting Controls", "Voice Assistant Integration", "Unified App Command Deck"]
  },
  {
    id: "self-defense",
    title: "Self Defense & Personal Protection",
    description: "Premium personal safety devices including tactical stun guns, super-loud pocket alarms, defensive pepper spray, and high-power visual stun flashlights.",
    icon: "Zap",
    features: ["Tactical 5M Volts Tasers", "High-Intensity Pepper Sprays", "130dB Mini Keychain Sirens", "Military-Grade Flashlights"],
    badge: "Personal Safety"
  },
  {
    id: "networking-solutions",
    title: "Starlink & High-Speed Networking",
    description: "Professional high-speed Starlink satellite assembly, custom networking cabling, mesh Wi-Fi range extenders, and complete commercial network racks.",
    icon: "Wifi",
    features: ["Starlink Standard/Flat-High Performance", "Omnidirectional Outdoor Mesh Wi-Fi", "POE Switch Wiring Setup", "Ultra-Fast Stable Local Speeds"]
  }
];

export const PRODUCTS: Product[] = [
  {
    id: "prod-4k-dome",
    name: "Armguard Pro Ultra 4KDome Camera",
    description: "Heavy-duty vandal-proof smart dome CCTV with full-color twilight imaging and instant AI activity notification filters.",
    category: "CCTV & Cameras",
    specs: ["Resolution: 4K (8MP)", "Lens: 2.8mm focus", "Night Vision: 40m NightColor", "Rating: IP67 Waterproof", "Storage: MicroSD & Cloud"],
    features: ["Two-Way Realtime Audio", "Human Face Identification", "Active Red-Blue Flashing Deterrent Siren"],
    price: "From $85",
    originalPrice: "$120",
    image: "https://images.unsplash.com/photo-1557597774-9d273605dfa9?auto=format&fit=crop&w=600&q=80",
    badge: "Bestseller",
    isPopular: true
  },
  {
    id: "prod-wireless-ptz",
    name: "360° Smart Auto-Tracking Wi-Fi PTZ",
    description: "Zero cabling required. Autonomous panning, tilting, and zooming with active real-time AI object-following technology.",
    category: "CCTV & Cameras",
    specs: ["Rotation: 355° Pan / 90° Tilt", "Resolution: 2K HD", "Power: Solar Panel Optional", "Connectivity: Dual-Band Wi-Fi"],
    features: ["Zero-Wire Simple Wall Mount", "Intercom Speaker Built-in", "Automated Patrol Routes"],
    price: "From $110",
    originalPrice: "$145",
    image: "https://images.unsplash.com/photo-1524141595183-ac44534a17b0?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: "prod-smart-keypad",
    name: "SecureTouch Biometric Smart Door Lock",
    description: "Transform your home security. Premium alloy steel padlock alternative supporting instantaneous 3D fingerprint access keys.",
    category: "Gate & Access",
    specs: ["Unlock Ways: Fingerprint, PIN, App, RFID, Physical Key", "Battery Life: 12-Month Standby", "Emergency: USB-C Backlink Port", "Color: Matte Obsidian Black"],
    features: ["0.2s Biometric Reading Speed", "One-Time Visitor Guest Codes", "Realtime Lock Activity Telemetry"],
    price: "From $180",
    originalPrice: "$230",
    image: "https://images.unsplash.com/photo-1621252179027-94459d278660?auto=format&fit=crop&w=600&q=80",
    badge: "Premium Upgrade",
    isPopular: true
  },
  {
    id: "prod-alarm-kit",
    name: "Armguard Command Central Alarm Kit v3",
    description: "All-in-one wireless GSM home security kit. Out-of-the-box system containing hub, door sensors, state remote, and beam triggers.",
    category: "Alarm & Detectors",
    specs: ["Wireless Range: 150m Direct Line", "Hub Sirens: 110dB Built-in", "Network: Dual SIM + Wi-Fi Enabled", "Battery backup: 24 Hours Active"],
    features: ["Supports up to 99 Sensors", "Pet-Immune Sensor Calibration", "Phone Dial Auto-Notification Backup"],
    price: "From $240",
    originalPrice: "$310",
    image: "https://images.unsplash.com/photo-1558002038-1055907df827?auto=format&fit=crop&w=600&q=80",
    badge: "Complete Shield",
    isPopular: true
  },
  {
    id: "prod-gate-motor",
    name: "Centurion D5 Evo Heavy Gate Motor",
    description: "The gold standard of electric gate motors. Fast-running operation designed with unmatched security mechanisms for Zimbabwean properties.",
    category: "Gate & Access",
    specs: ["Gate Mass Capacity: Up to 500kg", "Speed: 22m per min", "Battery Backup: 2x 7Ah Charge Packs", "Controller: LCD setup dashboard"],
    features: ["Anti-theft Cage Included", "Smooth Acceleration & Soft Deceleration", "Pedestrian Narrow-Opening Override Switch"],
    price: "From $395",
    originalPrice: "$460",
    image: "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: "prod-laser-beam",
    name: "Active Quad-Beam Outdoor Motion Laser Beams",
    description: "Establish an invisible perimeter wall around your home or ranch. Triggers the central alarm system before intruders touch the house.",
    category: "Alarm & Detectors",
    specs: ["Trigger Range: Up to 120m Out", "Modulation: Quad-frequency infrared", "Waterproof: IP66 Fully Weather-proof", "Alignment: Visual LED tuning indicator"],
    features: ["Highly Filtered False Alarm Prevention", "Weatherproof Dual Optical Filters", "Anti-Frost System Hood Design"],
    price: "From $115",
    originalPrice: "$150",
    image: "https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: "prod-starlink-mount",
    name: "Starlink Premium Gen-3 Installation Kit",
    description: "Full professional mounting brackets, outdoor Ethernet cabling, lightning spike surge protection, and high-performance routing.",
    category: "Smart Home & Tech",
    specs: ["Mount Types: Roof-pole or Wall-mount", "Cable Rating: CAT6 Shielded Outdoor Waterproof", "Surge Protector: Gigabit POE inline adapter", "Router Compatibility: Dual band mesh"],
    features: ["Weatherproof Rust-resistant Alloy", "Clean Custom Cable Routing Clamps", "Signal Calibration Alignment Test Included"],
    price: "From $150",
    originalPrice: "$195",
    image: "https://images.unsplash.com/photo-1544197150-b99a580bb7a8?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: "prod-taser-baton",
    name: "Tactical Defender Stun Baton & High-Beam",
    description: "Premium self-defense tool with 6,000,000 Volts active stun grid and continuous blinding combat strobe flashlight.",
    category: "Self-Defense & Personal",
    specs: ["Stun Output: 6.8 Million Volts", "Materials: Aviation Aluminum Alloys", "Length: Extendable 35-45cm", "Battery: Rechargeable Li-Ion Cell"],
    features: ["Heavy Duty Solid Metal Glass Breaker", "Hidden High-Tension Stun Prongs", "Safety Double-Switch Guard Lock"],
    price: "From $45",
    originalPrice: "$65",
    image: "https://images.unsplash.com/photo-1562408590-e32931084e23?auto=format&fit=crop&w=600&q=80",
    badge: "Personal Armor"
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "t1",
    name: "Reginald Chanda",
    role: "Commercial Operations Director",
    company: "Zim-Mining Corp Harare",
    location: "Borrowdale, Harare",
    feedback: "The commercial security camera and motion beam system AG Electronics installed is stellar. Their attention to detail, wiring quality, and mobile application remote view setup were extremely professional. I highly recommend Armguard Electronics products.",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=120&h=120&q=80"
  },
  {
    id: "t2",
    name: "Dr. Sandra Maphosa",
    role: "Private Homeowner",
    location: "Glen Lorne, Harare",
    feedback: "Protecting my family was my absolute priority. AG Electronics Gt Gadget Plus set up our biometric smart lock systems and wireless outdoor alarms perfectly. Absolute experts. Now I track home security instantly from my phone with peace of mind.",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=120&h=120&q=80"
  },
  {
    id: "t3",
    name: "Tinashe Makoni",
    role: "Store Owner",
    company: "Makoni Apparel Wholesalers",
    location: "Jason Moyo Ave, Harare Central",
    feedback: "They are located right on Jason Moyo Avenue in Harare. I literally walked into their sales department and walked out with robust self-defense gear, smart locks, and 4 high resolution dome cameras. Highly competitive prices and exceptional Zimbabwean support!",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=120&h=120&q=80"
  }
];

export const FAQS: FAQ[] = [
  {
    id: "faq-1",
    question: "Do your security cameras work when there is a load shading power cut?",
    answer: "Absolutely! We supply and install advanced backup power batteries, solar panels, and specialized UPS systems so that your security cameras, motion sensors, and recording disks run continuously, even when national power is down.",
    category: "General"
  },
  {
    id: "faq-2",
    question: "Where are you located in Harare and can I visit your physical office?",
    answer: "Yes, you are very welcome to visit us! Our physical headquarters is located along Jason Moyo Avenue, Harare Central, Zimbabwe. You can view, interact with, and purchase our security gear directly from the GT Electronics Sales Dpt. showroom.",
    category: "General"
  },
  {
    id: "faq-3",
    question: "How can I request a quote for complete home or industrial installation?",
    answer: "You can click on any 'Request a Quote' button on this site or contact us directly on WhatsApp using 0777360972. You can also add various products to our interactive Inquiry Basket on this website, and click 'Send to WhatsApp' to receive a prompt pricing breakdown for your exact item list.",
    category: "Pricing & Quotes"
  },
  {
    id: "faq-4",
    question: "Are your biometric smart locks compatible with standard wooden and aluminum doors?",
    answer: "Yes, our Smart Locks (such as SecureTouch) are completely universal and fit standard architectural wooden doors, executive metal doors, and slim aluminum framed glass doors. Our technicians will inspect and install them with precision.",
    category: "Product Tech"
  },
  {
    id: "faq-5",
    question: "Do you offer warranty support on your security gadgets?",
    answer: "Yes, all products sourced through AG Electronics – GT Electronics Gadget Plus carry a full 12-Month to 24-Month technical replacement warranty. We provide direct local troubleshooting support right here in Harare.",
    category: "General"
  },
  {
    id: "faq-6",
    question: "Do you provide professional Starlink mounting and network setup?",
    answer: "Yes, we specialize in high-efficiency Starlink installations. We supply heavy-duty steel roof mounts, weatherproof CAT6 PoE cabling, and robust dual-band mesh Wi-Fi extenders to guarantee high-performance connectivity in remote or urban sites.",
    category: "Product Tech"
  }
];

export const INDUSTRIES: Industry[] = [
  {
    id: "ind-1",
    name: "Residential Homes",
    description: "Safeguarding your families with smart home locks, perimeter beams, and unified application alarms.",
    icon: "Home",
    image: "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=500&q=80"
  },
  {
    id: "ind-2",
    name: "Commercial Offices",
    description: "Multi-level facial recognition, visitor log systems, centralized server wiring, and clean audio intercoms.",
    icon: "Briefcase",
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=500&q=80"
  },
  {
    id: "ind-3",
    name: "Shops & Retail Outlets",
    description: "Mitigate stock shrinkages with ultra-wide blind-spot-free 4K CCTV domes and active glass-break alerts.",
    icon: "ShoppingBag",
    image: "https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=500&q=80"
  },
  {
    id: "ind-4",
    name: "Warehouses & Factories",
    description: "Long-range perimeter electric energizers and 100-meter motion beams with integrated warning sirens.",
    icon: "Warehouse",
    image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=500&q=80"
  }
];

export const STATS: Stat[] = [
  {
    id: "stat-1",
    value: 1200,
    suffix: "+",
    label: "Properties Secured",
    description: "Residential, industrial, and commercial properties successfully fortified nationwide."
  },
  {
    id: "stat-2",
    value: 99,
    suffix: "%",
    label: "Customer Trust",
    description: "Highly rated on-site Zimbabwean support with absolute customer satisfaction."
  },
  {
    id: "stat-3",
    value: 100,
    suffix: "%",
    label: "Genuine Sourced",
    description: "Only certified premium security hardware with real factory warranty backings."
  },
  {
    id: "stat-4",
    value: 24,
    suffix: "/7",
    label: "Inquiry Response",
    description: "Instantaneous technical client support is always available on our WhatsApp channels."
  }
];

export interface Product {
  id: string;
  name: string;
  tagline: string;
  price: string;
  tag: string;
  tagColor: string;
  tagBorder: string;
  year: string;
  heroImage: string;
  productImage: string;
  description: string;
  longDescription: string;
  specs: { label: string; value: string }[];
  features: { title: string; description: string }[];
  techDetails: { title: string; description: string }[];
  useCases: { title: string; description: string }[];
  status: string;
  color: string;
}

export const products: Product[] = [
  {
    id: "flashmed",
    name: "FlashMed",
    tagline: "Healthcare in your hands",
    price: "Free",
    tag: "LIVE NOW",
    tagColor: "var(--gold)",
    tagBorder: "var(--gold-muted)",
    year: "2025",
    heroImage: "/images/hero-flashmed.jpg",
    productImage: "/images/flashmed-delivery.jpg",
    description:
      "India's fastest medical response platform. Emergency medicines in 10 minutes, doctor appointments, lab tests at home, and emergency blood donor locator — all in one app.",
    longDescription:
      "FlashMed is revolutionizing healthcare access across India. With our hyperlocal delivery network, life-saving medicines reach your doorstep in just 10 minutes. No more waiting in crowded clinics — book doctor appointments from home and see your exact appointment time. Schedule diagnostic tests with certified phlebotomists collecting samples from your couch. In urgent situations, our Blood SOS feature finds compatible donors within 5km radius in real-time.",
    specs: [
      { label: "Medicine Delivery", value: "10 Minutes" },
      { label: "Donor Search Radius", value: "5 KM" },
      { label: "Cities Covered", value: "50+" },
      { label: "Platform", value: "Android (iOS Soon)" },
      { label: "Blood Groups", value: "All Types" },
      { label: "Doctors Network", value: "1000+" },
    ],
    features: [
      {
        title: "10-Minute Medicine Delivery",
        description:
          "Emergency and regular medicines delivered to your doorstep in just 10 minutes through our hyperlocal pharmacy network.",
      },
      {
        title: "Doctor Appointments",
        description:
          "Book consultations with verified doctors across 20+ specializations. See exact appointment times — no more waiting rooms.",
      },
      {
        title: "Lab Tests at Home",
        description:
          "Schedule blood tests, urine tests, imaging, and wellness packages. Certified phlebotomists collect samples — results delivered digitally.",
      },
      {
        title: "Blood SOS",
        description:
          "Urgent blood need? Our real-time donor locator finds compatible donors within 5km radius. Same blood group, immediate response.",
      },
    ],
    techDetails: [
      {
        title: "Real-Time GPS Tracking",
        description:
          "Live tracking of delivery partners with optimized routing algorithms for fastest delivery times.",
      },
      {
        title: "AI-Powered Matching",
        description:
          "Smart matching system connects patients with nearest available doctors, labs, and blood donors.",
      },
      {
        title: "Encrypted Health Records",
        description:
          "All medical data is end-to-end encrypted, compliant with Indian healthcare data protection regulations.",
      },
    ],
    useCases: [
      {
        title: "Emergency Medicine",
        description:
          "Midnight fever? Need emergency medication? Get it delivered in 10 minutes, 24/7.",
      },
      {
        title: "Chronic Care",
        description:
          "Schedule monthly consultations and medicine refills automatically. Never miss a dose.",
      },
      {
        title: "Rural Healthcare",
        description:
          "Connecting rural India with specialist doctors through telemedicine and home sample collection.",
      },
    ],
    status: "Live on Play Store",
    color: "var(--gold)",
  },
  {
    id: "ai-plant-carer",
    name: "AI Plant Carer",
    tagline: "Nature, optimized by AI",
    price: "$45",
    tag: "COMING SOON",
    tagColor: "var(--plant-green)",
    tagBorder: "var(--plant-green-muted)",
    year: "2026",
    heroImage: "/images/hero-plantcarer.jpg",
    productImage: "/images/plant-carer-device.jpg",
    description:
      "A compact AI-powered device that monitors and nurtures up to 20 plants or 20,000 crops. Analyzes plant hormones, delivers precise nutrients, water, and calibrated sunlight.",
    longDescription:
      "The AI Plant Carer is a breakthrough in smart agriculture. This compact $45 device uses advanced sensors and AI algorithms to monitor the health of up to 20 home plants or 20,000 commercial crops. It analyzes plant hormones through the soil, automatically delivers the precise amount of nutrients and water each plant needs, and uses calibrated LED light to simulate optimal sunlight conditions. During testing, it successfully rescued a dying plant back to full health within 72 hours.",
    specs: [
      { label: "Plants Supported", value: "20 (Home) / 20,000 (Farm)" },
      { label: "Price", value: "$45" },
      { label: "Hormone Analysis", value: "Real-time" },
      { label: "Water Delivery", value: "Precision Drip" },
      { label: "Light Source", value: "Calibrated LED Array" },
      { label: "Connectivity", value: "WiFi + Bluetooth" },
    ],
    features: [
      {
        title: "Hormone Analysis",
        description:
          "Advanced soil sensors detect plant hormone levels, stress indicators, and nutrient deficiencies in real-time.",
      },
      {
        title: "Precision Nutrient Delivery",
        description:
          "AI-calibrated nutrient dosing system delivers exactly what each plant needs, when it needs it.",
      },
      {
        title: "Smart Watering",
        description:
          "Automated drip irrigation with moisture sensors prevents overwatering and underwatering.",
      },
      {
        title: "Calibrated Sunlight",
        description:
          "Full-spectrum LED array mimics natural sunlight patterns, optimized for each plant species.",
      },
    ],
    techDetails: [
      {
        title: "Multi-Sensor Array",
        description:
          "Combines pH, NPK, moisture, light, and temperature sensors for complete plant health monitoring.",
      },
      {
        title: "Machine Learning Engine",
        description:
          "On-device AI processes sensor data and learns each plant's unique growth patterns and needs.",
      },
      {
        title: "Solar + Battery Power",
        description:
          "Integrated solar panel with 30-day battery backup ensures uninterrupted operation off-grid.",
      },
    ],
    useCases: [
      {
        title: "Home Gardening",
        description:
          "Keep your balcony garden thriving effortlessly. Perfect for urban plant parents with busy schedules.",
      },
      {
        title: "Commercial Farming",
        description:
          "Scale to 20,000 crops with mesh networking. Deploy across acres for AI-optimized agriculture.",
      },
      {
        title: "Drought Recovery",
        description:
          "Proven to rescue dying plants. Deploy in drought-affected regions to restore crop health.",
      },
    ],
    status: "Coming Soon — 2026",
    color: "var(--plant-green)",
  },
  {
    id: "neurolink",
    name: "NeuroLink Band",
    tagline: "Your mind, amplified",
    price: "$199",
    tag: "PROTOTYPE",
    tagColor: "var(--gold)",
    tagBorder: "var(--gold-muted)",
    year: "2026",
    heroImage: "/images/hero-neurolink.jpg",
    productImage: "/images/neurolink.jpg",
    description:
      "A non-invasive brain-computer interface wearable that enhances cognitive focus, reduces stress through neural feedback, and enables thought-controlled device interaction.",
    longDescription:
      "The NeuroLink Band is the first consumer-grade brain-computer interface that actually works. This sleek wearable uses 16-channel EEG sensors combined with our proprietary signal processing algorithms to read your brain activity in real-time. It enhances focus during work, reduces stress through biofeedback training, and enables basic thought-controlled interactions with your smart home devices. With 8-hour battery life and medical-grade sensor accuracy, it's the future of human-computer interaction.",
    specs: [
      { label: "Channels", value: "16 EEG Sensors" },
      { label: "Battery Life", value: "8 Hours" },
      { label: "Sensor Grade", value: "Medical" },
      { label: "Price", value: "$199" },
      { label: "Weight", value: "45g" },
      { label: "Connectivity", value: "Bluetooth 5.3 + WiFi" },
    ],
    features: [
      {
        title: "Focus Enhancement",
        description:
          "Real-time neurofeedback helps you enter and maintain deep focus states. Boost productivity by up to 40%.",
      },
      {
        title: "Stress Reduction",
        description:
          "Guided neural feedback sessions train your brain to naturally reduce stress and anxiety levels.",
      },
      {
        title: "Thought Control",
        description:
          "Control smart home devices, answer calls, and trigger actions with specific thought patterns.",
      },
      {
        title: "Sleep Optimization",
        description:
          "Analyze sleep brainwave patterns and get personalized recommendations for better rest.",
      },
    ],
    techDetails: [
      {
        title: "Dry Electrode EEG",
        description:
          "Proprietary dry electrode technology eliminates the need for conductive gel while maintaining clinical-grade signal quality.",
      },
      {
        title: "Neural Signal Processing",
        description:
          "Custom DSP chip processes 16 channels of neural data at 1000Hz with real-time artifact rejection.",
      },
      {
        title: "Adaptive AI Training",
        description:
          "Machine learning models adapt to your unique brainwave patterns over 2 weeks of calibration.",
      },
    ],
    useCases: [
      {
        title: "Deep Work",
        description:
          "Programmers, writers, and researchers maintain peak focus for extended creative sessions.",
      },
      {
        title: "Mental Wellness",
        description:
          "Daily 10-minute neurofeedback sessions reduce anxiety and improve overall mental wellbeing.",
      },
      {
        title: "Accessibility",
        description:
          "Enable device control for individuals with motor disabilities through thought commands.",
      },
    ],
    status: "Prototype Phase — 2026",
    color: "var(--gold)",
  },
  {
    id: "aquagen",
    name: "AquaGen Tower",
    tagline: "Water from thin air",
    price: "$299",
    tag: "R&D PHASE",
    tagColor: "#6ec8d8",
    tagBorder: "#4a8a96",
    year: "2027",
    heroImage: "/images/hero-aquagen.jpg",
    productImage: "/images/water-harvester.jpg",
    description:
      "Atmospheric water harvester that produces 50 liters of pure drinking water per day from ambient air. AI-powered humidity optimization with solar integration.",
    longDescription:
      "The AquaGen Tower solves water scarcity using cutting-edge atmospheric water generation technology. This sleek tower pulls moisture from the air and converts it into 50 liters of pure, mineral-balanced drinking water every day — even in low-humidity conditions. AI continuously optimizes the harvesting process based on real-time weather data, while integrated solar panels ensure the unit operates entirely off-grid. Designed specifically for drought-prone regions and areas without reliable water infrastructure.",
    specs: [
      { label: "Daily Output", value: "50 Liters" },
      { label: "Purity", value: "99.9%" },
      { label: "Power", value: "Solar Integrated" },
      { label: "Price", value: "$299" },
      { label: "Mineral Balance", value: "AI-Optimized" },
      { label: "Operating Range", value: "15-95% Humidity" },
    ],
    features: [
      {
        title: "Atmospheric Harvesting",
        description:
          "Advanced condensation technology extracts water vapor from air efficiently, even in arid climates.",
      },
      {
        title: "Solar Integration",
        description:
          "Built-in solar panels and battery storage enable completely off-grid, sustainable operation.",
      },
      {
        title: "AI Humidity Optimization",
        description:
          "Smart algorithms adjust operation parameters based on real-time humidity and weather forecasts.",
      },
      {
        title: "Mineral Enrichment",
        description:
          "AI-balanced mineral cartridge adds essential minerals for optimal taste and health benefits.",
      },
    ],
    techDetails: [
      {
        title: "Peltier Condensation Array",
        description:
          "Proprietary thermoelectric cooling system achieves maximum condensation efficiency with minimal energy.",
      },
      {
        title: "6-Stage Filtration",
        description:
          "Multi-layer purification including UV-C, activated carbon, reverse osmosis, and mineral balancing.",
      },
      {
        title: "Weather Prediction AI",
        description:
          "Integrates local weather forecasts to pre-optimize harvesting schedules for maximum yield.",
      },
    ],
    useCases: [
      {
        title: "Drought Regions",
        description:
          "Deploy in water-scarce areas to provide reliable clean drinking water independent of rainfall.",
      },
      {
        title: "Off-Grid Living",
        description:
          "Perfect for remote homes, farms, and communities without access to municipal water supply.",
      },
      {
        title: "Disaster Relief",
        description:
          "Rapid deployment in flood and drought disaster zones where water infrastructure is compromised.",
      },
    ],
    status: "R&D Phase — 2027",
    color: "#6ec8d8",
  },
  {
    id: "biosync",
    name: "BioSync Chip",
    tagline: "Health you can feel",
    price: "$99",
    tag: "CLINICAL TRIALS",
    tagColor: "#d86ec8",
    tagBorder: "#964a8a",
    year: "2027",
    heroImage: "/images/hero-biosync.jpg",
    productImage: "/images/biosync.jpg",
    description:
      "A subdermal micro-chip for continuous real-time health monitoring — glucose, hydration, vitals, and early disease markers. Painless implant with 5-year lifespan.",
    longDescription:
      "The BioSync Chip is a revolution in preventive healthcare. This rice-grain-sized microchip is painlessly implanted under the skin and continuously monitors 14 vital health parameters — glucose levels, hydration, heart rate, blood oxygen, body temperature, and early markers for 50+ diseases. Data syncs seamlessly with the FlashMed app, and the AI health assistant alerts you to anomalies before symptoms appear. With a 5-year battery life and biocompatible materials, it's set-and-forget health monitoring.",
    specs: [
      { label: "Lifespan", value: "5 Years" },
      { label: "Vitals Monitored", value: "14 Parameters" },
      { label: "Implantation", value: "Painless (No Surgery)" },
      { label: "Price", value: "$99" },
      { label: "Sync", value: "FlashMed App" },
      { label: "Material", value: "Biocompatible Polymer" },
    ],
    features: [
      {
        title: "Continuous Glucose Monitoring",
        description:
          "Real-time blood glucose tracking without finger pricks. Essential for diabetics and fitness enthusiasts.",
      },
      {
        title: "Hydration Tracking",
        description:
          "Monitors cellular hydration levels and alerts you when dehydration is detected before you feel thirsty.",
      },
      {
        title: "Early Disease Detection",
        description:
          "AI analyzes biomarker trends to detect early signs of 50+ conditions before symptoms appear.",
      },
      {
        title: "FlashMed Integration",
        description:
          "Seamlessly connects with FlashMed for automatic doctor alerts and emergency response triggers.",
      },
    ],
    techDetails: [
      {
        title: "Multi-Biosensor Array",
        description:
          "Tiny on-chip sensors detect glucose, lactate, cortisol, electrolytes, and inflammatory markers from interstitial fluid.",
      },
      {
        title: "Energy Harvesting",
        description:
          "Piezoelectric energy harvesting from body movement eliminates the need for charging or battery replacement.",
      },
      {
        title: "NFC Communication",
        description:
          "Low-power NFC transmits encrypted health data to your smartphone with a simple tap gesture.",
      },
    ],
    useCases: [
      {
        title: "Diabetes Management",
        description:
          "Continuous glucose monitoring eliminates daily finger pricks and provides real-time insulin dosing guidance.",
      },
      {
        title: "Athlete Optimization",
        description:
          "Track hydration, recovery markers, and performance biomarkers for data-driven training optimization.",
      },
      {
        title: "Elderly Care",
        description:
          "Remote monitoring of elderly family members with automatic alerts for falls, dehydration, or vital anomalies.",
      },
    ],
    status: "Clinical Trials — 2027",
    color: "#d86ec8",
  },
  {
    id: "flashgrid",
    name: "FlashGrid Drones",
    tagline: "The sky, connected",
    price: "Custom",
    tag: "PARTNER PROGRAM",
    tagColor: "var(--gold)",
    tagBorder: "var(--gold-muted)",
    year: "2028",
    heroImage: "/images/hero-flashgrid.jpg",
    productImage: "/images/drone-grid.jpg",
    description:
      "Autonomous hexagonal drone mesh network for ultra-fast last-mile delivery, emergency supply drops, and urban surveillance. Swarm intelligence enables 100+ drones to operate collision-free.",
    longDescription:
      "FlashGrid is a revolutionary autonomous drone delivery network. Our hexagonal drones use swarm intelligence to communicate with each other in real-time, enabling 100+ drones to share the same airspace without collisions. The system handles ultra-fast last-mile delivery, emergency medical supply drops to remote areas, and urban surveillance for smart cities. Each drone has a 10km range, 5kg payload capacity, and can operate in rain and moderate wind conditions.",
    specs: [
      { label: "Swarm AI", value: "100+ Drones" },
      { label: "Range", value: "10 KM" },
      { label: "Payload", value: "5 KG" },
      { label: "Pricing", value: "Custom Enterprise" },
      { label: "Weather", value: "Rain + Wind Resistant" },
      { label: "Navigation", value: "RTK GPS + LiDAR" },
    ],
    features: [
      {
        title: "Swarm Intelligence",
        description:
          "Drones communicate and coordinate autonomously, creating dynamic flight paths that avoid collisions in real-time.",
      },
      {
        title: "Emergency Delivery",
        description:
          "Priority routing for medical supplies, blood, and emergency equipment with 10-minute delivery guarantee.",
      },
      {
        title: "Smart City Integration",
        description:
          "Integrates with urban infrastructure for surveillance, traffic monitoring, and pollution sensing.",
      },
      {
        title: "Auto-Docking Network",
        description:
          "Self-charging docking stations across the city enable continuous 24/7 operation without human intervention.",
      },
    ],
    techDetails: [
      {
        title: "Mesh Communication Protocol",
        description:
          "Proprietary low-latency mesh network allows drones to share position, velocity, and intent 100 times per second.",
      },
      {
        title: "Predictive Collision Avoidance",
        description:
          "ML models predict potential conflicts 3 seconds ahead and negotiate alternate paths autonomously.",
      },
      {
        title: "Modular Payload System",
        description:
          "Hot-swappable payload modules for delivery, surveillance cameras, sensors, and emergency equipment.",
      },
    ],
    useCases: [
      {
        title: "Medical Delivery",
        description:
          "Deliver medicines, blood samples, and organs between hospitals with temperature-controlled payload modules.",
      },
      {
        title: "E-Commerce Logistics",
        description:
          "Partner with e-commerce platforms for 10-minute last-mile delivery in urban areas.",
      },
      {
        title: "Disaster Response",
        description:
          "Rapid deployment of emergency supplies, communication equipment, and search sensors in disaster zones.",
      },
    ],
    status: "Partner Program — 2028",
    color: "var(--gold)",
  },
  {
    id: "solarskin",
    name: "SolarSkin Spray",
    tagline: "Every surface, a power plant",
    price: "$149",
    tag: "PATENT PENDING",
    tagColor: "#d8c86e",
    tagBorder: "#968a4a",
    year: "2028",
    heroImage: "/images/hero-solarskin.jpg",
    productImage: "/images/solar-skin.jpg",
    description:
      "Nano-particle spray coating that turns any surface into a high-efficiency solar panel. 22% conversion efficiency on walls, vehicles, and rooftops. One application lasts 10 years.",
    longDescription:
      "SolarSkin Spray transforms any surface into a high-efficiency solar energy generator. Using proprietary nano-particle photovoltaic technology, a single spray application achieves 22% energy conversion efficiency — comparable to traditional solar panels — on any surface including walls, vehicles, rooftops, and even curved structures. The coating is transparent, self-cleaning, and lasts 10 years with a single application. One can covers approximately 10 square meters and can power a small home's essential appliances.",
    specs: [
      { label: "Efficiency", value: "22%" },
      { label: "Lifespan", value: "10 Years" },
      { label: "Application", value: "Any Surface" },
      { label: "Price", value: "$149" },
      { label: "Coverage", value: "10 sq meters" },
      { label: "Appearance", value: "Transparent" },
    ],
    features: [
      {
        title: "Any Surface Application",
        description:
          "Spray on walls, roofs, vehicles, windows, and curved surfaces. Adheres to concrete, metal, glass, and plastic.",
      },
      {
        title: "22% Efficiency",
        description:
          "Matches traditional solar panel efficiency while being invisible and applied to any shape or surface.",
      },
      {
        title: "Self-Cleaning Coating",
        description:
          "Hydrophobic nano-layer repels dust and water, maintaining peak efficiency without maintenance.",
      },
      {
        title: "Transparent Finish",
        description:
          "Virtually invisible on most surfaces — no aesthetic compromise for buildings or vehicles.",
      },
    ],
    techDetails: [
      {
        title: "Perovskite Nano-Particles",
        description:
          "Next-generation perovskite photovoltaic particles suspended in a durable polymer binder matrix.",
      },
      {
        title: "Conductive Grid Network",
        description:
          "Self-assembling gold nano-wire mesh collects and routes electricity from the sprayed surface.",
      },
      {
        title: "Weatherproof Encapsulation",
        description:
          "UV-resistant top layer protects the photovoltaic layer from rain, heat, and physical wear for 10 years.",
      },
    ],
    useCases: [
      {
        title: "Building Retrofit",
        description:
          "Convert existing building facades and rooftops into solar generators without structural modifications.",
      },
      {
        title: "Electric Vehicles",
        description:
          "Spray on car roofs and hoods to extend EV range by up to 15% through continuous charging.",
      },
      {
        title: "Off-Grid Power",
        description:
          "Enable solar power in remote areas without access to traditional solar panel installation services.",
      },
    ],
    status: "Patent Pending — 2028",
    color: "#d8c86e",
  },
  {
    id: "flashcompanion",
    name: "FlashCompanion",
    tagline: "A friend for life",
    price: "$2,499",
    tag: "CONCEPT PHASE",
    tagColor: "var(--gold-muted)",
    tagBorder: "var(--surface-light)",
    year: "2029",
    heroImage: "/images/hero-flashcompanion.jpg",
    productImage: "/images/ai-companion.jpg",
    description:
      "A humanoid AI companion robot for elderly care, child assistance, and home management. Natural language understanding, emotional intelligence, and physical dexterity.",
    longDescription:
          "FlashCompanion is the culmination of a decade of AI and robotics research. This humanoid robot combines advanced natural language understanding, genuine emotional intelligence, and remarkable physical dexterity to assist with daily life. It provides companionship for the elderly, tutoring for children, and manages household tasks from cooking to cleaning. With human-like movement, expressive LED face, and the ability to understand context and emotion, FlashCompanion isn't just a robot — it's a member of the family.",
    specs: [
      { label: "Form Factor", value: "Humanoid (5'6\")" },
      { label: "AI Engine", value: "Emotional + Contextual" },
      { label: "Battery Life", value: "12 Hours" },
      { label: "Price", value: "$2,499" },
      { label: "Skills", value: "100+ Household Tasks" },
      { label: "Languages", value: "25+ Languages" },
    ],
    features: [
      {
        title: "Emotional Intelligence",
        description:
          "Recognizes and responds to human emotions through voice tone, facial expression, and body language analysis.",
      },
      {
        title: "Elderly Care",
        description:
          "Medication reminders, fall detection, emergency response, and meaningful conversation to combat loneliness.",
      },
      {
        title: "Child Development",
        description:
          "Personalized tutoring, interactive learning games, and safe supervision for children of all ages.",
      },
      {
        title: "Home Management",
        description:
          "Cooking, cleaning, organizing, and maintaining the home autonomously with human-like dexterity.",
      },
    ],
    techDetails: [
      {
        title: "Bipedal Locomotion",
        description:
          "Advanced servo-motor system with dynamic balance algorithms enables natural walking on any surface.",
      },
      {
        title: "Multi-Modal AI Brain",
        description:
          "Integrates vision, hearing, touch, and proprioception into a unified world model for intelligent decision-making.",
      },
      {
        title: "Haptic Dexterity Hands",
        description:
          "5-fingered hands with pressure-sensitive fingertips can handle delicate objects from eggs to glassware.",
      },
    ],
    useCases: [
      {
        title: "Senior Living",
        description:
          "Independent living support for elderly individuals with companionship, safety monitoring, and daily assistance.",
      },
      {
        title: "Working Families",
        description:
          "Helps busy parents with childcare, homework assistance, and household chores while they're at work.",
      },
      {
        title: "Special Needs Support",
        description:
          "Personalized care and assistance for individuals with disabilities, autism, or mobility limitations.",
      },
    ],
    status: "Concept Phase — 2029",
    color: "var(--gold-muted)",
  },
];

export function getProductById(id: string): Product | undefined {
  return products.find((p) => p.id === id);
}

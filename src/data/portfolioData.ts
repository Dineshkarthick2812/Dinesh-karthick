export type AccentColor = "cyan" | "blue" | "purple";

export interface ProjectItem {
  id: string;
  code: string;
  title: string;
  subtitle: string;
  year: string;
  category: string;
  accent: AccentColor;
  shortDescription: string;
  fullDescription: string;
  technologies: string[];
  /** Editable placeholder: replace with your actual GitHub repository URL */
  githubUrl: string;
  /** Optional live demo or Tinkercad/Wokwi link */
  demoUrl?: string;
  architectureSteps: string[];
  engineeringHighlights: string[];
  hardwareSpecs: { label: string; value: string }[];
  previewType: "smart-lock" | "rc-vehicle" | "waste-segregation";
}

export interface SkillItem {
  name: string;
  category: "Embedded & Hardware" | "Protocols & IoT" | "Software & Tools" | "Cloud & Simulation";
  focus: string;
  detail: string;
  accent: AccentColor;
  iconKey:
    | "python"
    | "arduino"
    | "esp32"
    | "embedded"
    | "iot"
    | "sensors"
    | "protocols"
    | "kicad"
    | "matlab"
    | "flask"
    | "aws"
    | "git"
    | "vlsi";
}

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  location: string;
  type: string;
  period: string;
  accent: AccentColor;
  summary: string;
  highlights: string[];
  tags: string[];
}

export interface CertificateItem {
  id: string;
  title: string;
  issuer: string;
  category: "Cloud & Innovation" | "Competitions & Leadership" | "Industrial Training" | "Technical Workshops";
  year: string;
  credentialId: string;
  accent: AccentColor;
  summary: string;
  skillsValidated: string[];
  /**
   * Optional path to a real scanned certificate image in /public/certificates/...
   * When omitted, the interactive gallery renders a crisp high-resolution vector credential preview.
   */
  imageUrl?: string;
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  location: string;
  period: string;
  status: string;
  focus: string[];
  accent: AccentColor;
}

export const PROFILE = {
  name: "Dinesh Karthick D",
  initials: "DK",
  tagline: "Engineering Intelligence. Connecting Technology. Building the Future.",
  roles: [
    "Electronics and Communication Engineer",
    "Aspiring Embedded Systems Engineer",
    "IoT Enthusiast",
    "E-Mobility Learner",
  ],
  location: "Hosur, Tamil Nadu, India",
  email: "dineshkarthick2812@gmail.com",
  phone: "+91 94883 32457",
  linkedinUrl: "https://www.linkedin.com/in/dinesh-karthick-d-61343b296",
  githubUrl: "https://github.com/Dineshkarthick2812",
  /** EDITABLE PLACEHOLDER: Optional Formspree endpoint (e.g. https://formspree.io/f/your-id) */
  formspreeEndpoint: "",
  resumePath: `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/Dinesh_Karthick_D_Resume.pdf`,
  aboutHeadline:
    "Bridging silicon-level hardware, intelligent telemetry, and next-generation mobility systems.",
  aboutParagraphs: [
    "I am a final-year B.E. Electronics and Communication Engineering student at Er. Perumal Manimekalai College of Engineering, Hosur (2023 – Expected 2027), driven by a deep curiosity for how hardware intelligence shapes the physical world.",
    "My engineering journey combines academic hardware design with real-world shop-floor and lab exposure across automotive manufacturing, electrical control panels, VLSI digital simulation, and E-Mobility systems. From interfacing sensors and microcontrollers to designing basic PCBs and cloud-connected IoT workflows, I focus on building reliable, practical systems.",
    "I am actively seeking an internship or entry-level engineering opportunity in Embedded Systems, IoT Hardware, Robotics, or E-Mobility where I can contribute immediately and keep learning from experienced engineering teams.",
  ],
  softSkills: [
    "Communication",
    "Teamwork",
    "Problem Solving",
    "Adaptability",
    "Quick Learner",
    "Time Management",
  ],
  languages: [
    { name: "Tamil", level: "Native" },
    { name: "English", level: "Fluent" },
    { name: "Telugu", level: "Conversational" },
  ],
};

export const SKILLS: SkillItem[] = [
  {
    name: "Embedded Systems",
    category: "Embedded & Hardware",
    focus: "Microcontroller Architecture",
    detail: "Firmware bring-up, GPIO interrupts, PWM motor control, and hardware-software co-design.",
    accent: "cyan",
    iconKey: "embedded",
  },
  {
    name: "Arduino",
    category: "Embedded & Hardware",
    focus: "Rapid Hardware Prototyping",
    detail: "Arduino Uno & Arduino IDE system integration with drivers, relays, and serial telemetry.",
    accent: "blue",
    iconKey: "arduino",
  },
  {
    name: "ESP32",
    category: "Embedded & Hardware",
    focus: "Connected Dual-Core MCU",
    detail: "Wi-Fi & BLE edge nodes, low-power telemetry capture, and real-time cloud synchronization.",
    accent: "cyan",
    iconKey: "esp32",
  },
  {
    name: "Sensors & Instrumentation",
    category: "Embedded & Hardware",
    focus: "Signal Acquisition",
    detail: "Interfacing IR, ultrasonic/proximity, moisture, and RFID modules with noise-aware conditioning.",
    accent: "purple",
    iconKey: "sensors",
  },
  {
    name: "IoT Systems",
    category: "Protocols & IoT",
    focus: "Edge-to-Cloud Telemetry",
    detail: "Remote monitoring, real-time alert pipelines, and Blynk IoT dashboard control interfaces.",
    accent: "cyan",
    iconKey: "iot",
  },
  {
    name: "UART, SPI & I2C",
    category: "Protocols & IoT",
    focus: "Serial Bus Communication",
    detail: "Deterministic MCU-to-peripheral data exchange for RF modules, displays, and sensor arrays.",
    accent: "blue",
    iconKey: "protocols",
  },
  {
    name: "Python",
    category: "Software & Tools",
    focus: "Scripting & Automation",
    detail: "Data processing, serial diagnostics, backend APIs, and foundational automation workflows.",
    accent: "blue",
    iconKey: "python",
  },
  {
    name: "Flask",
    category: "Software & Tools",
    focus: "Lightweight Web Telemetry",
    detail: "REST endpoints and local/cloud telemetry dashboards for sensor & device monitoring.",
    accent: "purple",
    iconKey: "flask",
  },
  {
    name: "KiCad – Basic",
    category: "Embedded & Hardware",
    focus: "Schematic & PCB Layout",
    detail: "Schematic capture, component footprint assignment, and entry-level two-layer PCB routing.",
    accent: "cyan",
    iconKey: "kicad",
  },
  {
    name: "MATLAB",
    category: "Cloud & Simulation",
    focus: "Signal & System Modeling",
    detail: "Waveform analysis, engineering computation, and control/communication system modeling.",
    accent: "purple",
    iconKey: "matlab",
  },
  {
    name: "AWS Cloud Fundamentals",
    category: "Cloud & Simulation",
    focus: "Cloud Architecture Basics",
    detail: "Core AWS compute, storage, IAM, and cloud essentials validated through AWS Credly training.",
    accent: "blue",
    iconKey: "aws",
  },
  {
    name: "Git & GitHub",
    category: "Software & Tools",
    focus: "Version Control",
    detail: "Branching, clean commit history, collaborative documentation, and open-source project hosting.",
    accent: "cyan",
    iconKey: "git",
  },
  {
    name: "Digital Electronics & VHDL",
    category: "Cloud & Simulation",
    focus: "Combinational & Sequential Logic",
    detail: "VHDL circuit modeling, simulation, Tinkercad verification, and foundational C programming.",
    accent: "purple",
    iconKey: "vlsi",
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "rfid-smart-lock",
    code: "PRJ-01 // ACCESS TELEMETRY",
    title: "IoT-Enabled RFID-Based Smart Lock and Access Control System",
    subtitle: "Secure contactless authentication with real-time Blynk cloud monitoring",
    year: "2026",
    category: "IoT & Embedded Security",
    accent: "cyan",
    shortDescription:
      "Designed an RFID-authenticated smart lock integrated with IoT cloud telemetry via Blynk for remote access control, live entry logging, and unauthorized attempt alerts.",
    fullDescription:
      "Built an end-to-end embedded access control prototype combining contactless RFID tag verification with IoT connectivity through the Blynk platform. The controller validates tag UIDs against authorized credentials, actuates the locking mechanism, and streams lock/unlock events to a mobile dashboard for remote visibility and override control.",
    technologies: ["RFID (MFRC522 / SPI)", "Microcontroller", "Blynk IoT", "Relay Actuator", "Embedded C/C++", "UART/SPI"],
    githubUrl: "https://github.com/Dineshkarthick2812?tab=repositories",
    architectureSteps: [
      "RFID Reader scans 13.56 MHz passive tag via SPI bus",
      "Microcontroller validates UID hash against authorized local registry",
      "Relay driver energizes solenoid lock on match & logs timestamp",
      "Wi-Fi telemetry pushes access state & alerts to Blynk Cloud app",
    ],
    engineeringHighlights: [
      "Deterministic tag-read debounce and buzzer/LED status feedback for immediate user clarity.",
      "Remote lock/unlock capability and real-time event telemetry via the Blynk mobile interface.",
      "Fail-safe power and relay isolation design separating logic voltage from actuator load.",
    ],
    hardwareSpecs: [
      { label: "Authentication", value: "13.56 MHz RFID Tag" },
      { label: "Bus Interface", value: "SPI + Serial Telemetry" },
      { label: "Cloud Platform", value: "Blynk IoT Dashboard" },
      { label: "Actuation", value: "Opto-isolated Relay Stage" },
    ],
    previewType: "smart-lock",
  },
  {
    id: "bluetooth-robotic-vehicle",
    code: "PRJ-02 // WIRELESS MOBILITY",
    title: "Bluetooth-Controlled Wireless Robotic Vehicle",
    subtitle: "Arduino Uno & HC-05 mobile-commanded dual-drive embedded rover",
    year: "2026",
    category: "Robotics & Motor Control",
    accent: "blue",
    shortDescription:
      "Engineered a wireless robotic vehicle using Arduino Uno, HC-05 Bluetooth transceiver, and L298N H-bridge motor driver for responsive mobile-controlled navigation.",
    fullDescription:
      "Implemented a real-time wireless robotic chassis controlled over UART serial Bluetooth commands from a smartphone controller. The Arduino Uno parses directional packets received by the HC-05 module and modulates dual-channel H-bridge outputs on the L298N motor driver for smooth forward, reverse, pivot, and stop maneuvers.",
    technologies: ["Arduino Uno", "HC-05 Bluetooth", "L298N Motor Driver", "UART Serial", "DC Geared Motors", "Embedded C"],
    githubUrl: "https://github.com/Dineshkarthick2812?tab=repositories",
    architectureSteps: [
      "Mobile controller transmits directional command bytes over SPP Bluetooth",
      "HC-05 module receives RF packets and forwards them over UART RX/TX",
      "Arduino Uno decodes command frames and updates PWM + direction pins",
      "L298N dual H-bridge drives left & right DC motors with differential steering",
    ],
    engineeringHighlights: [
      "Low-latency UART command parser with automatic stop failsafe on signal timeout.",
      "Separate motor power rail architecture protecting microcontroller logic stability.",
      "Modular chassis layout ready for ultrasonic obstacle avoidance or telemetry expansion.",
    ],
    hardwareSpecs: [
      { label: "Controller", value: "Arduino Uno (ATmega328P)" },
      { label: "Wireless Link", value: "HC-05 Bluetooth 2.0 SPP" },
      { label: "Power Stage", value: "L298N Dual H-Bridge" },
      { label: "Control Bus", value: "UART 9600 bps + PWM" },
    ],
    previewType: "rc-vehicle",
  },
  {
    id: "ai-waste-segregation",
    code: "PRJ-03 // SMART CLASSIFICATION",
    title: "AI-Based Automated Waste Segregation and Monitoring System",
    subtitle: "Multi-sensor waste classification with real-time IoT fill-level telemetry",
    year: "2026",
    category: "Smart Sensors & IoT",
    accent: "purple",
    shortDescription:
      "Developed an automated waste segregation prototype combining IR, proximity, and moisture sensors with microcontroller decision logic and IoT monitoring—built for AI-assisted classification.",
    fullDescription:
      "Created an intelligent waste sorting and bin-monitoring system that detects incoming items via IR sensors, differentiates metallic, wet, and dry waste streams using inductive proximity and moisture sensing, actuates sorting chutes, and reports bin status over IoT. Structured with a modular Python/Flask-ready telemetry pipeline for AI vision-assisted waste classification.",
    technologies: ["IR Sensor", "Proximity Sensor", "Moisture Sensor", "Microcontroller", "IoT Telemetry", "Python / AI Pipeline"],
    githubUrl: "https://github.com/Dineshkarthick2812?tab=repositories",
    architectureSteps: [
      "IR presence sensor triggers sampling sequence upon waste drop detection",
      "Inductive proximity & capacitive moisture sensors capture material signature",
      "Microcontroller classifies dry, wet, or metallic stream & routes servo diverter",
      "IoT telemetry syncs bin fill-levels & category counts to monitoring dashboard",
    ],
    engineeringHighlights: [
      "Multi-sensor fusion pipeline combining optical, inductive, and moisture thresholds.",
      "Real-time IoT monitoring alerts municipalities before bin overflow occurs.",
      "Extensible architecture designed to pair hardware sensors with edge/Flask AI classification.",
    ],
    hardwareSpecs: [
      { label: "Sensor Array", value: "IR + Proximity + Moisture" },
      { label: "Sorting Classes", value: "Metallic / Wet / Dry" },
      { label: "Connectivity", value: "IoT Cloud Monitoring" },
      { label: "Analytics", value: "Python / Flask Extensible" },
    ],
    previewType: "waste-segregation",
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: "bajaj-best",
    role: "E-Mobility Trainee — Bajaj BEST Program",
    organization: "Bajaj Auto (BEST) at PES University",
    location: "Bengaluru, Karnataka",
    type: "E-Mobility Training Program",
    period: "Industrial Training",
    accent: "cyan",
    summary:
      "Completed specialized training under the Bajaj Engineering Skills Training (BEST) E-Mobility program at PES University, exploring electric vehicle architecture, powertrains, and embedded vehicle diagnostics.",
    highlights: [
      "Studied EV powertrain subsystems including traction motors, motor controllers, and battery management concepts.",
      "Explored automotive electrical architectures, sensor diagnostics, and energy efficiency fundamentals.",
      "Connected classroom electronics theory directly with modern electric two-wheeler and mobility engineering.",
    ],
    tags: ["E-Mobility", "EV Powertrain", "BMS Concepts", "PES University"],
  },
  {
    id: "inspire-ai-vlsi",
    role: "VLSI Intern",
    organization: "Inspire AI",
    location: "Bengaluru, Karnataka",
    type: "VLSI & Digital Design Internship",
    period: "Internship",
    accent: "purple",
    summary:
      "Designed, coded, and simulated combinational and sequential digital logic circuits using VHDL, reinforcing RTL-level hardware thinking.",
    highlights: [
      "Modeled combinational blocks (multiplexers, encoders, adders) and sequential circuits (flip-flops, counters, FSMs) in VHDL.",
      "Verified timing behavior and logic correctness through waveform simulation testbenches.",
      "Strengthened foundational digital electronics and hardware description discipline.",
    ],
    tags: ["VHDL", "Digital Electronics", "RTL Simulation", "Testbenches"],
  },
  {
    id: "ashok-leyland",
    role: "Manufacturing Intern",
    organization: "Ashok Leyland",
    location: "Hosur, Tamil Nadu",
    type: "Automotive Industrial Training",
    period: "Industrial Training",
    accent: "blue",
    summary:
      "Gained hands-on industrial exposure to heavy commercial vehicle manufacturing, precision assembly line workflows, and quality assurance.",
    highlights: [
      "Observed and assisted in automotive manufacturing and chassis assembly line operations.",
      "Worked around rear axle mounting, precision torquing procedures, and torque verification.",
      "Practiced industrial quality inspection standards and shop-floor safety protocols.",
    ],
    tags: ["Automotive Assembly", "Precision Torquing", "Quality Inspection", "Shop Floor"],
  },
  {
    id: "rnr-power",
    role: "Electrical Controls Intern",
    organization: "RNR Power Controls",
    location: "Hosur, Tamil Nadu",
    type: "Electrical & Power Systems Exposure",
    period: "Industrial Exposure",
    accent: "cyan",
    summary:
      "Acquired practical exposure to solar power systems, industrial electrical control panel manufacturing, wiring architecture, and functional testing.",
    highlights: [
      "Learned solar power integration workflows and industrial control panel architecture.",
      "Observed structured panel assembly, switchgear mounting, wire harnessing, and continuity testing.",
      "Bridged circuit schematic reading with physical industrial wiring and safety compliance.",
    ],
    tags: ["Control Panels", "Solar Power Systems", "Wiring & Harness", "Panel Testing"],
  },
  {
    id: "techno-science",
    role: "Manufacturing Intern",
    organization: "Techno Science",
    location: "Hosur, Tamil Nadu",
    type: "Precision Manufacturing Exposure",
    period: "Industrial Exposure",
    accent: "blue",
    summary:
      "Gained practical exposure to industrial moulding, die-casting processes, production machine operations, and dimensional quality control.",
    highlights: [
      "Observed high-precision moulding and die-casting production workflows for industrial enclosures and parts.",
      "Learned production line monitoring, machine operation safety, and batch quality checks.",
      "Developed practical appreciation for Design for Manufacturing (DFM) in hardware enclosures.",
    ],
    tags: ["Die-Casting", "Moulding", "Machine Operations", "Quality Control"],
  },
];

export const CERTIFICATES: CertificateItem[] = [
  {
    id: "aws-cloud-essentials",
    title: "AWS Cloud Essentials & Architecting Training Badges",
    issuer: "Amazon Web Services (AWS) / Credly",
    category: "Cloud & Innovation",
    year: "2025 – 2026",
    credentialId: "AWS-CREDLY-CLOUD-01",
    accent: "blue",
    summary:
      "Earned AWS Credly digital badges covering AWS Cloud Essentials and AWS Cloud Architecting fundamentals for connected IoT and cloud-backed engineering applications.",
    skillsValidated: ["AWS Core Services", "Cloud Architecture", "IAM & Security", "IoT Cloud Readiness"],
  },
  {
    id: "graduate-innovation-engineer",
    title: "Graduate Innovation Engineer Certification",
    issuer: "Innovation & Entrepreneurship Cell",
    category: "Cloud & Innovation",
    year: "2025",
    credentialId: "GIE-INNOV-2025",
    accent: "cyan",
    summary:
      "Recognized for structured engineering ideation, problem-to-prototype execution, and design thinking applied to hardware and IoT solutions.",
    skillsValidated: ["Design Thinking", "Rapid Prototyping", "Hardware Innovation", "System Validation"],
  },
  {
    id: "ideathon-second-prize",
    title: "Ideathon — Second Prize Winner",
    issuer: "Inter-Department / Collegiate Innovation Forum",
    category: "Competitions & Leadership",
    year: "2025",
    credentialId: "IDEATHON-2ND-PRIZE",
    accent: "purple",
    summary:
      "Awarded Second Prize in engineering Ideathon for pitching and demonstrating a sensor-driven embedded prototype addressing real-world automation challenges.",
    skillsValidated: ["Problem Solving", "Technical Pitching", "Prototype Architecture", "Team Execution"],
  },
  {
    id: "national-conference-coordinator",
    title: "National Level Conference — Student & Overall Coordinator",
    issuer: "Er. Perumal Manimekalai College of Engineering",
    category: "Competitions & Leadership",
    year: "2025",
    credentialId: "NLC-COORD-EPMCE",
    accent: "cyan",
    summary:
      "Served as Overall Coordinator for the National Level Conference and Student Coordinator for the Inter-College Symposium, leading technical schedules and cross-team operations.",
    skillsValidated: ["Leadership", "Event Operations", "Technical Coordination", "Cross-Team Communication"],
  },
  {
    id: "industrial-training-certs",
    title: "Industrial Training & Internship Certificates",
    issuer: "Bajaj BEST (PESU) • Ashok Leyland • RNR Power • Techno Science • Inspire AI",
    category: "Industrial Training",
    year: "2024 – 2026",
    credentialId: "IND-TRAIN-BUNDLE",
    accent: "blue",
    summary:
      "Verified completion of multi-domain industrial internships spanning E-Mobility, heavy automotive assembly, electrical control panels, manufacturing, and VLSI VHDL design.",
    skillsValidated: ["E-Mobility", "Automotive Assembly", "Control Panels", "VHDL Simulation"],
  },
  {
    id: "infosys-python-iot",
    title: "Python & Internet of Things Fundamentals",
    issuer: "Infosys Springboard",
    category: "Technical Workshops",
    year: "2025",
    credentialId: "INFY-PY-IOT-2025",
    accent: "cyan",
    summary:
      "Completed foundational certifications in Python programming and IoT architecture, connecting scripting fundamentals with sensor-to-cloud device networks.",
    skillsValidated: ["Python", "IoT Architecture", "Sensor Networks", "Data Handling"],
  },
  {
    id: "kicad-ecad-workshops",
    title: "PCB Design using KiCad & E-Cad Embedded Workshops",
    issuer: "Department of ECE Technical Workshops",
    category: "Technical Workshops",
    year: "2025",
    credentialId: "PCB-KICAD-ECAD",
    accent: "purple",
    summary:
      "Hands-on technical workshop certifications in schematic capture, basic two-layer PCB routing with KiCad, and E-Cad embedded systems integration.",
    skillsValidated: ["KiCad Schematic", "Basic PCB Layout", "E-Cad Tools", "Embedded Hardware"],
  },
  {
    id: "anthropic-ai-circuit-debug",
    title: "AI Fluency (Anthropic) & Circuit Debugging Competition",
    issuer: "Anthropic • Inter-College Technical Meet",
    category: "Technical Workshops",
    year: "2025 – 2026",
    credentialId: "AI-FLUENCY-DEBUG",
    accent: "blue",
    summary:
      "Completed AI Fluency: Framework & Foundations by Anthropic and participated in competitive Inter-College Circuit Debugging and C Programming Basics (Great Learning).",
    skillsValidated: ["AI Fluency", "Circuit Debugging", "C Programming", "Hardware Troubleshooting"],
  },
];

export const EDUCATION: EducationItem[] = [
  {
    id: "be-ece",
    degree: "B.E. Electronics and Communication Engineering",
    institution: "Er. Perumal Manimekalai College of Engineering",
    location: "Hosur, Tamil Nadu",
    period: "2023 – Present (Expected 2027)",
    status: "Final Year Undergraduate",
    focus: [
      "Embedded Systems & Microcontroller Interfacing",
      "Digital Electronics, VHDL & Circuit Design",
      "Wireless Communication Basics & IoT Protocols",
      "Overall Coordinator — National Level Conference & Symposium",
    ],
    accent: "cyan",
  },
  {
    id: "hsc-2023",
    degree: "Higher Secondary Education (HSC)",
    institution: "Govt. Higher Secondary School, Mullainagar",
    location: "Hosur, Tamil Nadu",
    period: "Passed Out: 2023",
    status: "Completed",
    focus: [
      "Mathematics, Physics, and Core Science Foundation",
      "Built early interest in electronics, computing, and engineering systems",
    ],
    accent: "blue",
  },
];

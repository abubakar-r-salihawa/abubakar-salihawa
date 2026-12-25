import { Project, Experience, Education, Certification, BlogPost } from '../types';

export interface Profile {
  name: string;
  brand: string;
  tagline: string;
  headline: string;
  subheadline: string;
  location: string;
  availability: string;
  email: string;
  phones: string[];
  whatsappUrl: string;
  githubUrl: string;
  linkedinUrl: string;
}

export interface StatItem {
  label: string;
  value: string;
  detail: string;
}

export interface ExpertisePillar {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  description: string;
  tags: string[];
  accent: 'cyan' | 'indigo' | 'emerald' | 'violet';
}

export interface TechnicalSkill {
  name: string;
  level: number;
  category: string;
}

export interface SkillsData {
  technical: TechnicalSkill[];
  stack: string[];
  soft: string[];
}

export const profile: Profile = {
  name: 'Abubakar Rabiu Salihawa',
  brand: 'ABUBAKAR SALIHAWA',
  tagline: 'Marine Engineer · Data Scientist · AI Builder',
  headline: 'Engineering intelligent systems from ocean telemetry to AI.',
  subheadline:
    'Marine Engineering graduate, Data Scientist, and AI Product Builder. Founder of SALNERA — crafting production ML pipelines, full-stack platforms, and industrial automation.',
  location: 'Katsina, Nigeria',
  availability: 'First-Class Marine Engineer · 9 Mo. Sea Service · Open to Roles & Studio Work',
  email: 'abubakarrabiusalihawa@gmail.com',
  phones: ['+234 806 170 0916', '+234 802 836 4909'],
  whatsappUrl: 'https://wa.me/2348061700916',
  githubUrl: 'https://github.com/abubakar-r-salihawa',
  linkedinUrl: 'https://www.linkedin.com/in/abubakar-rabiu-salihawa-540150324/'
};

export const stats: StatItem[] = [
  {
    label: 'Shipped Systems',
    value: '15+',
    detail: 'Production web apps, ML pipelines, FastAPI & marine tools'
  },
  {
    label: 'Verified Credentials',
    value: '32',
    detail: 'STCW Maritime, Tanker Ops, Duke Oil & Gas, IBM, Google & MS'
  },
  {
    label: 'Tanker Sea Service',
    value: '9 Mo.',
    detail: 'Engine Cadet aboard MT ST ILHAAM + First-Class B.Tech'
  },
  {
    label: 'Peak ML ROC-AUC',
    value: '0.966',
    detail: 'Zero-leakage SMOTE fraud detection & regression models'
  }
];

export const expertise: ExpertisePillar[] = [
  {
    id: 'ai-ml',
    index: '01',
    title: 'AI & Machine Learning',
    subtitle: 'Predictive Modeling · Anomaly Detection · Applied Research',
    description:
      'Designing leak-free ML pipelines, imbalanced classification ensembles, Bayesian quantum calibration priors, and spatial corridor risk prototypes tuned for noisy real-world telemetry.',
    tags: ['Scikit-learn', 'SMOTE', 'Bayesian Priors', 'NLP & GenAI', 'Model Evaluation'],
    accent: 'cyan'
  },
  {
    id: 'data-eng',
    index: '02',
    title: 'Data Engineering & Analytics',
    subtitle: 'ETL Pipelines · FinTech Engines · Statistical Auditing',
    description:
      'Transforming messy transactional ledgers and high-volume operational datasets into reconciled financial records, IQR-validated feature stores, and high-signal decision dashboards.',
    tags: ['Python', 'Pandas & NumPy', 'SQL / PostgreSQL', 'Reconciliation', 'EDA & Feature Eng'],
    accent: 'indigo'
  },
  {
    id: 'fullstack-fintech',
    index: '03',
    title: 'Full-Stack & FinTech Software',
    subtitle: 'Next.js Platforms · Supabase · Mobile-Ready Systems',
    description:
      'Shipping end-to-end web and cross-platform products from schema design to edge functions — powering circular waste logistics, digital commerce, and automated tax workflows.',
    tags: ['Next.js 15', 'React 19', 'TypeScript', 'Prisma', 'Supabase & Capacitor'],
    accent: 'emerald'
  },
  {
    id: 'marine-mechatronics',
    index: '04',
    title: 'Marine & Mechatronics Engineering',
    subtitle: 'Vessel Hydrostatics · PLC/HMI Controls · Embedded IoT',
    description:
      'Rooted in B.Tech Marine Domain engineering and STCW watchkeeping standards — building vessel tank sounding calculators, substation Delta HMI switchboards, and ESP32/Arduino robotics.',
    tags: ['Vessel Sounding', 'Delta HMI / PLC', 'STCW Safety', 'ESP32 / Arduino', 'PyQt'],
    accent: 'violet'
  }
];

export const projects: Project[] = [
  {
    id: 'ecocycle-solutions',
    title: 'EcoCycle Solutions',
    subtitle: 'Circular Waste Logistics & Verified Marketplace Platform',
    category: 'software',
    description:
      'Production full-stack waste recovery and circular marketplace connecting households, aggregators, and verified recyclers with real-time pickup routing and material tracking.',
    longDescription:
      'Built as a scalable circular-economy web platform using Next.js 15 App Router, React 19, Prisma ORM, and PostgreSQL. Supports multi-role operational flows (collectors, processing hubs, and marketplace buyers), verifiable pickup manifests, media proof uploads via Vercel Blob, and responsive spatial dashboards.',
    highlights: [
      'End-to-end Next.js 15 + React 19 full-stack architecture with server actions and typed Prisma queries',
      'PostgreSQL relational schema modeling waste streams, collection nodes, tonnage logs, and order settlements',
      'Vercel Blob integration for geo-tagged material verification and pickup inspection proofs'
    ],
    metrics: [
      { label: 'Architecture', value: 'Next.js 15' },
      { label: 'Database', value: 'PostgreSQL' },
      { label: 'Deployment', value: 'Live Prod' }
    ],
    technologies: ['Next.js 15', 'React 19', 'Prisma', 'PostgreSQL', 'Vercel Blob', 'Tailwind CSS'],
    visualType: 'ecocycle',
    accentColor: 'emerald',
    demoUrl: 'https://ecocylesolutions-web.vercel.app',
    featured: true,
    bentoSpan: 'wide',
    status: 'live',
    date: '2026-12'
  },
  {
    id: 'ai-guardian',
    title: 'AI Guardian',
    subtitle: 'Katsina–Funtua & Katsina–Zaria Corridor Safety Prototype',
    category: 'ai',
    description:
      'Corridor-aware navigation and reviewed incident alert prototype engineered to improve situational awareness along the Katsina–Funtua and Katsina–Zaria transit routes.',
    longDescription:
      'AI Guardian combines corridor geospatial telemetry with human-reviewed incident reporting and risk-scoring heuristics to surface timely route advisories along high-priority Northern Nigerian transit corridors. Designed with low-bandwidth resilience and clear visual hazard escalation.',
    highlights: [
      'Focused corridor mapping for Katsina–Funtua and Katsina–Zaria highway segments',
      'Human-reviewed incident verification workflow minimizing false-positive panic alerts',
      'Real-time risk window telemetry and alternate waypoint advisories'
    ],
    metrics: [
      { label: 'Corridors', value: '2 Primary' },
      { label: 'Alert Model', value: 'Reviewed' },
      { label: 'Stage', value: 'Prototype' }
    ],
    technologies: ['Python', 'Geospatial Routing', 'Risk Scoring', 'React', 'TypeScript'],
    visualType: 'ai-guardian',
    accentColor: 'cyan',
    featured: true,
    bentoSpan: 'tall',
    status: 'prototype',
    date: '2026-09'
  },
  {
    id: 'fraud-detection-ml',
    title: 'Imbalanced Fraud Detection ML',
    subtitle: 'High-Precision Anomaly Pipeline on 284,807 Transactions',
    category: 'ai',
    description:
      'Leak-free SMOTE and ensemble classification benchmark trained on the ULB/OpenML credit card dataset (284,807 transactions), achieving 94.74% precision and 0.9664 ROC-AUC.',
    longDescription:
      'Engineered an end-to-end fraud detection pipeline addressing severe class imbalance (0.172% positive fraud cases) across 284,807 anonymized European cardholder transactions. Enforced strict train-only SMOTE oversampling inside cross-validation folds to eliminate data leakage, benchmarking Logistic Regression against Random Forest on Precision-Recall and ROC metrics.',
    highlights: [
      'Random Forest achieved 94.74% precision, 75.79% recall, 0.9588 ROC-AUC, and 0.8191 Average Precision',
      'Logistic Regression reached 0.9664 ROC-AUC with calibrated probability thresholds',
      'Strict fold-isolated SMOTE pipeline preventing synthetic sample leakage into validation splits'
    ],
    metrics: [
      { label: 'Dataset', value: '284,807 tx' },
      { label: 'RF Precision', value: '94.74%' },
      { label: 'LR ROC-AUC', value: '0.9664' },
      { label: 'RF Avg Prec', value: '0.8191' }
    ],
    technologies: ['Python', 'Scikit-learn', 'imbalanced-learn', 'SMOTE', 'Random Forest', 'Pandas'],
    visualType: 'fraud-ml',
    accentColor: 'indigo',
    featured: true,
    bentoSpan: 'standard',
    status: 'completed',
    date: '2026-11'
  },
  {
    id: 'ocpd-quantum-calibration',
    title: 'OCPD Quantum Calibration',
    subtitle: 'Optimum-Centred Protection-Damage Priors under Drift',
    category: 'ai',
    description:
      'Research framework introducing Optimum-Centred Protection-Damage (OCPD) priors for sample-efficient open-system quantum calibration under drift, leakage, and incomplete metadata.',
    longDescription:
      'Open-system quantum hardware degrades rapidly between full recalibration sweeps due to parameter drift, state leakage, and incomplete device metadata. OCPD formulates structured, optimum-centred protection-damage priors that concentrate measurement shots near operational sweet spots while adapting robustly to non-stationary noise.',
    highlights: [
      'Sample-efficient calibration loops requiring fewer measurement shots under parameter drift',
      'Handles state leakage and partial/missing hardware metadata gracefully',
      'Reproducible simulation suite comparing OCPD priors against uninformative baselines'
    ],
    metrics: [
      { label: 'Regime', value: 'Open-System' },
      { label: 'Resilience', value: 'Drift & Leak' },
      { label: 'Type', value: 'Research' }
    ],
    technologies: ['Python', 'NumPy', 'SciPy', 'Bayesian Inference', 'Quantum Control'],
    visualType: 'quantum',
    accentColor: 'violet',
    githubUrl: 'https://github.com/abubakar-r-salihawa/ocpd-quantum-calibration',
    featured: true,
    bentoSpan: 'wide',
    status: 'research',
    date: '2026-06'
  },
  {
    id: 'salnera-finsuite',
    title: 'SALNERA FinSuite & Recon',
    subtitle: 'Automated Bank/Ledger Reconciliation & Nigerian PAYE Engine',
    category: 'data',
    description:
      'Unified financial operations suite combining bank-to-ledger reconciliation, automated amount balancing, and a Nigerian PAYE statutory tax engine across Python desktop and hosted workspace.',
    longDescription:
      'Merges the SALNERA Recon matching engine with FinSuite payroll and compliance tooling. Parses multi-format bank statements against internal general ledgers, resolves split/fuzzy amount discrepancies, and computes Nigerian Personal Income Tax (PAYE) brackets, pension, and NHF deductions with audit-ready exports.',
    highlights: [
      'Deterministic & tolerance-based transaction matching between bank feeds and accounting ledgers',
      'Built-in Nigerian PAYE tax engine implementing Consolidated Relief Allowance and statutory bands',
      'Dual delivery across local Python desktop execution and hosted web workspace'
    ],
    metrics: [
      { label: 'Tax Engine', value: 'NG PAYE' },
      { label: 'Matching', value: 'Multi-Pass' },
      { label: 'Runtime', value: 'Desktop + Web' }
    ],
    technologies: ['Python', 'Pandas', 'SQL', 'FinTech', 'Reconciliation', 'TypeScript'],
    visualType: 'finsuite',
    accentColor: 'cyan',
    githubUrl: 'https://github.com/abubakar-r-salihawa/salnera-recon',
    featured: true,
    bentoSpan: 'standard',
    status: 'completed',
    date: '2026-11'
  },
  {
    id: 'zarahs-store',
    title: "Zarah's Store",
    subtitle: 'Full-Stack Commerce & Capacitor Cross-Platform App',
    category: 'software',
    description:
      'Modern commerce storefront and mobile-ready application backed by Supabase Auth, PostgreSQL, Edge Functions, and Capacitor for Android & iOS packaging.',
    longDescription:
      "Designed and shipped an end-to-end retail storefront for Zarah's Store featuring secure customer authentication, real-time inventory management in PostgreSQL, serverless Supabase Edge Functions for checkout/order workflows, and native Android/iOS build support via Capacitor.",
    highlights: [
      'Supabase Auth + Row-Level Security policies protecting customer accounts and order history',
      'Serverless Edge Functions handling cart validation and order state transitions',
      'Capacitor hybrid wrapper delivering native Android and iOS builds from one codebase'
    ],
    metrics: [
      { label: 'Backend', value: 'Supabase' },
      { label: 'Mobile', value: 'Android/iOS' },
      { label: 'Status', value: 'Live' }
    ],
    technologies: ['React', 'TypeScript', 'Supabase Auth', 'PostgreSQL', 'Edge Functions', 'Capacitor'],
    visualType: 'zarahs',
    accentColor: 'amber',
    demoUrl: 'https://zarahs-store.vercel.app',
    githubUrl: 'https://github.com/abubakar-r-salihawa/zarahs-store',
    featured: false,
    bentoSpan: 'standard',
    status: 'live',
    date: '2026-10'
  },
  {
    id: 'sounding-volume-calculator',
    title: 'Sounding Volume Calculator',
    subtitle: 'Ship Tank Calibration & Hydrostatic Trim/List Desktop App',
    category: 'marine',
    description:
      'Specialized Windows desktop (.exe) engineering application for computing exact vessel tank sounding volumes corrected for ship trim, heel/list, and calibration tables.',
    longDescription:
      'Built for marine engineering and watchkeeping workflows to eliminate manual interpolation errors during vessel tank sounding operations. Reads calibration tables, applies trim and list correction factors, and outputs net fuel, ballast, and cargo volumes with Excel export automation.',
    highlights: [
      'Interpolates ship tank calibration curves with dynamic trim and list angle corrections',
      'PyQt desktop interface packaged as a standalone Windows executable (.exe)',
      'Automated spreadsheet reporting for chief engineer daily sounding logs'
    ],
    metrics: [
      { label: 'Corrections', value: 'Trim & List' },
      { label: 'Delivery', value: 'Win .exe' },
      { label: 'Domain', value: 'Hydrostatics' }
    ],
    technologies: ['Python', 'PyQt', 'Ship Tank Calibration', 'Trim & List', 'Excel Automation'],
    visualType: 'sounding',
    accentColor: 'cyan',
    featured: true,
    bentoSpan: 'standard',
    status: 'completed',
    date: '2024-06'
  },
  {
    id: 'delta-hmi-substation',
    title: 'Delta HMI Substation Control',
    subtitle: 'Industrial Generator Room & Changeover Automation',
    category: 'marine',
    description:
      'Industrial Human-Machine Interface (HMI) and PLC control logic engineered for substation generator room remote switching, interlocking, and automated changeover operations.',
    longDescription:
      'Developed and tested an industrial supervisory interface in Delta DOPSoft paired with PLC ladder logic for substation generator rooms. Provides operators with live breaker telemetry, safe interlock checks, remote start/stop sequencing, and fault diagnostics during mains-to-generator changeovers.',
    highlights: [
      'Interlocked mains/generator changeover sequences preventing reverse power and phase faults',
      'Custom Delta HMI mimic screens for real-time voltage, load, and breaker state monitoring',
      'Validated against physical substation test-rig switching protocols'
    ],
    metrics: [
      { label: 'Platform', value: 'Delta HMI' },
      { label: 'Control', value: 'PLC Logic' },
      { label: 'Safety', value: 'Interlocked' }
    ],
    technologies: ['Delta HMI', 'PLC Programming', 'Generator Changeover Controls', 'Industrial Automation'],
    visualType: 'delta-hmi',
    accentColor: 'amber',
    featured: false,
    bentoSpan: 'standard',
    status: 'completed',
    date: '2024-04'
  },
  {
    id: 'otto-robot-ai',
    title: 'Otto Robot with AI Integration',
    subtitle: 'Autonomous Bipedal Mechatronics & Obstacle Avoidance',
    category: 'ai',
    description:
      'Reverse-engineered bipedal Otto walking robot augmented with ultrasonic perception, autonomous obstacle-avoidance logic, and servo gait kinematics.',
    longDescription:
      'Reconstructed and extended the open-source Otto bipedal robot architecture with embedded C/C++ decision heuristics and ultrasonic rangefinding. Calibrated multi-servo walking gaits for smooth balance while integrating real-time obstacle scanning and interactive behaviors.',
    highlights: [
      'Inverse-kinematic servo gait tuning for stable bipedal locomotion',
      'Real-time ultrasonic distance sweeping and autonomous path rerouting',
      'Modular microcontroller firmware written in C/C++ for Arduino'
    ],
    metrics: [
      { label: 'Sensors', value: 'Ultrasonic' },
      { label: 'Firmware', value: 'C / C++' },
      { label: 'Kinematics', value: 'Bipedal' }
    ],
    technologies: ['Arduino', 'C/C++', 'Ultrasonic Sensors', 'Autonomous Obstacle Avoidance', 'Robotics'],
    visualType: 'otto-robot',
    accentColor: 'indigo',
    featured: false,
    bentoSpan: 'standard',
    status: 'completed',
    date: '2024-11'
  },
  {
    id: 'data-analysis-case-studies',
    title: 'Data Analysis Case Studies',
    subtitle: 'Predictive Pricing Regression (0.94 R²) & Hardware Benchmarks',
    category: 'data',
    description:
      'Applied regression and exploratory modeling case studies including Car Price Analysis achieving 0.94 test R² (2,800 RMSE) alongside multi-feature Laptop Price valuation.',
    longDescription:
      'A structured analytical repository demonstrating end-to-end data cleaning, collinearity diagnostics, feature encoding, and regularized regression modeling across automotive and consumer hardware markets. Car Price Analysis attained 0.94 R² and 2,800 RMSE on held-out test splits, paired with granular Laptop Price specification modeling.',
    highlights: [
      'Car Price Analysis achieved 0.94 test R² and 2,800 RMSE with residual diagnostics',
      'Laptop Price Analysis decomposing CPU, GPU, RAM, and display panel price elasticity',
      'Clean reproducible Jupyter notebooks with feature importance breakdowns'
    ],
    metrics: [
      { label: 'Test R²', value: '0.94' },
      { label: 'Test RMSE', value: '2,800' },
      { label: 'Tracks', value: 'Auto & Tech' }
    ],
    technologies: ['Python', 'Scikit-learn', 'Pandas', 'Matplotlib', 'Jupyter Notebook', 'Regression'],
    visualType: 'case-studies',
    accentColor: 'emerald',
    githubUrl: 'https://github.com/abubakar-r-salihawa/data-analysis-case-studies',
    featured: false,
    bentoSpan: 'standard',
    status: 'completed',
    date: '2026-06'
  },
  {
    id: 'retail-eda-feature-eng',
    title: 'Retail EDA & Feature Engineering',
    subtitle: '1,200-Order Statistical Audit, IQR Validation & Feature Store',
    category: 'data',
    description:
      'Rigorous exploratory data analysis and feature engineering pipeline across 1,200 retail orders featuring IQR outlier validation, structured imputation, and engineered behavioral features.',
    longDescription:
      'Constructed a reproducible preprocessing and EDA framework over 1,200 multi-category retail orders. Systematically audited missingness mechanisms, applied Interquartile Range (IQR) outlier validation without distorting true high-value orders, imputed missing attributes, and derived basket-level temporal and monetary features ready for downstream ML.',
    highlights: [
      'Audited 1,200 retail order records with automated schema and distribution profiling',
      'IQR-based outlier flagging separating data-entry anomalies from legitimate VIP baskets',
      'Engineered RFM-style recency, basket density, and discount sensitivity features'
    ],
    metrics: [
      { label: 'Records', value: '1,200 orders' },
      { label: 'Outliers', value: 'IQR Validated' },
      { label: 'Pipeline', value: 'Imputed' }
    ],
    technologies: ['Python', 'Pandas', 'NumPy', 'Statistical EDA', 'Feature Engineering', 'Seaborn'],
    visualType: 'eda-retail',
    accentColor: 'cyan',
    featured: false,
    bentoSpan: 'standard',
    status: 'completed',
    date: '2026-11'
  },
  {
    id: 'esp32-iot-mechatronics',
    title: 'ESP32 IoT & Mechatronics Suite',
    subtitle: 'ESP32 Smart Home, Bluetooth Robotic Arm & Smart Irrigation',
    category: 'software',
    description:
      'Unified embedded IoT and mechatronics ecosystem spanning ESP32 Wi-Fi/voice relay automation, a Bluetooth-controlled robotic arm, and moisture-sensing irrigation.',
    longDescription:
      'Consolidates hardware-software prototypes built around ESP32 and Arduino microcontrollers: a networked ESP32 smart-home relay controller with Bluetooth & voice triggers, a wireless Bluetooth servo robotic arm with mobile pick-and-place commands, and a closed-loop soil-moisture irrigation controller actuating solenoid valves automatically.',
    highlights: [
      'ESP32 Wi-Fi/BLE smart home switching nodes with low-latency relay telemetry',
      'Multi-DOF robotic arm actuated via Bluetooth mobile serial command protocol',
      'Closed-loop soil moisture threshold feedback automating agricultural valve watering'
    ],
    metrics: [
      { label: 'MCU', value: 'ESP32 / AVR' },
      { label: 'Nodes', value: '3 Systems' },
      { label: 'Comms', value: 'Wi-Fi & BLE' }
    ],
    technologies: ['ESP32', 'Arduino', 'C/C++', 'Bluetooth', 'IoT Relays', 'Mechatronics'],
    visualType: 'smart-iot',
    accentColor: 'violet',
    githubUrl: 'https://github.com/abubakar-r-salihawa/esp32-smart-home',
    featured: false,
    bentoSpan: 'standard',
    status: 'completed',
    date: '2026-06'
  },
  {
    id: 'mediasniffer-pro',
    title: 'MediaSniffer Pro',
    subtitle: 'Intelligent FastAPI Media Stream Detection & Downloader',
    category: 'software',
    description:
      'Modular Python & FastAPI media detection engine that parses web/HLS streams, exposes format selection, and streams real-time download progress via REST API and CLI.',
    longDescription:
      'Engineered an extensible media analysis and processing service powered by Python and FastAPI. Automatically inspects target pages and streaming manifests (including HLS), enumerates available video/audio/image streams with quality tiers, and delivers tracked asynchronous downloads through both a REST API and a CLI.',
    highlights: [
      'Automated stream & HLS manifest discovery across web pages with quality selection',
      'Dual delivery via asynchronous FastAPI REST endpoints and scriptable CLI',
      'Real-time chunk progress telemetry and modular extractor architecture'
    ],
    metrics: [
      { label: 'Backend', value: 'FastAPI' },
      { label: 'Streams', value: 'HLS + Media' },
      { label: 'Interface', value: 'REST + CLI' }
    ],
    technologies: ['Python', 'FastAPI', 'HLS Streaming', 'REST API', 'CLI', 'AsyncIO'],
    visualType: 'mediasniffer',
    accentColor: 'cyan',
    githubUrl: 'https://github.com/abubakar-r-salihawa/mediasniffer-pro',
    featured: false,
    bentoSpan: 'standard',
    status: 'completed',
    date: '2026-06'
  },
  {
    id: 'elastic-strings-lab',
    title: 'Elastic Strings Lab',
    subtitle: 'Interactive Real-Time Physics & Gesture Tension Simulation',
    category: 'software',
    description:
      'Interactive computational physics sandbox simulating elastic strings under variable tension with real-time mouse/touch grab-and-flick harmonic visualization.',
    longDescription:
      'Designed an interactive physics simulation environment for studying elastic-string wave propagation, damping, and boundary constraints. Users can grab, pull, and flick strings directly via mouse or touch gestures while tuning stiffness and tension parameters in real time.',
    highlights: [
      'Real-time spring-mass harmonic solver with configurable stiffness and damping',
      'Direct mouse and touch gesture manipulation for intuitive physical exploration',
      'Smooth 60fps canvas rendering of standing waves and transient oscillations'
    ],
    metrics: [
      { label: 'Physics', value: 'Harmonic' },
      { label: 'Input', value: 'Gesture' },
      { label: 'Render', value: '60fps' }
    ],
    technologies: ['TypeScript', 'Physics Simulation', 'Canvas', 'Gesture Controls', 'Harmonic Solver'],
    visualType: 'elastic-strings',
    accentColor: 'indigo',
    githubUrl: 'https://github.com/abubakar-r-salihawa/elastic-strings-lab',
    featured: false,
    bentoSpan: 'standard',
    status: 'completed',
    date: '2026-06'
  }
];

export const experiences: Experience[] = [
  {
    id: 'salnera-founder',
    company: 'SALNERA',
    role: 'Founder · AI, Data & Full-Stack Systems Builder',
    location: 'Nigeria (Remote / Studio)',
    startDate: '2025-06',
    endDate: 'Present',
    current: true,
    description: [
      'Architected and deployed full-stack production platforms including EcoCycle Solutions (Next.js 15, Prisma, PostgreSQL) and Zarah’s Store (Supabase + Capacitor).',
      'Built applied AI & computational research systems including AI Guardian route-safety prototype, OCPD Quantum Calibration priors, and MediaSniffer Pro.',
      'Designed financial reconciliation, Nigerian PAYE tax calculation, and desktop marine engineering tools bridging domain expertise and software.'
    ],
    technologies: ['Next.js 15', 'TypeScript', 'Python', 'FastAPI', 'PostgreSQL', 'Supabase']
  },
  {
    id: 'aa-rano-trainee',
    company: 'A.A. Rano Nigeria Limited',
    role: 'Data Analysis & Reconciliation Trainee',
    location: 'Kano, Nigeria',
    startDate: '2026-02',
    endDate: '2026-08',
    current: false,
    description: [
      'Reviewed and reconciled financial/operational records from multiple sources, investigated variances, and supported accurate management reporting.',
      'Applied Excel XLOOKUP, PivotTables, formulas, validation, and reconciliation schedules to identify exceptions and improve reporting accuracy.',
      'Developed a Python application (SALNERA FinSuite & Recon) for transaction reconciliation, PAYE tax calculation, and balance checking, reducing repetitive manual work.'
    ],
    technologies: ['Python', 'Excel (XLOOKUP & PivotTables)', 'Reconciliation', 'PAYE Tax', 'SQL']
  },
  {
    id: 'codveda-intern',
    company: 'Codveda Technologies',
    role: 'Data Analysis Intern',
    location: 'Remote',
    startDate: '2026-07',
    endDate: '2026-08',
    current: false,
    description: [
      'Completed multi-level data cleaning, preprocessing, exploratory data analysis, regression, time-series analysis, classification, and NLP sentiment workflows in Python.',
      'Delivered reproducible analytical notebooks and executive reporting artifacts across Basic, Intermediate, and Advanced internship tracks.'
    ],
    technologies: ['Python', 'Pandas', 'Scikit-learn', 'Time Series', 'NLP Sentiment', 'Jupyter']
  },
  {
    id: 'mt-st-ilhaam-cadet',
    company: 'Sea Transport Services Nigeria Ltd. — MT ST ILHAAM',
    role: 'Engine Cadet (Oil / Chemical Tanker)',
    location: 'Nigeria · Sea Service',
    startDate: '2025-08',
    endDate: '2026-05',
    current: false,
    description: [
      'Completed nine months of supervised sea service aboard an oil/chemical tanker, supporting daily engine-room operations under senior engineering officers.',
      'Participated in watchkeeping, machinery rounds, operating-parameter monitoring, technical log entries, and reporting of abnormal conditions.',
      'Supported planned maintenance, inspections, and troubleshooting across main/auxiliary machinery, fuel-oil, lube-oil, cooling-water, compressed-air, bilge/ballast, boiler, pump, and steering-gear systems.'
    ],
    technologies: ['Engine-Room Watchkeeping', 'Main & Auxiliary Machinery', 'STCW Safety', 'Planned Maintenance']
  }
];

export const education: Education[] = [
  {
    id: 'edu-cutm-india',
    institution: 'Centurion University of Technology and Management',
    degree: 'Bachelor of Technology — First Class Honours',
    field: 'Mechanical Engineering (Marine Domain)',
    location: 'Bhubaneswar, India',
    startDate: '2021',
    endDate: '2025',
    achievements: [
      'Graduated with First Class Honours in Mechanical Engineering (Marine Domain).',
      'Core focus on marine propulsion, ship stability, STCW safety, mechatronics, and Delta HMI industrial controls.'
    ]
  },
  {
    id: 'edu-baze-univ',
    institution: 'Baze University',
    degree: 'Professional Diploma',
    field: 'Artificial Intelligence',
    location: 'Abuja, Nigeria',
    startDate: '2024',
    endDate: '2025',
    achievements: [
      'Intensive training in Machine Learning algorithms, Generative AI applications, and Neural Networks.',
      'Constructed AI-robotics mechatronics systems including the Otto AI walking robot.'
    ]
  },
  {
    id: 'edu-sec-school',
    institution: 'Community Day Secondary School Dutsinma',
    degree: 'Senior Secondary School Certificate (SSCE)',
    field: 'Science',
    location: 'Katsina State, Nigeria',
    startDate: '2016',
    endDate: '2019'
  },
  {
    id: 'edu-primary-school',
    institution: 'Yandaka Model Primary School Dutsinma',
    degree: 'Primary School Certificate',
    field: 'Basic Education',
    location: 'Katsina State, Nigeria',
    startDate: '2008',
    endDate: '2013'
  }
];

export const certifications: Certification[] = [
  {
    id: 'cert-duke-oil-gas',
    name: 'Oil & Gas Industry Operations and Markets',
    issuer: 'Duke University / Coursera',
    issuerGroup: 'Maritime & IMO',
    date: '2026-07'
  },
  {
    id: 'cert-pssr-amendment-2026',
    name: 'PSSR Amendment 2026 (DGS-Approved STCW Update)',
    issuer: 'Directorate General of Shipping (DGS)',
    issuerGroup: 'Maritime & IMO',
    date: '2026-01'
  },
  {
    id: 'cert-tanker-cargo-ops',
    name: 'Basic Oil and Chemical Tanker Cargo Operations',
    issuer: 'Coastal Maritime Academy',
    issuerGroup: 'Maritime & IMO',
    date: '2025-07'
  },
  {
    id: 'cert-stcw-safety',
    name: 'STCW Basic Safety Training — PST, FPFF, EFA & PSSR',
    issuer: 'Centurion University (IMO Standards)',
    issuerGroup: 'Maritime & IMO',
    date: '2025-05'
  },
  {
    id: 'cert-seafarer-security',
    name: 'Security Training for Seafarers with Designated Security Duties (STCW VI/6)',
    issuer: 'Designated Security Authority',
    issuerGroup: 'Maritime & IMO',
    date: '2025-05'
  },
  {
    id: 'cert-ibm-python-project-ds',
    name: 'Python Project for Data Science',
    issuer: 'IBM',
    issuerGroup: 'IBM',
    date: '2024'
  },
  {
    id: 'cert-hp-data-science',
    name: 'Certificate in Data Science & Analytics',
    issuer: 'HP',
    issuerGroup: 'Google & HP',
    date: '2024'
  },
  {
    id: 'cert-ms-career-essentials-data',
    name: 'Certificate in Career Essentials in Data Analysis',
    issuer: 'Microsoft and LinkedIn',
    issuerGroup: 'Microsoft & LinkedIn',
    date: '2024'
  },
  {
    id: 'cert-ms-generative-ai',
    name: 'Certificate in Career Essentials in Generative AI',
    issuer: 'Microsoft and LinkedIn',
    issuerGroup: 'Microsoft & LinkedIn',
    date: '2024'
  },
  {
    id: 'cert-python-google',
    name: 'Certificate in Foundation of Python',
    issuer: 'Google Career Certificates',
    issuerGroup: 'Google & HP',
    date: '2024'
  },
  {
    id: 'cert-ibm-python-ds',
    name: 'Certificate in Python for Data Science, AI & Development',
    issuer: 'IBM',
    issuerGroup: 'IBM',
    date: '2024'
  },
  {
    id: 'cert-ibm-sql-python',
    name: 'Certificate in Database and SQL with Python',
    issuer: 'IBM',
    issuerGroup: 'IBM',
    date: '2024'
  },
  {
    id: 'cert-ibm-tools-ds',
    name: 'Certificate in Tools for Data Science',
    issuer: 'IBM',
    issuerGroup: 'IBM',
    date: '2024'
  },
  {
    id: 'cert-ibm-ds-methodology',
    name: 'Certificate in Data Science Methodology',
    issuer: 'IBM',
    issuerGroup: 'IBM',
    date: '2024'
  },
  {
    id: 'cert-ibm-what-is-ds',
    name: 'Certificate in What is Data Science',
    issuer: 'IBM',
    issuerGroup: 'IBM',
    date: '2024'
  },
  {
    id: 'cert-great-learning-ml',
    name: 'Certificate in Machine Learning Tutorial',
    issuer: 'Great Learning',
    issuerGroup: 'Engineering & AI',
    date: '2024'
  },
  {
    id: 'cert-industrial-controller',
    name: 'Workshop Participation - Application of Industrial Controller',
    issuer: 'Smart Engineering Applications Research Centre, CUTM Bhubaneswar',
    issuerGroup: 'Engineering & AI',
    date: '2023-03'
  },
  {
    id: 'cert-teachnook-ev',
    name: 'Certificate of Course Completion in Hybrid & Electric Vehicles',
    issuer: 'Teachnook',
    issuerGroup: 'Engineering & AI',
    date: '2023'
  },
  {
    id: 'cert-digital-nig-ai',
    name: 'Certificate in AI fundamentals and Generative AI Assessment',
    issuer: 'Digital Nigeria',
    issuerGroup: 'Engineering & AI',
    date: '2024'
  },
  {
    id: 'cert-cursa-engine',
    name: 'Certificate in How a car engine works',
    issuer: 'Cursa',
    issuerGroup: 'Engineering & AI',
    date: '2023'
  },
  {
    id: 'cert-cursa-physics',
    name: 'Certificate in Physics',
    issuer: 'Cursa CrashCourse',
    issuerGroup: 'Engineering & AI',
    date: '2023'
  },
  {
    id: 'cert-linkedin-intro-career-ds',
    name: 'Certificate in Introduction to Career Skills in Data Analytics',
    issuer: 'LinkedIn Learning',
    issuerGroup: 'Microsoft & LinkedIn',
    date: '2024'
  },
  {
    id: 'cert-linkedin-data-anal-1',
    name: 'Certificate in Learning Data Analytics: 1 Foundation',
    issuer: 'LinkedIn Learning',
    issuerGroup: 'Microsoft & LinkedIn',
    date: '2024'
  },
  {
    id: 'cert-linkedin-data-anal-2',
    name: 'Certificate in Learning Data Analytics part 2: Extending and Applying Core Knowledge',
    issuer: 'LinkedIn Learning',
    issuerGroup: 'Microsoft & LinkedIn',
    date: '2024'
  },
  {
    id: 'cert-linkedin-excel-intro',
    name: 'Certificate in Introduction Microsoft Excel',
    issuer: 'LinkedIn Learning',
    issuerGroup: 'Microsoft & LinkedIn',
    date: '2024'
  },
  {
    id: 'cert-linkedin-excel-da',
    name: 'Certificate in Introduction to Data Analysis Using Microsoft',
    issuer: 'LinkedIn Learning',
    issuerGroup: 'Microsoft & LinkedIn',
    date: '2024'
  },
  {
    id: 'cert-linkedin-what-is-gen-ai',
    name: 'Certificate in What is Generative AI',
    issuer: 'LinkedIn Learning',
    issuerGroup: 'Microsoft & LinkedIn',
    date: '2024'
  },
  {
    id: 'cert-linkedin-gen-ai-search',
    name: 'Certificate in Generative AI: The Evolution of Thoughtful Online Search',
    issuer: 'LinkedIn Learning',
    issuerGroup: 'Microsoft & LinkedIn',
    date: '2024'
  },
  {
    id: 'cert-linkedin-ethics-gen-ai',
    name: 'Certificate in Ethics in the Age of Generative AI',
    issuer: 'LinkedIn Learning',
    issuerGroup: 'Microsoft & LinkedIn',
    date: '2024'
  },
  {
    id: 'cert-linkedin-copilot-streamline',
    name: 'Certificate in Streamlining Your Work with Microsoft Copilot',
    issuer: 'LinkedIn Learning',
    issuerGroup: 'Microsoft & LinkedIn',
    date: '2024'
  },
  {
    id: 'cert-linkedin-copilot-business',
    name: 'Certificate in Learning Microsoft 365 Copilot and Business Chat',
    issuer: 'LinkedIn Learning',
    issuerGroup: 'Microsoft & LinkedIn',
    date: '2024'
  },
  {
    id: 'cert-linkedin-intro-ai',
    name: 'Certificate in Introduction to Artificial Intelligence (2023)',
    issuer: 'LinkedIn Learning',
    issuerGroup: 'Microsoft & LinkedIn',
    date: '2023'
  }
];

export const blogPosts: BlogPost[] = [
  {
    id: 'ai-in-marine-engineering',
    title: 'From Engine Room Telemetry to Predictive Marine AI',
    excerpt:
      'Bridging classical marine hydrostatics, ship tank sounding tables, and machine learning anomaly detection for modern vessel machinery.',
    category: 'AI & Marine',
    date: '2026-08-18',
    readTime: 7,
    accentColor: 'cyan',
    sections: [
      {
        heading: '1. Why Maritime Systems Demand Hybrid Physics + ML',
        body: 'Marine propulsion plants, auxiliary diesel generators, and cargo/ballast tank networks operate in non-stationary sea states. Pure black-box neural models struggle when hull trim, list angle, and sea-water temperature shift operating regimes. Pairing deterministic naval architecture equations (like hydrostatic sounding corrections) with lightweight statistical anomaly detectors delivers both interpretability and early fault warning.'
      },
      {
        heading: '2. Interpolating Sounding Tables Under Trim & List',
        body: 'During watchkeeping, a vessel rarely sits at zero trim and zero heel. Computing true tank volume requires bilinear interpolation across sounding depth and trim/list offset matrices before feeding consumption rates into fuel-efficiency pipelines.',
        codeSnippet: `import numpy as np

def corrected_tank_volume(sounding_cm: float, trim_m: float, table_depths: np.ndarray,
                          table_trims: np.ndarray, vol_grid: np.ndarray) -> float:
    """Bilinear interpolation over vessel tank calibration grid."""
    i = np.clip(np.searchsorted(table_depths, sounding_cm) - 1, 0, len(table_depths) - 2)
    j = np.clip(np.searchsorted(table_trims, trim_m) - 1, 0, len(table_trims) - 2)

    d0, d1 = table_depths[i], table_depths[i + 1]
    t0, t1 = table_trims[j], table_trims[j + 1]
    wd = (sounding_cm - d0) / max(d1 - d0, 1e-6)
    wt = (trim_m - t0) / max(t1 - t0, 1e-6)

    v0 = vol_grid[i, j] * (1 - wd) + vol_grid[i + 1, j] * wd
    v1 = vol_grid[i, j + 1] * (1 - wd) + vol_grid[i + 1, j + 1] * wd
    return float(v0 * (1 - wt) + v1 * wt)`
      },
      {
        heading: '3. Watchkeeping Safety Meets Telemetry Alerts',
        body: 'Under STCW watchkeeping principles, false alarms cause operator fatigue just as missed faults risk machinery damage. Integrating rolling z-score residuals on exhaust gas temperatures and lube-oil pressure allows chief engineers to inspect trend drift days before a hard alarm trips.'
      }
    ]
  },
  {
    id: 'imbalanced-fraud-detection-smote',
    title: 'Zero-Leakage Fraud Detection on 284,807 Imbalanced Transactions',
    excerpt:
      'Why accuracy fails at 0.172% fraud prevalence, how SMOTE leakage silently inflates benchmarks, and tuning precision-recall tradeoffs.',
    category: 'Machine Learning',
    date: '2026-11-12',
    readTime: 9,
    accentColor: 'indigo',
    sections: [
      {
        heading: '1. The Accuracy Trap at 0.172% Positive Rate',
        body: 'In the ULB/OpenML credit card dataset of 284,807 transactions, only 492 records are fraudulent. A trivial classifier predicting "legitimate" everywhere scores 99.83% accuracy while catching zero fraud. Meaningful evaluation requires Precision-Recall Area Under Curve (Average Precision), ROC-AUC, and operational precision at fixed alert capacity.'
      },
      {
        heading: '2. Isolating SMOTE Strictly Inside Training Folds',
        body: 'Resampling the full dataset before train/test splitting leaks synthetic nearest-neighbor geometry into the test set, producing artificially high recall. Wrapping SMOTE inside an imbalanced-learn Pipeline ensures synthetic minority samples are synthesized strictly from training folds.',
        codeSnippet: `from imblearn.pipeline import Pipeline as ImbPipeline
from imblearn.over_sampling import SMOTE
from sklearn.ensemble import RandomForestClassifier
from sklearn.metrics import average_precision_score, roc_auc_score

pipeline = ImbPipeline([
    ("smote", SMOTE(sampling_strategy=0.25, random_state=42)),
    ("clf", RandomForestClassifier(
        n_estimators=300, max_depth=14, n_jobs=-1, random_state=42
    ))
])

pipeline.fit(X_train, y_train)
probs = pipeline.predict_proba(X_test)[:, 1]
print(f"ROC-AUC: {roc_auc_score(y_test, probs):.4f} | AP: {average_precision_score(y_test, probs):.4f}")`
      },
      {
        heading: '3. Comparing Logistic Regression vs Random Forest',
        body: 'On held-out evaluation splits, Logistic Regression achieved 0.9664 ROC-AUC for broad ranking separation, while Random Forest delivered 94.74% precision, 75.79% recall, 0.9588 ROC-AUC, and 0.8191 Average Precision — minimizing customer friction from false card blocks.'
      }
    ]
  },
  {
    id: 'quantum-calibration-priors-drift',
    title: 'Sample-Efficient Quantum Calibration Under Drift with OCPD Priors',
    excerpt:
      'Formulating Optimum-Centred Protection-Damage priors to stabilize open-system quantum gate calibration when hardware drifts and metadata is incomplete.',
    category: 'Quantum & AI',
    date: '2026-06-24',
    readTime: 8,
    accentColor: 'emerald',
    sections: [
      {
        heading: '1. The Calibration Bottleneck in Open Quantum Systems',
        body: 'Real quantum processors experience continuous thermal drift, pulse-amplitude creep, and state leakage outside the computational subspace. Running exhaustive tomography or uninformative Bayesian priors wastes scarce measurement shots while the underlying parameters are already shifting.'
      },
      {
        heading: '2. Optimum-Centred Protection-Damage (OCPD) Formulation',
        body: 'OCPD anchors the prior variance asymmetrically around the last verified optimum: protecting high-confidence operational regions from noisy over-correction while applying smooth damage penalties when observed fidelity residuals exceed expected shot-noise bounds.',
        codeSnippet: `import numpy as np

def ocpd_prior_weight(theta: np.ndarray, theta_opt: np.ndarray,
                      sigma_protect: float, damage_scale: float) -> np.ndarray:
    """Compute OCPD log-prior penalty balancing protection near optimum & drift tails."""
    delta = theta - theta_opt
    quad_core = 0.5 * np.sum((delta / sigma_protect) ** 2, axis=-1)
    # Soft Huber-like damage damping for large drift excursions
    tail_damage = damage_scale * np.log1p(quad_core)
    return np.exp(-(0.6 * quad_core + 0.4 * tail_damage))`
      },
      {
        heading: '3. Robustness Under Incomplete Device Metadata',
        body: 'When crosstalk tables or historical drift logs are partially missing, OCPD degrades gracefully rather than collapsing to flat uniform priors — preserving sample efficiency across consecutive calibration windows.'
      }
    ]
  }
];

export const skills: SkillsData = {
  technical: [
    { name: 'Python & Scientific Stack', level: 95, category: 'AI & ML' },
    { name: 'Scikit-learn, SMOTE & Predictive ML', level: 92, category: 'AI & ML' },
    { name: 'Data Analytics, Pandas & SQL', level: 92, category: 'Data & Analytics' },
    { name: 'TypeScript, React 19 & Next.js 15', level: 88, category: 'Full-Stack' },
    { name: 'PostgreSQL, Prisma & Supabase', level: 86, category: 'Full-Stack' },
    { name: 'Marine Systems, Hydrostatics & STCW', level: 90, category: 'Marine & Embedded' },
    { name: 'Delta HMI, PLC, ESP32 & Arduino', level: 88, category: 'Marine & Embedded' }
  ],
  stack: [
    'Python',
    'TypeScript',
    'Next.js 15',
    'React 19',
    'Scikit-learn',
    'Pandas',
    'NumPy',
    'PostgreSQL',
    'Prisma',
    'Supabase',
    'Tailwind CSS',
    'Capacitor',
    'PyQt',
    'Delta HMI / PLC',
    'ESP32 / Arduino',
    'AutoCAD'
  ],
  soft: [
    'Systems Thinking',
    'Technical Leadership',
    'Problem Solving',
    'Strategic Planning',
    'Cross-Domain Communication',
    'Rapid Prototyping'
  ]
};

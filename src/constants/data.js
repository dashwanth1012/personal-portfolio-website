/**
 * Portfolio content & external links.
 * Update GitHub, LinkedIn, EmailJS, and certificate URLs here.
 */

export const SITE = {
  name: "Gedela Dashwanth",
  title: "AI/ML Engineer • Full Stack Developer • Problem Solver",
  tagline:
    "Building intelligent digital experiences using AI, scalable web technologies, and modern software engineering.",
  resumeUrl: "/dashwanth_resume1.pdf",
  email: "dashwanthreddygedela@gmail.com",
};

export const SOCIAL = {
  github: "https://github.com/dashwanth1012",
  linkedin: "https://www.linkedin.com/in/dashwanth-reddy-gedela-173661359/",
  gmail: "mailto:dashwanthreddygedela@gmail.com",
};

export const NAV_SECTIONS = [
  { id: "hero", label: "01" },
  { id: "about", label: "02" },
  { id: "skills", label: "03" },
  { id: "experience", label: "04" },
  { id: "projects", label: "05" },
  { id: "certifications", label: "06" },
  { id: "contact", label: "07" },
];

export const TYPING_ROLES = [
  "Machine Learning Enthusiast",
  "Full Stack Developer",
  "AI Engineer",
  "Problem Solver",
];

export const HERO_STATS = [
  { label: "Projects", value: "12+" },
  { label: "CGPA", value: "8.2" },
  { label: "Certifications", value: "9+" },
  { label: "Internships", value: "2" },
];

export const ABOUT = {
  paragraphs: [
    "Information Technology student with a strong foundation in Data Structures & Algorithms, passionate about building intelligent systems at the intersection of AI and full-stack engineering.",
    "I specialize in Machine Learning, secure coding practices, and crafting scalable web applications that deliver measurable impact.",
  ],
  highlights: [
    "Information Technology Student",
    "Strong DSA Foundation",
    "Full Stack Development",
    "Machine Learning",
    "Secure Coding",
  ],
  education: {
    degree: "B.Tech in Information Technology",
    college: "Sir C.R. Reddy College of Engineering",
    cgpa: "8.2",
    period: "2023 — Present",
  },
  timeline: [
    { year: "2023", title: "Started B.Tech IT", desc: "Sir C.R. Reddy College of Engineering" },
    { year: "2024", title: "ML & AI Focus", desc: "Oracle AI, Azure AI certifications" },
    { year: "2025", title: "Internships", desc: "Infosys Springboard & AICTE Edunet" },
    { year: "2026", title: "Portfolio & Projects", desc: "AI-powered full-stack applications" },
  ],
};

export const SKILLS = {
  Languages: [
    { name: "Java", level: 85 },
    { name: "Python", level: 90 },
    { name: "JavaScript", level: 88 },
  ],
  Frameworks: [
    { name: "ReactJS", level: 90 },
    { name: "Angular", level: 75 },
    { name: "Spring Boot", level: 80 },
  ],
  Databases: [
    { name: "MongoDB", level: 82 },
    { name: "MySQL", level: 85 },
  ],
  Tools: [
    { name: "Git", level: 90 },
    { name: "Postman", level: 88 },
    { name: "VS Code", level: 95 },
    { name: "Linux", level: 78 },
  ],
  Concepts: [
    { name: "Machine Learning", level: 88 },
    { name: "NLP", level: 85 },
    { name: "System Design", level: 72 },
    { name: "Secure Coding", level: 80 },
  ],
};

export const EXPERIENCE = [
  {
    company: "Indian Meteorological Department(IMD VIZAG)",
    role: "Intern(current)",
    period: "2026",
    points: [
      "Assisted in analyzing meteorological and climate-related datasets to support weather monitoring and forecasting operations.",
      "Worked on real-time weather data interpretation, visualization, and reporting using modern analytical techniques.",
      "Explored weather forecasting workflows using structured environmental datasets and analytical tools.",
    ],
  },
  {
    company: "Infosys Springboard",
    role: "Intern",
    period: "2025",
    points: [
      "Full-stack application development",
      "REST APIs & backend integration",
      "Secure coding best practices",
    ],
  },
  {
    company: "AICTE Edunet Foundation",
    role: "Intern",
    period: "2025",
    points: [
      "Responsive web applications",
      "Dynamic rendering & state management",
      "Performance optimization",
    ],
  },
];

export const PROJECTS = [
  {
    id: "Trader",
    title: "Trader – behavior-insights",
    description:
      "Developed a data-driven analytics platform that uncovers market patterns and investor decision-making trends using trading behavior analysis and intelligent visual insights..",
    tech: ["Python", "NLP", "ML", "Flask"],
    github: "https://github.com/dashwanth1012/trader-behavior-insights",
    gradient: "from-orange-900/40 to-red-950/60",
  },
  {
    id: "wastezero",
    title: "WasteZero – Smart Waste Platform",
    description:
      "Waste pickup scheduling, real-time tracking, recycling insights, and workflow optimization for sustainable cities.",
    tech: ["React", "Node.js", "MongoDB"],
    github: "https://github.com/dashwanth1012/waste-management-admin",
    gradient: "from-emerald-900/40 to-teal-950/60",
  },
  {
    id: "fraud",
    title: "Fraud Detection System",
    description:
      "Anomaly detection for financial fraud with feature scaling and ML classification models.",
    tech: ["Python", "Scikit-learn", "Pandas"],
    github: "https://github.com/dashwanth1012/Credit-card-fraud-detection-system",
    gradient: "from-violet-900/40 to-purple-950/60",
  },
  {
    id: "DormDesk",
    title: "DormDesk – PG Booking Platform",
    description:
      "Developed a smart full-stack PG booking platform that streamlines hostel and accommodation discovery, room management, and seamless student reservations through an intuitive digital experience..",
    tech: ["Python", "NLP", "TF-IDF"],
    github: "https://github.com/dashwanth1012/orchids-dormdesk-pg-booking-platform",
    gradient: "from-blue-900/40 to-indigo-950/60",
  },
];

export const CERTIFICATIONS = [
  {
    title: "Oracle Generative AI Professional",
    issuer: "Oracle",
    url: "https://catalog-education.oracle.com/ords/certview/sharebadge?id=C0B158BD1DF0E260AB625F286D8FAB19C378CA895172BAB48F120744D4F4A097",
  },
  {
    title: "Oracle AI Foundations Associate",
    issuer: "Oracle",
    url: "https://catalog-education.oracle.com/ords/certview/sharebadge?id=C0B158BD1DF0E260AB625F286D8FAB19C378CA895172BAB48F120744D4F4A097",
  },
  {
    title: "Microsoft Azure AI-900",
    issuer: "Microsoft",
    url: "https://drive.google.com/file/d/1J4IOBgHLpK2a9ARW7j6TJxpH26dz98U6/view",
  },
  {
    title: "Google Analytics Certification",
    issuer: "Google",
    url: "https://drive.google.com/file/d/1J4IOBgHLpK2a9ARW7j6TJxpH26dz98U6/view",
  },
  {
    title: "GitHub Copilot Fundamentals",
    issuer: "GitHub",
    url: "https://drive.google.com/file/d/1J4IOBgHLpK2a9ARW7j6TJxpH26dz98U6/view",
  },
  {
    title: "JP Morgan Simulation",
    issuer: "JP Morgan",
    url: "https://drive.google.com/file/d/1J4IOBgHLpK2a9ARW7j6TJxpH26dz98U6/view",
  },
  {
    title: "GeeksforGeeks Certifications",
    issuer: "GeeksforGeeks",
    url: "https://drive.google.com/file/d/1J4IOBgHLpK2a9ARW7j6TJxpH26dz98U6/view",
  },
  {
    title: "Infosys Springboard Internship",
    issuer: "Infosys",
    url: "https://drive.google.com/file/d/1J4IOBgHLpK2a9ARW7j6TJxpH26dz98U6/view",
  },
  {
    title: "AICTE Edunet Internship",
    issuer: "AICTE",
    url: "https://drive.google.com/file/d/1J4IOBgHLpK2a9ARW7j6TJxpH26dz98U6/view",
  },
  {
    title: "Tata - ESG Job Simulation",
    issuer: "Tata Group – ESG Virtual Job Simulation (Forage)",
    url: "https://www.theforage.com/completion-certificates/ifobHAoMjQs9s6bKS/N8Muuhk6XsXgMTeu2_ifobHAoMjQs9s6bKS_qv32g3odKNcpBwhLi_1778833688936_completion_certificate.pdf",
  },
  {
    title: "Tata - GenAI Powered Data Analytics Job Simulation",
    issuer: "Tata Group – ESG Virtual Job Simulation (Forage)",
    url: "https://www.theforage.com/completion-certificates/ifobHAoMjQs9s6bKS/gMTdCXwDdLYoXZ3wG_ifobHAoMjQs9s6bKS_qv32g3odKNcpBwhLi_1778832168711_completion_certificate.pdf",
  },
  {
    title: "Tata - Cybersecurity Analyst Job Simulation",
    issuer: "Tata Group – ESG Virtual Job Simulation (Forage)",
    url: "https://www.theforage.com/completion-certificates/ifobHAoMjQs9s6bKS/gmf3ypEXBj2wvfQWC_ifobHAoMjQs9s6bKS_qv32g3odKNcpBwhLi_1778830645638_completion_certificate.pdf",
  },
];

/** EmailJS — replace with your service/template/public keys */
export const EMAILJS = {
  serviceId: "YOUR_SERVICE_ID",
  templateId: "YOUR_TEMPLATE_ID",
  publicKey: "YOUR_PUBLIC_KEY",
};

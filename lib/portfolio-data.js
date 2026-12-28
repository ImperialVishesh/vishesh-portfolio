export const PROFILE = {
  name: "Vishesh Anand",
  initials: "VA",
  role: "Junior Software Engineer",
  company: "Vigocare",
  companyUrl: "https://www.vigocare.com/",
  location: "Hyderabad, Telangana",
  email: "vishrshanand1234@gmail.com",
  github: "https://github.com/ImperialVishesh",
  linkedin: "https://www.linkedin.com/in/thevisheshanand/",
  leetcode: "https://leetcode.com/u/Vishesh_Anand/",
  headline:
    "Building reliable mobile apps and fast full-stack web experiences.",
  summary:
    "Junior Software Engineer at Vigocare crafting native Android & cross-platform apps in Kotlin, Jetpack Compose, and Flutter alongside production Next.js & TypeScript web platforms.",
};

export const EXPERIENCE = [
  {
    role: "Junior Software Engineer",
    company: "Vigocare",
    companyUrl: "https://www.vigocare.com/",
    period: "Oct 2025 — Present",
    location: "Hyderabad, India",
    highlights: [
      "Developed and maintained features across multiple mobile applications using Kotlin, Jetpack Compose, and Flutter.",
      "Migrated legacy XML-based layouts and screens to Jetpack Compose, modernizing the UI codebase and improving overall app experience.",
      "Implemented secure in-app payments by integrating the Razorpay payment gateway.",
      "Established CI/CD workflows using GitHub Actions for automated build verification, unit & instrumented testing, and Kotlin/Gradle dependency management.",
      "Collaborated to migrate an Ionic-based application to Flutter, delivering a unified multiplatform codebase.",
      "Debugged and optimized intermittent BLE workflows for ECG Patch and BP Vital devices, reducing Bluetooth power consumption by up to 30%.",
    ],
    stack: [
      "Kotlin",
      "Jetpack Compose",
      "Flutter",
      "BLE",
      "Razorpay",
      "GitHub Actions",
    ],
  },
];

export const PROJECTS = [
  {
    title: "Nibha Raj Art",
    subtitle: "Fine-Art Portfolio, Exhibition Room & Private Studio CMS",
    description:
      "Full-stack portfolio and exhibition platform featuring an interactive museum wall with FLIP zoom, DSLR photograph viewer, hashtag & series search, per-visitor Liquid Heart likes, and a private admin studio with Recharts analytics.",
    highlights: [
      "Web-sized WebP image proxy with hotlink protection & Edge CDN caching",
      "Private admin studio with Supabase Auth, MongoDB, and Vercel Blob",
      "Magic-byte upload validation, XSS escaping, and layout-matched shimmers",
    ],
    stack: [
      "Next.js 16",
      "React 19",
      "TypeScript",
      "Tailwind CSS",
      "Supabase",
      "MongoDB",
      "Vercel Blob",
    ],
    liveUrl: "https://nibharajart.vercel.app",
    githubUrl: "https://github.com/ImperialVishesh/NibhaRajArt",
    featured: true,
  },
  {
    title: "Love Me",
    subtitle: "Interactive Android App for Couples",
    description:
      "Native Android app built in Kotlin and Jetpack Compose, powered by a reactive state engine that tracks progress from 0% to 100% across four tiers—unlocking features and shifting the dark-mode theme dynamically.",
    highlights: [
      "Tier-filtered scratch-card game and physics-based spinner wheel with haptic ticks",
      "Immersive mode using Text-to-Speech and tactile haptic cues",
      "Customizable prompt decks with random wildcard rules",
    ],
    stack: ["Kotlin", "Jetpack Compose", "Android Studio", "Text-to-Speech"],
    liveUrl: null,
    githubUrl: null,
    featured: true,
  },
  {
    title: "Mellow Tools",
    subtitle: "Full-Stack Developer & Productivity Toolkit",
    description:
      "Modular web workspace with notes, text templates, bookmarks, job tracking, and an analytics-driven admin panel with feedback management.",
    highlights: [
      "End-to-end encrypted notes & templates with 2FA support",
      "Admin analytics dashboard with Recharts activity graphs",
    ],
    stack: ["React", "TypeScript", "Node.js", "MongoDB", "Chakra UI"],
    liveUrl: null,
    githubUrl: "https://github.com/ImperialVishesh/Mellow-Tools",
    featured: false,
  },
];

export const SKILL_GROUPS = [
  {
    title: "Languages",
    items: ["Kotlin", "Java", "Dart", "JavaScript", "TypeScript", "SQL"],
  },
  {
    title: "Mobile & Android",
    items: [
      "Android",
      "Jetpack Compose",
      "Flutter",
      "BLE (Bluetooth Low Energy)",
      "Room DB",
    ],
  },
  {
    title: "Web & Full Stack",
    items: ["Next.js", "React", "Tailwind CSS", "REST APIs", "gRPC"],
  },
  {
    title: "Backend & Cloud",
    items: ["Supabase", "MongoDB", "MySQL", "Firebase", "Microservices", "Vercel"],
  },
  {
    title: "Tools & Engineering",
    items: [
      "Git",
      "GitHub Actions",
      "Docker",
      "Android Studio",
      "Postman",
      "Figma",
      "Unit & Instrumented Testing",
    ],
  },
];

export const ACHIEVEMENTS = [
  {
    title: "Rising Star Award — Vigocare",
    detail: "Honored in recognition of strong engineering performance and delivery.",
    badge: "Award",
  },
  {
    title: "Smart India Hackathon 2022 Winner",
    detail:
      "Won at IIT Dhanbad for the problem statement under EPFO, Ministry of Labour and Employment.",
    badge: "National Hackathon",
  },
  {
    title: "Core Member — Coding Club of RCET",
    detail: "Mentored peers in Data Structures, Algorithms, and software development.",
    badge: "Community",
  },
  {
    title: "30 Days of Google Cloud",
    detail: "Completed Google Cloud hands-on labs across cloud infrastructure and tooling.",
    badge: "Cloud",
  },
];

export const EDUCATION = {
  degree: "Bachelor of Technology in Computer Science & Engineering",
  school: "Rungta College of Engineering and Technology, Bhilai",
  period: "Graduated 2025",
  cgpa: "7.5 CGPA",
};

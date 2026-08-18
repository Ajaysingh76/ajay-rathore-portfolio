export type Principle = {
  number: string;
  title: string;
  description: string;
};

export type ExperienceArtifactStep =
  | string
  | {
      title: string;
      description: string;
    };

export type Experience = {
  period: string;
  role: string;
  company: string;
  product?: string;
  context?: string;
  description: string;
  technologies: readonly string[];
  focus?: readonly string[];
  artifact?: {
    label: string;
    title: string;
    steps: readonly ExperienceArtifactStep[];
    note: string;
  };
};

export type NavigationItem = {
  label: string;
  href: string;
};

export type ProfileContent = {
  name: string;
  shortName: string;
  role: string;
  email: string;
  links: {
    linkedIn: string;
    github: string;
  };
  navigation: readonly NavigationItem[];
  hero: {
    eyebrow: string;
    heading: {
      before: string;
      emphasis: string;
      after: string;
    };
    intro: string;
    primaryAction: string;
    secondaryAction: string;
    focus: string;
    availability: string;
    year: string;
    scrollCue: string;
  };
  artwork: {
    label: string;
    status: string;
    codeRole: string;
    codeFocus: readonly string[];
    caption: string;
  };
  marquee: readonly string[];
  sections: {
    work: {
      eyebrow: string;
      heading: string;
      summary: string;
      openCase: string;
      readFullCase: string;
      screens: string;
      imageCountLabel: string;
    };
    experience: {
      eyebrow: string;
      heading: string;
      summary: string;
      technologiesLabel: string;
    };
    approach: {
      eyebrow: string;
      headingBefore: string;
      headingEmphasis: string;
      headingAfter: string;
      intro: string;
      action: string;
      processLabel: string;
      steps: readonly {
        number: string;
        title: string;
        description: string;
      }[];
    };
    about: {
      eyebrow: string;
      headingBefore: string;
      headingEmphasis: string;
      headingAfter: string;
      lede: string;
      body: string;
      stampLabel: string;
    };
    contact: {
      eyebrow: string;
      headingBefore: string;
      headingEmphasis: string;
    };
  };
  footer: {
    copyright: string;
    descriptor: string;
    backToTop: string;
  };
};

export const profile = {
  name: "Ajay Singh Rathore",
  shortName: "AR",
  role: "Software Developer",
  email: "ajaysinghtogawas@outlook.com",
  links: {
    linkedIn: "https://www.linkedin.com/in/sg-rathore-ajay",
    github: "https://github.com/Ajaysingh76",
  },
  navigation: [
    { label: "Work", href: "#work" },
    { label: "Experience", href: "#experience" },
    { label: "About", href: "#about" },
    { label: "Approach", href: "#lab" },
  ],
  hero: {
    eyebrow: "Software Developer · Flutter · React · Node.js",
    heading: {
      before: "Software",
      emphasis: "Developer",
      after: " / mobile + web.",
    },
    intro:
      "I make product decisions visible — from Flutter interfaces to React web surfaces and the cloud-backed systems behind them.",
    primaryAction: "Talk about a product",
    secondaryAction: "Begin with Nutraize",
    focus: "Mobile · Web · Cloud",
    availability: "Available for work",
    year: "2026",
    scrollCue: "Follow the decisions",
  },
  artwork: {
    label: "Selected builds",
    status: "Portfolio / online",
    codeRole: "software developer",
    codeFocus: ["mobile", "cloud", "web"],
    caption: "Build the\nnext useful thing.",
  },
  marquee: ["MOBILE APPS", "CLOUD FOUNDATIONS", "WEB PORTALS"],
  sections: {
    work: {
      eyebrow: "Work",
      heading: "Selected work",
      summary:
        "Nutraize leads the page: a live Flutter product with a visible scan pipeline. The supporting builds show how I handle state, timing, and recovery.",
      openCase: "Open case",
      readFullCase: "Read full case",
      screens: "Screens",
      imageCountLabel: "images",
    },
    experience: {
      eyebrow: "Experience / field guide",
      heading: "Experience",
      summary:
        "A public-safe map of the frontend surfaces I’ve worked on: mobile apps, backend and cloud foundations, and the web portal I’m building now.",
      technologiesLabel: "technologies",
    },
    approach: {
      eyebrow: "Approach / How I work",
      headingBefore: "A simple loop for",
      headingEmphasis: "better",
      headingAfter: " builds.",
      intro:
        "I move from a clear problem to a working release without losing sight of the person on the other side of the screen.",
      action: "Start a conversation",
      processLabel: "Design process",
      steps: [
        {
          number: "01",
          title: "Understand",
          description: "Get close to the user, the constraints, and the real problem.",
        },
        {
          number: "02",
          title: "Shape",
          description: "Choose the simplest architecture and flow that can do the job well.",
        },
        {
          number: "03",
          title: "Ship",
          description: "Build the smallest useful release with enough polish to earn trust.",
        },
        {
          number: "04",
          title: "Improve",
          description: "Listen to feedback, measure what matters, and make the next release better.",
        },
      ],
    },
    about: {
      eyebrow: "A little about me",
      headingBefore: "Software engineering, from",
      headingEmphasis: "screen to server.",
      headingAfter: "",
      lede:
        "I build robust mobile and web apps. Skilled in Flutter, React, and Node.js. Focused on performance, clean code, and delivering real value.",
      body:
        "From designing fluid UIs to optimizing backend databases, I handle the full lifecycle of development. Always learning, always building. Away from the screen, I'm a table tennis enthusiast — I bring the same speed and strategy to my code.",
      stampLabel: "CURIOUS\nBY DEFAULT",
    },
    contact: {
      eyebrow: "Have a product in mind?",
      headingBefore: "Let's build",
      headingEmphasis: "something people use.",
    },
  },
  footer: {
    copyright: "© 2026 Ajay Singh Rathore",
    descriptor: "Software developer · React · Flutter · Node.js",
    backToTop: "Back to top",
  },
} satisfies ProfileContent;

export const principles: readonly Principle[] = [
  {
    number: "01",
    title: "Build for the user",
    description: "Performance and polish matter because real people feel every second and every tap.",
  },
  {
    number: "02",
    title: "Keep the system clear",
    description: "Clean code, useful abstractions, and a backend that is easy to reason about.",
  },
  {
    number: "03",
    title: "Ship, learn, improve",
    description: "I like small releases, honest feedback, and the next version already in view.",
  },
];

export const skills = [
  "Flutter",
  "React Native",
  "React",
  "Node.js",
  "Supabase",
  "Google Cloud",
  "AWS",
  "Kotlin",
  "Jetpack Compose",
] as const;

export const experience: readonly Experience[] = [
  {
    period: "Present",
    role: "Software Developer",
    company: "nineti GMBH",
    description:
      "Building the frontend for a web portal that turns energy data from properties and meters into a clear, dependable workflow for the people managing it.",
    product: "Web portal frontend",
    context: "Energy data · B2B web platform",
    technologies: ["Frontend", "Web portal", "Data workflows"],
    focus: ["Property → meter views", "Dense information hierarchy", "Reliable UI states"],
    artifact: {
      label: "WEB PORTAL / PUBLIC-SAFE",
      title: "From meter data to a clear workflow",
      steps: [
        {
          title: "Session sync",
          description:
            "Auth had to survive multiple open tabs without racing itself. Moved from a single in-memory token to a BroadcastChannel-synced refresh, so one tab's silent refresh doesn't collide with another's.",
        },
        {
          title: "Cache boundaries",
          description:
            "CDN caching and client-side data caching were solving different problems and stepping on each other. Drew a clear line between what CloudFront should own and what React Query should own, so stale data and stale assets stopped being the same bug.",
        },
        {
          title: "Service worker lifecycle",
          description:
            "A stale service worker was silently serving old code after deploys. Redesigned the update lifecycle so new versions activate predictably instead of waiting on a tab close the user never does.",
        },
        {
          title: "Guided onboarding",
          description:
            "A dense B2B tool needed a first-run path without hard-coding it to one screen flow. Built a step-based tour provider that can attach to any part of the product as new features ship.",
        },
      ],
      note: "No production UI shown — this map keeps the information architecture visible without exposing unreleased work.",
    },
  },
  {
    period: "2024",
    role: "Mobile Dev Intern",
    company: "Console Kit",
    product: "Mobile app frontend",
    context: "Console Kit · React Native · Node.js / MongoDB foundations",
    description:
      "Built a React Native gaming-gear listing experience and worked across the mobile UI and supporting Node.js/MongoDB foundations.",
    technologies: ["Frontend", "React Native", "Node.js", "MongoDB"],
    artifact: {
      label: "MOBILE LISTING",
      title: "Gear → review",
      steps: ["Gaming gear", "Listing UI", "Node / MongoDB"],
      note: "A mobile listing experience with supporting server foundations.",
    },
  },
  {
    period: "2023–24",
    role: "Trainee",
    company: "Systems chapter",
    product: "Backend + cloud foundations",
    context: "Go services · REST APIs · Google Cloud",
    description: "Worked on scalable Go services, REST APIs, and the cloud-backed workflows around them.",
    technologies: ["Backend", "Google Cloud", "REST APIs"],
    artifact: {
      label: "BACKEND / CLOUD",
      title: "Request → reliable surface",
      steps: ["REST API", "Cloud workflow", "Reliable data"],
      note: "A systems chapter kept at the level of the work, not internal detail.",
    },
  },
  {
    period: "2024",
    role: "Flutter Intern",
    company: "CodSoft",
    product: "Cross-platform app builds",
    context: "CodSoft · Flutter / Dart",
    description: "Shipped three cross-platform apps, including a music player and a to-do list.",
    technologies: ["Frontend", "Flutter", "Dart"],
    artifact: {
      label: "CROSS-PLATFORM SET",
      title: "03 app builds",
      steps: ["Music player", "To-do list", "Flutter / Dart"],
      note: "Two named builds plus the broader internship chapter.",
    },
  },
];

export const profileJsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  mainEntity: {
    "@type": "Person",
    name: profile.name,
    jobTitle: profile.role,
    description: "Software developer building clear product surfaces across live web and mobile products.",
    sameAs: [profile.links.linkedIn, profile.links.github],
  },
} as const;

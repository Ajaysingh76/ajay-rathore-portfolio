export type Principle = {
  number: string;
  title: string;
  description: string;
};

export type Experience = {
  period: string;
  role: string;
  company: string;
  description: string;
  technologies: readonly string[];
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
  role: "Software Engineer",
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
    eyebrow: "Flutter engineer · live Android product · screen to server",
    heading: {
      before: "I make mobile product work",
      emphasis: "visible",
      after: ".",
    },
    intro:
      "I'm Ajay Singh Rathore — a Flutter engineer whose portfolio hot-reloads itself, backed by Nutraize, a live Android nutrition product with a 15-second scan-to-macro loop.",
    primaryAction: "Talk about a mobile product",
    secondaryAction: "See selected builds",
    focus: "Flutter · Mobile product · Systems",
    availability: "Available for work",
    year: "2026",
    scrollCue: "Scroll to explore",
  },
  artwork: {
    label: "Selected builds",
    status: "Portfolio / online",
    codeRole: "software engineer",
    codeFocus: ["mobile", "web"],
    caption: "Build the\nnext useful thing.",
  },
  marquee: ["MOBILE APPS", "FULL-STACK BUILDS", "USEFUL SYSTEMS"],
  sections: {
    work: {
      eyebrow: "Work",
      heading: "Selected work",
      summary:
        "Open a project to see the problem, constraints, decisions, stack, and the evidence behind the build.",
      openCase: "Open case",
      readFullCase: "Read full case",
      screens: "Screens",
      imageCountLabel: "images",
    },
    experience: {
      eyebrow: "Where I've worked",
      heading: "Experience",
      summary:
        "A path through mobile development, full-stack products, and the systems behind them.",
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
      headingEmphasis: "something useful.",
    },
  },
  footer: {
    copyright: "© 2026 Ajay Singh Rathore",
    descriptor: "Software engineer · Flutter · React · Node.js",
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
  "AWS",
  "Kotlin",
  "Jetpack Compose",
] as const;

export const experience: readonly Experience[] = [
  {
    period: "Present",
    role: "Software Engineer",
    company: "nineti GMBH",
    description:
      "Building high-performance mobile applications and web platforms, including an AI-powered nutrition product with Flutter, Supabase, realtime updates, async task processing, barcode scanning, and cloud-based food detection workflows.",
    technologies: ["Flutter", "Supabase", "AI/ML"],
  },
  {
    period: "2024",
    role: "Mobile Dev Intern",
    company: "Console Kit",
    description:
      "Built a React Native gaming-gear listing experience and worked across the mobile UI and supporting Node.js/MongoDB foundations.",
    technologies: ["React Native", "Node.js", "MongoDB"],
  },
  {
    period: "2023–24",
    role: "Trainee",
    company: "Airtel India",
    description: "Worked on scalable REST APIs and Agile workflows.",
    technologies: ["REST APIs", "Agile"],
  },
  {
    period: "2024",
    role: "Flutter Intern",
    company: "CodSoft",
    description: "Shipped three cross-platform apps, including a music player and a to-do list.",
    technologies: ["Flutter", "Dart"],
  },
];

export const profileJsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  mainEntity: {
    "@type": "Person",
    name: profile.name,
    jobTitle: profile.role,
    description: "Flutter engineer shipping mobile products from screen to server, including a live Android nutrition product.",
    sameAs: [profile.links.linkedIn, profile.links.github],
  },
} as const;

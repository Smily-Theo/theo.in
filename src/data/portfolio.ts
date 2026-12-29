/*
 * ============================================================
 *  ALL SITE CONTENT LIVES IN THIS FILE.
 *
 *  ADD A PROJECT: copy one object in `featured` or `projects`,
 *  change the fields, put the screenshot in public/projects/<name>.jpg
 *  (a letter placeholder shows until the file exists).
 *
 *  ADD A CERTIFICATE: put the PDF/JPG in public/certificates/ and add
 *  one object to `certificates` with category "internship" | "course" | "hackathon".
 *
 *  Set `availability: false` to hide the status pill.
 * ============================================================
 */

export type Project = {
  title: string;
  description: string;
  tech: string[];
  outcome?: string;
  image: string;
  live?: string;
  github?: string;
  note?: string;
};

export type Experience = {
  role: string;
  org: string;
  period?: string;
  description?: string;
  file?: string;
};

export type Certificate = {
  title: string;
  issuer: string;
  category: "internship" | "course" | "hackathon";
  file: string;
};

export const portfolio = {
  name: "Theo A",
  shortName: "Theo A.",
  siteUrl: "https://theo-a.vercel.app", // change to your custom domain later

  eyebrow: "WELCOME TO MY PORTFOLIO",
  heroHeading: "THEO A",
  roles: ["Full-Stack Developer", "AI Solutions Builder", "Founder, InviteKart"],
  welcome:
    "Welcome — I'm Theo, a Computer Science student from Dindigul who builds full-stack web apps, AI-powered tools, and InviteKart.",

  availability: true,
  status: "Open to internships and freelance projects",
  location: "Dindigul, Tamil Nadu, India",

  photo: "/theo.jpg",
  resume: "/resume.pdf",

  email: "smileytheo0609@gmail.com",
  whatsapp: "https://wa.me/919080431349",

  socials: {
    github: "https://github.com/Smily-Theo",
    linkedin: "https://www.linkedin.com/in/theo0609",
    instagram: "https://instagram.com/invitekart.in",
  },

  marquee: ["Python", "JavaScript", "TypeScript", "React", "Next.js", "Node.js", "Express", "Flask", "Tailwind CSS", "Git", "GitHub"],

  about: {
    paragraphs: [
      "I'm Theo, a Computer Science Engineering student at PSNA College of Engineering and Technology in Dindigul. I work on full-stack web development, Python programming, and AI-powered projects. I enjoy building practical solutions, participating in hackathons, and turning ideas into working products.",
      "Alongside my academic journey, I work as a freelance developer, helping businesses establish their online presence. I'm also building InviteKart, a digital invitation platform for modern celebrations.",
    ],
    facts: [
      { label: "Location", value: "Dindigul, Tamil Nadu" },
      { label: "Education", value: "B.E. Computer Science and Engineering" },
      { label: "College", value: "PSNA College of Engineering and Technology" },
      { label: "Status", value: "Student" },
      { label: "Availability", value: "Open to internships and freelance projects" },
    ],
  },

  skills: [
    { group: "Languages", items: ["Python", "JavaScript", "TypeScript", "C", "C++"] },
    { group: "Frontend", items: ["React", "HTML", "CSS", "Tailwind CSS", "Leaflet"] },
    { group: "Backend", items: ["Node.js", "Express", "Flask", "REST APIs", "JWT", "bcrypt"] },
    { group: "Database", items: ["SQLite", "SQL"] },
    { group: "Tools", items: ["Git", "GitHub", "VS Code", "Figma", "Vercel", "Render"] },
  ],

  featured: [
    {
      title: "SkyRoute Intelligence",
      description:
        "An intelligent flying-car route planner and vertiport network simulator for Tamil Nadu's 38 districts. Compares road journeys with eVTOL door-to-door journeys and evaluates potential takeoff and landing locations.",
      tech: ["Python API", "Vanilla JavaScript", "Leaflet"],
      outcome: "38 districts modelled · 11 unit tests",
      image: "/projects/skyroute.jpg",
      live: "https://skyroute-web.vercel.app",
      github: "https://github.com/Smily-Theo/skyRoute",
    },
    {
      title: "PATHWISE",
      description:
        "An accessible walking navigation platform that ranks routes by comfort and accessibility — stair-free paths, quieter streets, shaded sections, route explanations and community path reports. Built in approximately one hour during the Code Variant: Protocol 03 hostile-takeover round.",
      tech: ["React", "Express", "Leaflet"],
      outcome: "Built in ~1 hour · Protocol 03 finalist",
      image: "/projects/pathwise.jpg",
      live: "https://protocol-3-2.onrender.com",
      github: "https://github.com/Smily-Theo/pathwise",
      note: "Demo may take ~30s to wake",
    },
    {
      title: "Blood Connect",
      description:
        "A blood donor and hospital matching platform with role-based dashboards, JWT authentication and bcrypt password hashing.",
      tech: ["Node.js", "Express", "JavaScript"],
      outcome: "JWT auth · role dashboards",
      image: "/projects/bloodconnect.jpg",
      live: "https://bloodconnect-82zz.onrender.com",
      github: "https://github.com/Smily-Theo/blood-connect",
      note: "Demo may take ~30s to wake",
    },
  ] as Project[],

  projects: [
    {
      title: "Food Saver AI",
      description: "A web application focused on reducing food waste through an AI-powered experience.",
      tech: ["React", "Express"],
      image: "/projects/foodsaver.jpg",
      live: "https://food-saver-ai-lyart.vercel.app",
    },
    {
      title: "Code Quest",
      description: "A gamified Python learning platform designed to make programming practice more interactive.",
      tech: ["Flask", "SQLite"],
      image: "/projects/codequest.jpg",
      github: "https://github.com/Smily-Theo/code-quest",
    },
    {
      title: "Abinaya Store",
      description: "A live business website for a local studio and gift store in Dindigul.",
      tech: ["Web Development", "UI Design"],
      image: "/projects/abinaya.jpg",
      live: "https://abinayastores-dgl.vercel.app",
    },
    {
      title: "PSR Hospitals",
      description: "A professional website created for a hospital to establish its online presence and communicate its services.",
      tech: ["Web Development", "Responsive UI"],
      image: "/projects/psr.jpg",
      live: "https://psrhospitals.vercel.app",
    },
  ] as Project[],

  experience: [
    {
      role: "Founder",
      org: "InviteKart",
      period: "2026–Present",
      description: "Building digital invitation websites for weddings, birthdays, housewarmings and other celebrations.",
    },
    {
      role: "Freelance Web Developer",
      org: "Self-employed",
      period: "Present",
      description: "Websites for local businesses and practical client requirements.",
    },
    {
      role: "Python Programming Intern",
      org: "CodSoft",
      period: "September–October 2026",
      file: "/certificates/codsoft-python-internship.pdf",
    },
    {
      role: "Campus Ambassador",
      org: "SmartED Innovations",
      description: "Representing the organisation and participating in campus engagement activities.",
    },
    {
      role: "Team Lead",
      org: "Team HERZEL",
      description: "AIRA 2035 Hackathon.",
    },
  ] as Experience[],

  achievements: [
    { title: "Adoraxe Python Web Scraper Challenge", result: "Second Runner-up", file: "/certificates/adoraxe-web-scraper-second-runner-up.pdf" },
    {
      title: "Code Variant: Protocol 03",
      result: "SkyRoute shortlisted Top 50 of ~1,000 participants. Built PATHWISE in ~1 hour in the hostile-takeover round. Finished 23rd with 78.5 marks.",
      file: "/certificates/code-variant-round-1.pdf",
    },
    { title: "LaserHacks 2026", result: "CareGuard AI", file: "/certificates/laserhacks-2026-careguard-ai.pdf" },
    { title: "CRSU Hackathon 2026", result: "Applied Machine Learning", file: "/certificates/crsu-hackathon-2026.pdf" },
    { title: "Elite Coders Brain Blitz", result: "85%" },
  ] as { title: string; result: string; file?: string }[],

  // The four headline certifications
  certifications: [
    { title: "Tata Cybersecurity Analyst Job Simulation (IAM)", issuer: "Forage", file: "/certificates/forage-tata-cybersecurity.pdf" },
    { title: "Python Programming Internship", issuer: "CodSoft", file: "/certificates/codsoft-python-internship.pdf" },
    { title: "C and C++ Training", issuer: "Spoken Tutorial, IIT Bombay" },
    { title: "Python for Beginners", issuer: "Udemy", file: "/certificates/udemy-python-for-beginners.pdf" },
  ] as { title: string; issuer: string; file?: string }[],

  // Full certificate list, shown in the filterable gallery
  certificates: [
    // Internships
    { title: "Tata Cybersecurity Analyst Job Simulation (IAM)", issuer: "Forage", category: "internship", file: "/certificates/forage-tata-cybersecurity.pdf" },
    { title: "Web Development Internship", issuer: "InAmigos Foundation", category: "internship", file: "/certificates/inamigos-web-development.pdf" },
    { title: "Python Programming Internship", issuer: "CodSoft", category: "internship", file: "/certificates/codsoft-python-internship.pdf" },
    { title: "Python Development Virtual Internship", issuer: "Skyrovix IT Solutions", category: "internship", file: "/certificates/skyrovix-python-virtual-internship.pdf" },
    { title: "Python Programming Internship", issuer: "YR NOVATECH", category: "internship", file: "/certificates/yrnovatech-python-internship.pdf" },

    // Courses
    { title: "Python For Beginners Course In-Depth", issuer: "Udemy", category: "course", file: "/certificates/udemy-python-for-beginners.pdf" },
    { title: "HTML5 — From Basics to Advanced", issuer: "Udemy", category: "course", file: "/certificates/udemy-html5-basics-to-advanced.pdf" },
    { title: "Canva Design Crash Course", issuer: "Udemy", category: "course", file: "/certificates/udemy-canva-design-crash-course.pdf" },
    { title: "HTML & CSS Essentials Bootcamp", issuer: "Let's Upgrade", category: "course", file: "/certificates/letsupgrade-html-css-bootcamp.pdf" },
    { title: "Front End Development — HTML", issuer: "Great Learning Academy", category: "course", file: "/certificates/great-learning-frontend-html.pdf" },
    { title: "Front End Development — CSS", issuer: "Great Learning Academy", category: "course", file: "/certificates/great-learning-frontend-css.pdf" },

    // Hackathons & competitions
    { title: "LaserHacks 2026 — CareGuard AI (Presentation)", issuer: "Lasell University", category: "hackathon", file: "/certificates/laserhacks-2026-careguard-ai.pdf" },
    { title: "CRSU Hackathon 2026 — Applied Machine Learning", issuer: "CRSU", category: "hackathon", file: "/certificates/crsu-hackathon-2026.pdf" },
    { title: "Code Variant — Round 1 Idea Submission", issuer: "Code Variant", category: "hackathon", file: "/certificates/code-variant-round-1.pdf" },
    { title: "Python Web Scraper Challenge — Second Runner-up", issuer: "Adoraxe", category: "hackathon", file: "/certificates/adoraxe-web-scraper-second-runner-up.pdf" },
    { title: "Python Web Scraper Challenge — Participation", issuer: "Adoraxe", category: "hackathon", file: "/certificates/adoraxe-web-scraper-participation.pdf" },
    { title: "CodeNoir Hackathon 2026 — Round 1", issuer: "invoqe", category: "hackathon", file: "/certificates/codenoir-hackathon-2026.pdf" },
    { title: "HackNowa Global Hackathon 2026", issuer: "Innovation Hacks", category: "hackathon", file: "/certificates/hacknowa-global-hackathon-2026.pdf" },
    { title: "Global AI Hackathon 2026 — Participation", issuer: "Innovation Hacks", category: "hackathon", file: "/certificates/innovation-hacks-global-ai-2026.jpg" },
    { title: "Innovation Hacks Certificate", issuer: "Innovation Hacks", category: "hackathon", file: "/certificates/innovation-hacks-certificate.jpg" },
    { title: "Hackoverflow 10.0 — Aarohan", issuer: "NIT Durgapur", category: "hackathon", file: "/certificates/hackoverflow-10-aarohan.pdf" },
    { title: "Baloon National Hackathon 2026 — Round 1", issuer: "Baloon", category: "hackathon", file: "/certificates/baloon-national-hackathon-2026.pdf" },
    { title: "CodeSprint", issuer: "RANKUP", category: "hackathon", file: "/certificates/rankup-codesprint.pdf" },
    { title: "The Coding Challenge 2026", issuer: "SISTec, Bhopal", category: "hackathon", file: "/certificates/the-coding-challenge-2026.pdf" },
    { title: "Prompt Run 2026", issuer: "Frontend Arena", category: "hackathon", file: "/certificates/frontend-arena-prompt-run-2026.pdf" },
    { title: "Build Your Fest Stall", issuer: "SkyThink Tech", category: "hackathon", file: "/certificates/skythink-fest-stall.pdf" },
    { title: "EVOX 1.0", issuer: "DETOX", category: "hackathon", file: "/certificates/evox-1-detox.pdf" },
    { title: "EVOX 1.0 — Unstop Submission", issuer: "DETOX", category: "hackathon", file: "/certificates/evox-1-detox-unstop-submission.pdf" },
    { title: "CODEMATRIX 2026", issuer: "CodeMatrix Community", category: "hackathon", file: "/certificates/codematrix-2026.pdf" },
    { title: "Narayana National Hackathon 2026", issuer: "Jai Narayan Vidya Mandir", category: "hackathon", file: "/certificates/narayana-national-hackathon-2026.pdf" },
    { title: "Hemingo Hackathon", issuer: "Hemingo", category: "hackathon", file: "/certificates/hemingo-hackathon.pdf" },
  ] as Certificate[],

  invitekart: {
    heading: "Building InviteKart.",
    body: "Digital invitation websites for weddings, birthdays, housewarmings, and every celebration. Music, countdowns, galleries, maps, and RSVP — everything in one shareable link.",
    chips: ["Music", "Countdowns", "Galleries", "Maps", "RSVP"],
    // Swap this to a live demo link later, e.g. "https://demo.invitekart.in"
    link: { label: "Instagram @invitekart.in", href: "https://instagram.com/invitekart.in" },
  },

  contact: {
    heading: "Let's build something.",
    body: "Have a project, an idea, or an opportunity? I'd be happy to connect.",
  },
};

export type Portfolio = typeof portfolio;

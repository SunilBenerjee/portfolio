export const focusAreas = [
  "Backend architecture",
  "REST API design",
  "Authentication & authorization",
  "Database design & query optimization",
  "Admin panels & dashboards",
  "Real-time applications",
  "WebRTC & mediasoup",
  "Third-party integrations",
  "Payment gateways",
  "Cloud deployment",
  "Performance optimization",
  "Leading projects end-to-end",
];

export const profile = {
  name: "Sunil Benarjee",
  role: "Full Stack Software Developer",
  roleShort: "Full Stack Developer / Full Stack Engineer",
  location: "New Delhi, India",
  experience: "4+ Years",
  availability: {
    status: "Open to full-time roles",
    workModes: "On-site, Remote or Hybrid",
  },
  education: {
    degree: "MCA",
    institute: "IGNOU",
    completed: "December 2024",
  },
  github: "https://github.com/SunilBenerjee",
  linkedin: "https://www.linkedin.com/in/sunil-benerjee-3a90b21b3",
  resume: "/Sunil-Benarjee-Resume.pdf",
  email: "sunil.benerjee730@gmail.com",
  headline: "Building scalable web applications and real-world software systems.",
  subheadline:
    "Full Stack Developer with 4+ years of experience leading and building production applications with Laravel, Node.js, Next.js, Vue.js, real-time communication (WebRTC, mediasoup), cloud infrastructure and third-party APIs.",
  about: [
    "I'm a Full Stack Software Developer based in New Delhi, India, with 4+ years of experience designing and building production web applications — from backend architecture to polished, responsive frontends.",
    "On most of my projects I've been the lead developer, owning the full development lifecycle: designing REST APIs, modeling databases, implementing authentication and role-based access, and building the admin panels teams rely on daily. I've built a real-time video classroom system on mediasoup, integrated payment gateways like Razorpay and Paytm, connected WhatsApp and telephony APIs into business workflows, and deployed applications on AWS with S3 and CloudFront.",
    "Whether it's a university ERP, a travel booking engine, a lead-management system or a real-time communication layer, my focus stays the same: understand the problem deeply, design for maintainability, and ship systems that hold up in production.",
  ],
} as const;

export const education = [
  {
    degree: "Master of Computer Applications (MCA)",
    institute: "Indira Gandhi National Open University (IGNOU), New Delhi",
    completed: "December 2024",
  },
  {
    degree: "Bachelor of Computer Applications (BCA)",
    institute: "Indira Gandhi National Open University (IGNOU), New Delhi",
    completed: "December 2021",
  },
] as const;

export type Certification = {
  name: string;
  issuer: string;
  year?: string;
  url?: string;
};

export const certifications: Certification[] = [
  {
    name: "Laravel Course Certificate",
    issuer: "Udemy",
  },
];

export type Testimonial = {
  quote: string;
  name: string;
  role: string;
  company: string;
};

// Real quotes only (e.g. copied from LinkedIn recommendations, with permission).
// The Testimonials section stays hidden while this list is empty.
export const testimonials: Testimonial[] = [];

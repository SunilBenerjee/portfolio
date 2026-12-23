export type SkillCategory = {
  title: string;
  description: string;
  skills: string[];
};

export const skillCategories: SkillCategory[] = [
  {
    title: "Backend",
    description: "Server-side architecture, APIs and business logic",
    skills: [
      "PHP",
      "Laravel",
      "Node.js",
      "Express.js",
      "REST API Design",
      "Microservices",
      "Passport / Sanctum",
    ],
  },
  {
    title: "Frontend",
    description: "Interfaces and client-side applications",
    skills: [
      "JavaScript",
      "TypeScript",
      "React",
      "Next.js",
      "Vue.js",
      "AngularJS",
      "Blade",
      "Tailwind CSS",
    ],
  },
  {
    title: "Databases & Search",
    description: "Data modeling, storage, caching and search",
    skills: [
      "MySQL",
      "PostgreSQL",
      "MongoDB",
      "DynamoDB",
      "Elasticsearch",
      "Redis",
      "Memcached",
    ],
  },
  {
    title: "Real-Time & Communication",
    description: "Live, low-latency systems",
    skills: ["WebSocket", "WebRTC", "mediasoup", "Audio/Video Streaming"],
  },
  {
    title: "Cloud, Tools & Practices",
    description: "Deployment, workflow and engineering practices",
    skills: ["AWS", "S3", "CloudFront", "VPS", "Git", "TDD", "Agile / Scrum"],
  },
  {
    title: "APIs & Integrations",
    description: "Third-party and business-critical integrations",
    skills: [
      "REST APIs",
      "Razorpay",
      "Paytm",
      "GDS / Travel APIs",
      "WhatsApp APIs",
      "Telephony APIs",
    ],
  },
];

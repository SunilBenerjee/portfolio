export type ExperienceItem = {
  company: string;
  role: string;
  period: string;
  location: string;
  current?: boolean;
  stack: string[];
  points: string[];
};

export const experience: ExperienceItem[] = [
  {
    company: "Volmint Technologies",
    role: "Software Developer (Full Stack)",
    period: "February 2024 – Present",
    location: "New Delhi, India",
    current: true,
    stack: ["Laravel", "Node.js", "Next.js", "mediasoup", "MySQL", "DynamoDB", "Elasticsearch", "AWS"],
    points: [
      "Designed and deployed a real-time LMS video conferencing system on mediasoup, enabling low-latency, multi-participant video and audio classrooms for students and lecturers",
      "Lead developer on education, ERP and business platforms, owning the full development lifecycle from architecture to production",
      "Designed backend structures using MySQL for relational transactions, DynamoDB for fast session management and Elasticsearch for search indexing",
      "Optimized performance with query tuning, indexing strategies and asynchronous job processing to handle high-concurrency traffic spikes",
      "Integrated WhatsApp, browser-based telephony and payment gateways into lead-management and business workflows",
      "Standardized development workflows by introducing clean architecture patterns and reusable frontend component libraries",
    ],
  },
  {
    company: "Aarohi Systems Pvt. Ltd.",
    role: "Laravel Developer",
    period: "October 2023 – January 2024",
    location: "New Delhi, India",
    stack: ["Laravel", "PHP", "MySQL", "REST APIs", "Blade"],
    points: [
      "Engineered core logistics modules, including automated order management and real-time shipment tracking",
      "Developed RESTful APIs powering mobile applications with reliable data synchronization",
      "Built secure admin dashboards in Laravel Blade with role-based access control (RBAC) and strict data validation",
    ],
  },
  {
    company: "Travelsees",
    role: "PHP Developer",
    period: "October 2022 – September 2023",
    location: "New Delhi, India",
    stack: ["PHP", "MySQL", "MongoDB", "GDS APIs", "Payment Gateways"],
    points: [
      "Developed full-cycle flight and hotel booking engines handling multi-vendor search, pricing and booking workflows",
      "Integrated third-party GDS and payment gateway APIs with robust error handling and fallbacks for reliable bookings",
      "Used MongoDB to store high volumes of semi-structured API logs while keeping a MySQL transactional core",
    ],
  },
  {
    company: "Panel Software Solutions",
    role: "PHP Developer Intern",
    period: "September 2021 – December 2021",
    location: "New Delhi, India",
    stack: ["Core PHP", "MySQL"],
    points: [
      "Contributed to backend logic for web applications using Core PHP and MySQL",
      "Worked on database CRUD operations and optimized legacy code",
    ],
  },
];

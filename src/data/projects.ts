export type Challenge = {
  title: string;
  solution: string;
};

export type Project = {
  slug: string;
  title: string;
  category: string;
  /** Only set where the role is confirmed. */
  role?: string;
  description: string;
  problem: string;
  approach: string[];
  challenges: Challenge[];
  stack: string[];
  features: string[];
  /** A real, measured result. Leave empty rather than estimate. */
  outcome?: string;
  gradient: string;
  github?: string;
  demo?: string;
};

export const projects: Project[] = [
  {
    slug: "realtime-video-communication",
    title: "Real-Time Video Classroom System",
    category: "Real-Time Engineering",
    role: "Lead Developer",
    description:
      "A scalable real-time video platform built on an SFU architecture with mediasoup, powering live LMS classrooms for students and lecturers.",
    problem:
      "Peer-to-peer WebRTC doesn't scale past a handful of participants: every browser has to upload its stream to every other browser. Live classes needed many students in one room, with screen sharing and recordings, without depending on each student's bandwidth.",
    approach: [
      "Chose an SFU (Selective Forwarding Unit) design with mediasoup, so each participant uploads one stream to the server and the server forwards it to everyone else",
      "Built a Node.js signaling layer over WebSocket to negotiate transports, producers and consumers between browsers and the media server",
      "Stored session recordings on AWS S3 so classes can be replayed after they end",
      "Integrated the video layer into the LMS, so live classes are scheduled and joined from the same platform students already use",
    ],
    challenges: [
      {
        title: "Scaling beyond peer-to-peer",
        solution:
          "Moved from mesh WebRTC to an SFU, so a participant's upload cost stays the same however many people join the room.",
      },
      {
        title: "Keeping latency low",
        solution:
          "Routed media through mediasoup workers and kept signaling lightweight, so audio and video stay in sync for real-time teaching.",
      },
      {
        title: "Reliable recordings",
        solution:
          "Recorded sessions on the server side and uploaded them to S3, instead of relying on each participant's browser.",
      },
    ],
    stack: ["WebRTC", "mediasoup", "Node.js", "WebSocket", "AWS S3"],
    features: [
      "SFU architecture for multi-participant video and audio",
      "Live classes for students and lecturers",
      "Screen sharing",
      "Session recording stored on AWS S3",
      "Designed for many concurrent sessions",
    ],
    gradient: "from-violet-500/20 via-purple-500/10 to-transparent",
  },
  {
    slug: "lms-education-platform",
    title: "LMS / Education Platform",
    category: "Education Platform",
    role: "Lead Developer",
    description:
      "A learning management platform combining course delivery with a secure, verified examination system.",
    problem:
      "Online learning needs more than video delivery. To be trusted at scale, it needs verifiable exams, scheduling and identity checks.",
    approach: [
      "Modeled courses, students, exams and results as separate modules with clear API boundaries",
      "Built exam scheduling and automated result processing, so results are available without manual work",
      "Added student verification and proctoring-related checks during exams",
      "Built admin workflows for managing content, users and exams",
    ],
    challenges: [
      {
        title: "Exam integrity",
        solution:
          "Added student verification and proctoring-related checks to the exam flow, so online exams can be trusted.",
      },
      {
        title: "Exam-time traffic spikes",
        solution:
          "Many students start an exam at the same moment, so the exam APIs were designed and indexed for those peaks rather than for average traffic.",
      },
    ],
    stack: ["Next.js", "Node.js", "Express.js", "MongoDB"],
    features: [
      "Student management and course/learning workflows",
      "Examination modules with exam scheduling",
      "Automated exam result processing",
      "Student verification during examinations",
      "Proctoring-related functionality",
      "Admin workflows for content and user management",
    ],
    gradient: "from-emerald-500/20 via-teal-500/10 to-transparent",
  },
  {
    slug: "university-management-system",
    title: "University Management System (ERP)",
    category: "Education Platform",
    description:
      "A university ERP built as a Laravel and AngularJS single-page application, covering academic records, administration and role-based access.",
    problem:
      "University staff needed one system for academic and administrative work, and heavy operations such as generating student transcripts were slow under real data volumes.",
    approach: [
      "Built the application as a single-page app with AngularJS on the frontend and Laravel APIs on the backend",
      "Customized role-based access control (RBAC) so each type of staff sees only what their role allows",
      "Profiled the slowest reports and added targeted database indexes and query changes",
    ],
    challenges: [
      {
        title: "Slow transcript generation",
        solution:
          "Tuned the underlying queries and added indexes for the transcript workload, cutting transcript generation load times by 40%.",
      },
      {
        title: "Fine-grained permissions",
        solution:
          "Extended the RBAC model so access can be controlled per role and per module rather than with a few fixed user types.",
      },
    ],
    stack: ["Laravel", "AngularJS", "MySQL", "REST APIs"],
    features: [
      "Single-page application with Laravel APIs",
      "Customized role-based access control",
      "Academic records and transcript generation",
      "Query and index optimization for heavy reports",
    ],
    outcome: "Transcript generation load times reduced by 40%.",
    gradient: "from-sky-500/20 via-cyan-500/10 to-transparent",
  },
  {
    slug: "lead-management-communication-system",
    title: "Lead Management & Communication System",
    category: "Business Systems",
    role: "Lead Developer",
    description:
      "A business management system with calling and WhatsApp built directly into the lead workflow.",
    problem:
      "Sales teams lose time switching between their CRM and separate calling and messaging apps. Building telephony and WhatsApp into lead management removes that switching.",
    approach: [
      "Built lead, team and agent management with assignment rules in Laravel",
      "Integrated a telephony API for browser-based calling, with call history and recordings attached to each lead",
      "Integrated WhatsApp APIs so agents can message leads without leaving the system",
      "Used WebSocket with Node.js for real-time updates to agents",
    ],
    challenges: [
      {
        title: "One timeline per lead",
        solution:
          "Calls, recordings and WhatsApp messages from different providers are stored against the lead, so the whole history is in one place.",
      },
      {
        title: "Real-time agent updates",
        solution:
          "Pushed assignment and call events to agents over WebSocket instead of making them refresh the page.",
      },
    ],
    stack: ["Laravel", "Node.js", "MySQL", "WebSocket", "WhatsApp APIs", "Telephony APIs"],
    features: [
      "Lead management and team management",
      "Agent assignment and agent management",
      "Browser-based calling",
      "Call history and call recording",
      "WhatsApp integration for direct communication",
      "Telephony API integration",
    ],
    gradient: "from-orange-500/20 via-amber-500/10 to-transparent",
  },
  {
    slug: "school-management-system",
    title: "School Management System",
    category: "Education Platform",
    role: "Lead Developer",
    description:
      "A large-scale education-management platform handling the full academic lifecycle across six user roles.",
    problem:
      "Schools need a single system to coordinate admins, staff, students and parents, replacing fragmented spreadsheets and manual processes with one authenticated, role-based platform.",
    approach: [
      "Designed a role model for Super Admin, Admin, Employee, Student, Parent and Guest, enforced on every API route",
      "Built the frontend with Next.js and the API with Node.js, Express.js and MongoDB (Mongoose)",
      "Built examination scheduling and results as a dedicated module",
    ],
    challenges: [
      {
        title: "Six roles, one system",
        solution:
          "Centralized authorization so every route checks the user's role the same way, instead of ad-hoc checks in each feature.",
      },
      {
        title: "Replacing manual processes",
        solution:
          "Modeled the school's real administrative workflows as features, so staff could move off spreadsheets.",
      },
    ],
    stack: ["Next.js", "Node.js", "Express.js", "MongoDB", "Mongoose"],
    features: [
      "Multi-role access: Super Admin, Admin, Employee, Student, Parent, Guest",
      "Role-based authentication and authorization",
      "Student management and record-keeping",
      "Examination system with scheduling and results",
      "Administrative workflow management",
    ],
    gradient: "from-blue-500/20 via-indigo-500/10 to-transparent",
  },
  {
    slug: "flight-hotel-booking-engine",
    title: "Flight & Hotel Booking Engine",
    category: "Travel Technology",
    description:
      "A high-traffic travel portal with real-time multi-vendor search, live pricing and automated checkout.",
    problem:
      "Travel prices and availability change constantly and come from many suppliers. The portal had to search several vendors at once, show live prices and complete bookings reliably even when a supplier failed.",
    approach: [
      "Integrated multiple third-party GDS and supplier APIs behind one search and booking flow",
      "Built live pricing and automated checkout with payment gateway integration",
      "Added error handling and fallbacks around each supplier, so one failing vendor doesn't break a search or booking",
      "Stored high volumes of semi-structured API logs in MongoDB, while bookings stayed in a MySQL transactional core",
    ],
    challenges: [
      {
        title: "Unreliable third-party suppliers",
        solution:
          "Wrapped each GDS and supplier call with error handling and fallbacks, keeping bookings available when individual providers failed.",
      },
      {
        title: "Logs vs. transactions",
        solution:
          "Split storage by need: MongoDB for large, flexible API logs and MySQL for bookings and payments that require strict consistency.",
      },
    ],
    stack: ["PHP", "MySQL", "MongoDB", "GDS APIs", "Payment Gateways"],
    features: [
      "Real-time multi-vendor flight and hotel search",
      "Live pricing",
      "Automated checkout and payments",
      "Multi-vendor booking workflows",
      "API log storage for debugging and auditing",
    ],
    gradient: "from-cyan-500/20 via-sky-500/10 to-transparent",
  },
  {
    slug: "ecommerce-platform",
    title: "E-Commerce Platform",
    category: "Business Systems",
    role: "Lead Developer",
    description:
      "A full e-commerce system with an admin dashboard for managing products, orders and customers.",
    problem:
      "Online stores need a reliable backend for catalog, orders and payments, with an admin experience that makes day-to-day operations simple.",
    approach: [
      "Built the catalog, order and customer modules in Laravel with a MySQL database",
      "Exposed REST APIs used by both the storefront and the admin dashboard",
      "Integrated Razorpay and Paytm for online payments",
    ],
    challenges: [
      {
        title: "Payment and order consistency",
        solution:
          "Confirmed orders from the payment gateway's response, so an order is only marked paid when the payment actually succeeded.",
      },
      {
        title: "One API, two clients",
        solution:
          "Designed shared REST APIs for the storefront and the admin dashboard, so business rules live in one place.",
      },
    ],
    stack: ["Laravel", "MySQL", "REST APIs", "Razorpay", "Paytm"],
    features: [
      "Product management",
      "Order management",
      "Customer management",
      "Payment gateway integration",
      "Admin dashboard",
      "API integration for storefront and admin",
    ],
    gradient: "from-rose-500/20 via-pink-500/10 to-transparent",
  },
];

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}

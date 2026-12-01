/* ==========================================================================
   All site content lives here. Edit this file, not the components.
   Every project fact below was checked against the live page on 30 Nov 2026
   (see PORTFOLIO_AUDIT.md). Lines marked CONFIRM still need Faizan's OK.
   ========================================================================== */

export const SITE_URL = "https://faizan-one-eta.vercel.app";

export const profile = {
  name: "Faizan",
  roles: ["Full-stack developer", "Backend & AI engineer", "Infrastructure & systems engineer"],
  location: "Karachi, Pakistan",
  timeZone: "Asia/Karachi",
  headline: "I build digital systems that work beyond the interface.",
  intro:
    "I engineer web applications, intelligent business systems and reliable infrastructure, from the screens people use to the backend systems that power them.",
  description:
    "Faizan is a full-stack developer in Karachi building web applications, backend systems, AI integrations and infrastructure monitoring for the Al-Khair education network.",
};

/** Leave a value empty to hide it. Never put a guessed address here. */
export const contact = {
  email: "", // CONFIRM: the address to publish
  linkedin: "", // CONFIRM: full profile URL
  github: "https://github.com/Rao-Faizan",
};

export const about = {
  lead:
    "I'm a full-stack developer at Al-Khair Institute of Technology in Karachi. For about two years I've built the platforms students, teachers and staff sign in to every day.",
  body: [
    "Most of my work sits where the interface meets everything behind it: the API that answers a request, the database that holds the record, the integration that moves data between systems, and the server that has to stay up while all of it happens.",
    "That is why I work across the whole lifecycle rather than one layer of it. A form is only finished when its data is validated on the server, stored correctly, and still there after the next deployment.",
    "Right now I'm going deeper on backend engineering, AI integrations and infrastructure: a monitoring and security system for our servers, and a CMS that lets teams publish without waiting on a developer.",
  ],
};

export const lifecycle = [
  { layer: "Interface", text: "Responsive screens that work on the phones students actually own." },
  { layer: "APIs", text: "Endpoints, authentication and the rules that protect the data." },
  { layer: "Databases", text: "Schemas and queries that keep records correct and fast to find." },
  { layer: "Integrations", text: "AI services, third-party APIs and the glue between internal systems." },
  { layer: "Deployment", text: "Linux servers, containers and the monitoring that keeps them up." },
];

export type Shot = { src: string; alt: string };
export type Project = {
  slug: string;
  name: string;
  category: string;
  url: string;
  urlLabel: string;
  summary: string;
  role: string; // CONFIRM per project
  stack: string[];
  focus: string; // engineering focus, derived from what the live product shows
  features: string[]; // only things visible on the live page
  note?: string; // honesty label shown with the screenshot
  desktop: Shot;
  mobile: Shot;
  context: string[]; // case-study page paragraphs
};

export const projects: Project[] = [
  {
    slug: "ait-website",
    name: "Al-Khair Institute of Technology",
    category: "Institute website",
    url: "https://ait.iak.ngo/",
    urlLabel: "ait.iak.ngo",
    summary:
      "The public website for AIT, where prospective students browse courses by campus, follow the admissions process and verify certificates.",
    role: "Full-stack development",
    stack: ["Next.js", "React", "TypeScript"],
    focus:
      "Turning a course catalogue that differs by branch into one site, and giving every issued certificate a public verification page.",
    features: [
      "Course catalogue filtered by campus branch",
      "Admissions process and a guide to the entry test",
      "Public certificate verification",
      "Affiliations, contact and an on-page chat widget",
    ],
    desktop: { src: "/work/ait.jpg", alt: "AIT website home page with the headline Build Skills. Build Your Future. and course buttons" },
    mobile: { src: "/work/ait-m.jpg", alt: "AIT website on a phone" },
    context: [
      "AIT runs technology courses across more than one Al-Khair campus. The site is the first place a student or parent meets the institute, so it has to answer three questions quickly: what can I study, where, and how do I get in.",
      "Courses are grouped by branch, admissions is written as a step-by-step process with a separate guide for the entry test, and certificates issued by AIT can be checked publicly, so an employer can confirm a credential without contacting the institute.",
    ],
  },
  {
    slug: "ait-lms",
    name: "AIT Learning Management System",
    category: "Web application",
    url: "https://lms.iak.ngo/",
    urlLabel: "lms.iak.ngo",
    summary:
      "The LMS students and staff sign in to for their courses. Students track grades, attendance and course completion in one place.",
    role: "Full-stack development",
    stack: ["Next.js", "React", "TypeScript", "REST APIs"],
    focus:
      "One sign-in that accepts an email, a student ID or a CNIC, and separate experiences for students and staff behind it.",
    features: [
      "Sign-in by email, student ID or CNIC",
      "Separate student and staff access",
      "Progress view for grades, attendance and completion",
      "Password recovery",
    ],
    note: "Public sign-in screen. Everything behind it holds student data and stays private.",
    desktop: { src: "/work/lms.jpg", alt: "AIT LMS sign-in page with an illustration of students learning" },
    mobile: { src: "/work/lms-m.jpg", alt: "AIT LMS sign-in page on a phone" },
    context: [
      "Students arrive with different identifiers: some remember their email, others only have the student ID printed on their card, others use their national CNIC. The sign-in accepts all three.",
      "Behind the sign-in, students and staff see different tools. The screens themselves contain student records, so this page shows only the public entrance.",
    ],
  },
  {
    slug: "newton-ams",
    name: "Newton AMS",
    category: "Academic management system",
    url: "https://ams.iak.ngo/login",
    urlLabel: "ams.iak.ngo",
    summary:
      "A management-only system for AIT's academic operations, including attendance and reporting on student performance.", // CONFIRM naming
    role: "Full-stack development",
    stack: ["Next.js", "React", "TypeScript", "REST APIs"],
    focus:
      "Restricting access to management staff only, and reporting on attendance and student performance across classes.",
    features: [
      "Management-only access, accounts created by an administrator",
      "Attendance records and reports", // CONFIRM: from the brief, not visible publicly
      "Student performance analytics",
      "Self-service password reset",
    ],
    note: "Public sign-in screen. Internal dashboards are private.",
    desktop: { src: "/work/ams.jpg", alt: "Newton academic management system sign-in page" },
    mobile: { src: "/work/ams-m.jpg", alt: "Newton AMS sign-in page on a phone" },
    context: [
      "Newton is for the people who run AIT's classes, not for students. There is no public sign-up: an administrator creates each account, and the sign-in page says so.",
      "Because it reports on individual students, nothing past the sign-in screen is shown here.",
    ],
  },
  {
    slug: "lingo-lab",
    name: "Al-Khair Lingo Lab",
    category: "Learning app",
    url: "https://all.iak.ngo/",
    urlLabel: "all.iak.ngo",
    summary:
      "An English learning app for children. Lessons become games, and a plant grows on the learner's map as their skills improve.",
    role: "Full-stack development",
    stack: ["Next.js", "React", "TypeScript"],
    focus:
      "Saving each learner's progress to an account so the map, games and growth carry over between sessions.",
    features: [
      "Learner accounts with sign-up and login",
      "Adventure map of lessons",
      "Language games and challenges",
      "Plant-based progression that grows with skill",
    ],
    desktop: { src: "/work/lingolab.jpg", alt: "Al-Khair Lingo Lab home page: Turn learning into, with a tree and a penguin mascot" },
    mobile: { src: "/work/lingolab-m.jpg", alt: "Al-Khair Lingo Lab on a phone" },
    context: [
      "Lingo Lab is built for younger learners, so progress is something they can see rather than a percentage: lessons sit on an adventure map, and finishing them grows a plant.",
      "Every learner signs up for an account, so their place on the map belongs to them rather than to one browser.",
    ],
  },
  {
    slug: "habbah",
    name: "Habbah Educational Trust",
    category: "Nonprofit website",
    url: "https://habbah.vercel.app/",
    urlLabel: "habbah.vercel.app",
    summary:
      "A bilingual English and Urdu website for a Karachi trust that supports students through scholarships, interest-free university loans and mentorship.",
    role: "Design and development", // CONFIRM
    stack: ["Next.js", "React", "TypeScript"],
    focus:
      "Serving the same content in English and Urdu, including Urdu's right-to-left script, without maintaining two separate sites.",
    features: [
      "English and Urdu language switch",
      "Pages for three programme pathways, including Qarz-e-Hasna loans",
      "Student stories, partners and team",
      "Apply and contact calls to action",
    ],
    desktop: { src: "/work/habbah.jpg", alt: "Habbah home page: Small Seeds. Lasting Growth. with an illustrated wheat plant" },
    mobile: { src: "/work/habbah-m.jpg", alt: "Habbah website on a phone" },
    context: [
      "Habbah's audience includes students and families who read Urdu first. The site switches between English and Urdu, which means more than swapping strings, because Urdu is written right to left.",
      "Each of the trust's three pathways has its own page, and every page leads to the same two actions: apply, or get in touch.",
    ],
  },
  {
    slug: "site-builder",
    name: "Site builder",
    category: "Builder demo",
    url: "https://builder-site-one.vercel.app/",
    urlLabel: "builder-site-one.vercel.app",
    summary:
      "A website assembled from reusable sections. The live demo is a luxury real-estate site for a fictional developer.",
    role: "Development",
    stack: ["Next.js", "React", "TypeScript"],
    focus:
      "Building sections that are independent enough to recombine into a new site: listings, tabs, gallery, testimonials and forms.",
    features: [
      "Project listings with a projects dropdown in the navigation",
      "Tabbed amenities, gallery and testimonial carousel",
      "Enquiry form with project selection and consent",
      "Newsletter sign-up",
    ],
    note: "Demo content. The brand, phone number and email are samples, not a real client.",
    desktop: { src: "/work/builder.jpg", alt: "Demo real-estate site built with the site builder: Crafting Landmarks, Defining Lifestyles." },
    mobile: { src: "/work/builder-m.jpg", alt: "Site builder demo on a phone" },
    context: [
      "The builder's output is a complete marketing site made of sections that can be reordered and reused: listings, amenities, gallery, testimonials and an enquiry form.",
      "The demo uses a fictional property developer so every section can be seen working together. Its names, phone number and email are placeholders.",
    ],
  },
  {
    slug: "internative-tech",
    name: "InterNative Tech",
    category: "Company website",
    url: "https://www.internativetech.com/",
    urlLabel: "internativetech.com",
    summary:
      "The website for a software studio that builds AI, ERP, SaaS, mobile and cloud products.",
    role: "Development", // CONFIRM
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
    focus:
      "A multi-page company site with service, training and portfolio sections, a light and dark theme, and spam-protected sign-ups.",
    features: [
      "Service pages for each capability",
      "Training and certifications section",
      "Portfolio of client work",
      "Light and dark theme, newsletter protected by reCAPTCHA",
    ],
    desktop: { src: "/work/internative.jpg", alt: "InterNative Tech home page: We build the software that runs your business." },
    mobile: { src: "/work/internative-m.jpg", alt: "InterNative Tech website on a phone" },
    context: [
      "InterNative Tech presents several distinct offers (AI and automation, ERP, SaaS, cloud and mobile) plus a training programme, so the site is organised around services rather than a single landing page.",
      "Sign-up forms are protected by reCAPTCHA, and the whole site supports a light and a dark theme.",
    ],
  },
];

export const building = [
  {
    title: "Infrastructure monitoring & security",
    text: "One system that watches every Al-Khair server: health, uptime and suspicious activity, with alerts that reach the right person before users notice.",
    points: ["Server health", "CPU, memory and disk metrics", "Uptime checks", "Alerting", "Security monitoring and login audit"],
  },
  {
    title: "Content management system",
    text: "A CMS so Al-Khair's teams can publish pages, news and notices across their sites without waiting on a developer.",
    points: ["Content publishing", "Role-based access", "Multi-site management", "Media library", "Approval workflows"],
  },
];

export const expertise = [
  { area: "Frontend", tools: ["React", "Next.js", "TypeScript", "JavaScript", "Tailwind CSS"], evidence: "Every project in Selected work is a Next.js application." },
  { area: "Backend", tools: ["Python", "Django", "FastAPI", "Node.js", "NestJS", "REST APIs"], evidence: "Authentication and data behind the LMS and Newton AMS." },
  { area: "Databases", tools: ["PostgreSQL", "MySQL"], evidence: "Student, course and attendance records." },
  { area: "AI & integrations", tools: ["AI APIs", "Chatbot integrations", "Intelligent workflows", "LLM-based applications"] },
  { area: "Infrastructure", tools: ["Linux", "Docker", "Nginx", "Monitoring", "Deployment", "Server operations"], evidence: "The monitoring system in Currently building." },
  { area: "Tools", tools: ["Git", "GitHub", "VS Code", "Postman"] },
];

export const approach = [
  { step: "Understand", text: "Start from the actual problem: who uses this, what they do today, and what breaks." },
  { step: "Architect", text: "Plan the application structure, the data model and the integrations before writing screens." },
  { step: "Engineer", text: "Build the frontend and backend together, so every screen is backed by real validation." },
  { step: "Integrate", text: "Connect services, third-party APIs and infrastructure, and make the seams observable." },
  { step: "Improve", text: "Test, monitor in production and refine based on what real users run into." },
];

export const experience = {
  org: "Al-Khair Institute of Technology (AIT)",
  place: "Karachi",
  title: "Full-stack developer", // CONFIRM exact title
  span: "About two years",
  responsibilities: [
    "Develop the educational platforms and portals AIT's students, teachers and staff use.",
    "Build and maintain backend services and APIs, including authentication and data access.",
    "Design database schemas and integrate applications with them.",
    "Build a CMS for publishing across Al-Khair's sites.",
    "Monitor servers and provide operational support for systems in daily use.",
    "Work directly with the people who use these systems and their operational requirements.",
  ],
};

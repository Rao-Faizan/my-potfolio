/* =====================================================
   Apna saara content yahan edit karein.
   Edit all of your content in this one file.
   ===================================================== */

export const NAME = "Faizan";
export const ROLE = "Full-stack and Infrastructure Developer";
export const DESCRIPTION =
  "Faizan builds portals, learning systems and the server monitoring behind the Al-Khair education network in Karachi.";

// TODO: apna asli email aur profile links yahan likhein
export const EMAIL = "you@example.com";
export const SOCIALS: { label: string; url: string }[] = [
  { label: "GitHub", url: "https://github.com/your-username" },
  { label: "LinkedIn", url: "https://www.linkedin.com/in/your-profile" },
  { label: "InterNative Tech", url: "https://www.internativetech.com/" },
];

export const ROTATE = ["online.", "secure.", "fast.", "watched."];

export const STACK_WORDS = [
  "React", "Next.js", "Node.js", "NestJS", "PostgreSQL",
  "Docker", "Linux", "Nginx", "Prometheus", "Grafana",
];
export const FOCUS_WORDS = ["Full stack", "Infrastructure", "Security", "Monitoring", "CMS", "Portals"];

export const ABOUT =
  "I work across the whole stack, from the screens people tap on to the servers underneath. Most of what I build is used by students, teachers and staff every single day, so I care about systems that load fast, stay up, and stay secure. Right now that means a CMS for Al-Khair's teams and a monitoring and security system that watches every server we run.";

export type ProjectLayout = "site" | "app" | "table" | "tiles";
export type Project = {
  name: string;
  domain: string;
  url: string;
  kind: string;
  layout: ProjectLayout;
  a: string; // cover gradient colour 1
  b: string; // cover gradient colour 2
  text: string;
  tags: string[];
};

export const PROJECTS: Project[] = [
  {
    name: "Al-Khair Institute of Technology", domain: "ait.iak.ngo", url: "https://ait.iak.ngo/",
    kind: "Institute website", layout: "site", a: "#8B5CF6", b: "#22D3EE",
    text: "Public website for Al-Khair's technology institute, with programmes, admissions and news for students and parents.",
    tags: ["Website", "Admissions", "Responsive"],
  },
  {
    name: "Learning management system", domain: "lms.iak.ngo", url: "https://lms.iak.ngo/",
    kind: "Web app", layout: "app", a: "#6366F1", b: "#34D399",
    text: "The portal where students open their courses, materials and assignments, and teachers run their classes.",
    tags: ["LMS", "Auth", "Dashboards"],
  },
  {
    name: "Attendance management system", domain: "ams.iak.ngo", url: "https://ams.iak.ngo/",
    kind: "Web app", layout: "table", a: "#EC4899", b: "#8B5CF6",
    text: "Records and reports attendance across classes and staff, replacing paper registers.",
    tags: ["Attendance", "Reports", "Roles"],
  },
  {
    name: "Al-Khair portals hub", domain: "all.iak.ngo", url: "https://all.iak.ngo/",
    kind: "Portal", layout: "tiles", a: "#22D3EE", b: "#3B82F6",
    text: "One entry point that brings all of Al-Khair's portals and services together.",
    tags: ["Portal", "SSO-ready", "Navigation"],
  },
  {
    name: "Habbah Educational Trust", domain: "habbah.vercel.app", url: "https://habbah.vercel.app/",
    kind: "Nonprofit website", layout: "site", a: "#F59E0B", b: "#10B981",
    text: "Bilingual English and Urdu site for a Karachi trust offering scholarships, interest-free university loans and mentorship.",
    tags: ["Bilingual", "Nonprofit", "Next.js"],
  },
  {
    name: "Site builder", domain: "builder-site-one.vercel.app", url: "https://builder-site-one.vercel.app/",
    kind: "Web app", layout: "tiles", a: "#A855F7", b: "#F43F5E",
    text: "A tool for putting websites together from ready-made sections.",
    tags: ["Builder", "Drag and drop", "Vercel"],
  },
  {
    name: "InterNative Tech", domain: "internativetech.com", url: "https://www.internativetech.com/",
    kind: "Agency website", layout: "site", a: "#0EA5E9", b: "#8B5CF6",
    text: "Website for a digital agency building web, mobile and enterprise software, AI automation and cloud DevOps.",
    tags: ["Agency", "Marketing site"],
  },
];

export const IN_PROGRESS = [
  {
    title: "Infrastructure monitoring and security",
    text: "One system that watches every Al-Khair server: health, uptime and suspicious activity, with alerts that reach the right person before users notice anything.",
    points: ["CPU, memory, disk", "Uptime checks", "Instant alerts", "Intrusion detection", "Login audit"],
  },
  {
    title: "Content management system",
    text: "A CMS so Al-Khair's teams can publish pages, news and notices across their sites without waiting on a developer.",
    points: ["Roles and approvals", "Multi-site", "Media library", "Page history"],
  },
];

import {
  Activity,
  BarChart3,
  Bot,
  Brain,
  BriefcaseBusiness,
  CircleDollarSign,
  Code2,
  Database,
  FileText,
  Lightbulb,
  MapPin,
  Network,
  Pencil,
  Rocket,
  Search,
  ShieldCheck,
  Target,
  TrendingUp,
  Users,
  Workflow,
} from "lucide-react";

export const navItems = [
  { label: "What We Do", href: "#what-we-do" },
  { label: "Expertise", href: "#expertise" },
  { label: "Our Work", href: "#work" },
  { label: "How We Work", href: "#how-we-work" },
  { label: "About", href: "#about" },
  { label: "Insights", href: "#insights" },
];

export const heroInputs = [
  { label: "Data", icon: Database },
  { label: "Documents", icon: FileText },
  { label: "Systems", icon: Workflow },
  { label: "People", icon: Users },
];

export const heroExperts = [
  { label: "Finance", icon: CircleDollarSign },
  { label: "Operations", icon: Workflow },
  { label: "Customer Experience", icon: Users },
  { label: "Revenue", icon: BarChart3 },
  { label: "Technology", icon: Code2 },
  { label: "Strategy", icon: Target },
];

export const heroOutputs = [
  { label: "Insights", icon: Lightbulb },
  { label: "Automation", icon: Bot },
  { label: "Recommendations", icon: Activity },
  { label: "Results", icon: TrendingUp },
];

export const expertiseNodes = [
  {
    label: "Finance & Accounting",
    icon: CircleDollarSign,
    description: "Reporting, forecasting, workflow improvement, financial visibility, and accounting operations.",
  },
  {
    label: "Operations Excellence",
    icon: Workflow,
    description: "Process design, workflow improvement, automation, productivity, and scale.",
  },
  {
    label: "Revenue Growth",
    icon: BarChart3,
    description: "Sales operations, forecasting, pricing, pipeline visibility, and growth strategy.",
  },
  {
    label: "Customer Experience",
    icon: Users,
    description: "Service operations, customer journeys, communications, retention, and support.",
  },
  {
    label: "People & Recruiting",
    icon: BriefcaseBusiness,
    description: "Talent strategy, recruiting operations, workforce planning, and employee experience.",
  },
  {
    label: "Data & Analytics",
    icon: Brain,
    description: "Data integration, reporting, dashboards, forecasting, and decision support.",
  },
  {
    label: "Technology & Engineering",
    icon: Code2,
    description: "Custom software, integrations, AI systems, automation, and technical architecture.",
  },
  {
    label: "Strategy & Advisory",
    icon: Target,
    description: "Business strategy, prioritization, operating models, and long-term planning.",
  },
];

export const processSteps = [
  {
    number: "01",
    title: "Discover",
    icon: Search,
    description: "We learn your business, your goals, and what's holding you back.",
  },
  {
    number: "02",
    title: "Diagnose",
    icon: Network,
    description: "We identify bottlenecks, opportunities, and the highest-impact areas.",
  },
  {
    number: "03",
    title: "Design",
    icon: Pencil,
    description: "We build the roadmap and solution tailored to your needs.",
  },
  {
    number: "04",
    title: "Deliver",
    icon: Rocket,
    description: "We implement, automate, and integrate to bring the solution to life.",
  },
  {
    number: "05",
    title: "Optimize",
    icon: TrendingUp,
    description: "We measure results, continually improve, and scale what works.",
  },
];

export const projects = [
  {
    category: "ACCOUNTING • AI OPERATIONS",
    title: "Workflow Intelligence Platform",
    description:
      "An internal platform connecting financial data, AI triage, workflow routing, reporting, and operational visibility for an accounting organization.",
    tags: ["AI Triage", "Workflows", "Reporting", "Integrations"],
    visual: "network",
  },
  {
    category: "HOSPITALITY • REPORTING",
    title: "Automated Owner Intelligence",
    description:
      "Custom reporting that turns property data into clear insights on revenue, occupancy, performance, and future bookings.",
    tags: ["Reporting", "Dashboards", "Automation", "APIs"],
    visual: "chart",
  },
  {
    category: "BUSINESS DEVELOPMENT • SOFTWARE",
    title: "AI-First Relationship Management",
    description:
      "Outcome-driven relationship management built around natural-language automation, smart reminders, and useful workflows.",
    tags: ["CRM", "AI Workflows", "Automation", "Custom Software"],
    visual: "interface",
  },
];

export const whatWeDo = ["AI & Automation", "Data & Analytics", "Workflow Solutions", "Custom Software", "Operational Strategy"];
export const company = ["About Nudge", "Our Network", "Careers", "Insights", "Contact"];
export const contactMeta = [
  { title: "No obligation.", text: "Just a conversation about what's possible.", icon: ShieldCheck },
  { title: "Southern California", text: "Working with clients everywhere.", icon: MapPin },
];

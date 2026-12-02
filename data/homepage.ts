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
  { label: "What We Do", href: "/what-we-do" },
  { label: "Our Work", href: "/work" },
  { label: "How We Work", href: "/how-we-work" },
  { label: "About", href: "/about" },
  { label: "Insights", href: "/insights" },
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
    description: "We find the smallest useful place to begin.",
  },
  {
    number: "02",
    title: "Reveal",
    icon: Lightbulb,
    description: "We surface the patterns, friction, and opportunities hiding in plain sight.",
  },
  {
    number: "03",
    title: "Design",
    icon: Pencil,
    description: "We shape a practical path around the work that matters most.",
  },
  {
    number: "04",
    title: "Build",
    icon: Rocket,
    description: "We create the systems, automations, and workflows that move the work forward.",
  },
  {
    number: "05",
    title: "Improve",
    icon: TrendingUp,
    description: "We learn from the results and keep making the system sharper.",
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
export const services = [
  { title: "Strategy & Growth", text: "Aligning vision with execution." },
  { title: "Operations & Efficiency", text: "Building scalable, sustainable systems." },
  { title: "Data & Analytics", text: "Turning insight into advantage." },
  { title: "People & Change", text: "Empowering teams to thrive." },
];

export const industries = [
  { title: "Healthcare", text: "Patient-first process improvement." },
  { title: "Hospitality", text: "Guest experience and profitability." },
  { title: "Technology", text: "Scaling platforms and teams." },
  { title: "Real Estate", text: "Revenue and operations excellence." },
  { title: "Consumer Products", text: "DTC, retail, and channel growth." },
  { title: "Finance", text: "Risk-aware, ROI-driven decisions." },
];
export const team = [
  {
    name: "Alex Soria",
    role: "Founder, Data Science & Data Operations",
    text: "Data science professional and entrepreneur. Former Head of Data & Analytics at SEVENROOMS and VP of Data Science at Mindbody.",
  },
  {
    name: "Nitin Jain",
    role: "Founding Member, Data Engineering",
    text: "Data engineer with over a decade of experience in requirements gathering, data extraction, and modern data platforms.",
  },
  {
    name: "Nick Passavanti",
    role: "Partner & Founding Member, Talent Strategy",
    text: "Hiring leader from hyper-growth startups who helped grow an office from under 40 to over 400 people in one year.",
  },
  {
    name: "Deepa Patel",
    role: "Founding Member, Revenue Operations",
    text: "Global business leader with 15+ years of experience, including Airbnb and Lyft, in growth, revenue operations, and organizational structure.",
  },
  {
    name: "Torrie Gekas",
    role: "Customer Service & Hospitality",
    text: "Customer-facing leader who balances client happiness with revenue, from restaurant management to startups.",
  },
];

export const articles = [
  { title: "Garbage in, Garbage out.", date: "Sep 3, 2025", href: "https://www.nudgeadvisors.com/blog/garbage-in-garbage-out" },
  { title: "The GTM Hiring Crisis: Why Companies Are Struggling to Fill Revenue-Driving Roles", date: "Jan 21, 2025", href: "https://www.nudgeadvisors.com/blog/knhtzlbngjqyrj5g40kqw7qtulpzal" },
  { title: "Transform Your Hiring Strategy: The Ultimate ROI with a Talent Acquisition Advisor", date: "Dec 7, 2024", href: "https://www.nudgeadvisors.com/blog/transform-your-hiring-strategy-the-ultimate-roi-with-a-talent-acquisition-advisor" },
  { title: "Rethinking Naming Standards in the Tech Industry", date: "Oct 22, 2024", href: "https://www.nudgeadvisors.com/blog/qdfqhaf9zb36hfvn6rd5m5gnpvc3tg" },
  { title: "Embracing the Complexity of Data Science", date: "Oct 3, 2024", href: "https://www.nudgeadvisors.com/blog/embracing-the-complexity-of-data-science-navigating-the-era-of-accessibility" },
  { title: "How to Seamlessly Integrate AI into Your Product", date: "Jul 1, 2024", href: "https://www.nudgeadvisors.com/blog/how-to-seamlessly-integrate-ai-into-your-product" },
  { title: "Unlocking Agility: Embracing Data Mesh", date: "Jun 10, 2024", href: "https://www.nudgeadvisors.com/blog/2019/3/11/boundaries-8kpr8" },
  { title: "The Evolution of Data Management", date: "May 6, 2024", href: "https://www.nudgeadvisors.com/blog/2019/3/11/datagoverance" },
  { title: "Unlocking Growth: Transitioning to a RevOps Framework", date: "Apr 19, 2024", href: "https://www.nudgeadvisors.com/blog/2019/3/11/revops" },
  { title: "5 Key Considerations When Building Your MVP", date: "Apr 23, 2019", href: "https://www.nudgeadvisors.com/blog/2019/3/11/okay-to-fail-yhhs4" },
];
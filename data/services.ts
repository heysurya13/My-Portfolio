export interface Service {
  num: string;
  title: string;
  description: string;
}

export const services: Service[] = [
  {
    num: "01",
    title: "Web Development",
    description:
      "End-to-end builds — from a marketing page to a full product — fast, accessible, and built to last.",
  },
  {
    num: "02",
    title: "UI Design",
    description:
      "Interfaces designed with intent: clear hierarchy, deliberate motion, and a visual voice that's actually yours.",
  },
  {
    num: "03",
    title: "AI Solutions",
    description:
      "LLM-powered features, chat interfaces, and applied ML that solve a real workflow problem, not a demo.",
  },
  {
    num: "04",
    title: "Automation",
    description:
      "Scripts and pipelines that remove the repetitive parts of your process so your team can focus on the rest.",
  },
  {
    num: "05",
    title: "Data Analytics",
    description:
      "Dashboards and reporting that turn raw data into decisions people actually make.",
  },
  {
    num: "06",
    title: "Brand Identity",
    description:
      "Lightweight visual systems — type, color, tone — for founders who need an identity before a full brand studio.",
  },
];

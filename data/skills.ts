export interface Skill {
  name: string;
  percent: number;
  color: string;
}

export interface TechCategory {
  category: string;
  items: string[];
}

export const technicalSkills: Skill[] = [
  { name: "Python", percent: 92, color: "#4F46E5" },
  { name: "Data Science", percent: 86, color: "#06B6D4" },
  { name: "Web Development", percent: 88, color: "#9333EA" },
  { name: "SQL", percent: 80, color: "#4F46E5" },
  { name: "MySQL", percent: 78, color: "#06B6D4" },
  { name: "Designing", percent: 84, color: "#9333EA" },
  { name: "Java (Intermediate)", percent: 72, color: "#4F46E5" },
  { name: "Data Structures", percent: 82, color: "#06B6D4" },
  { name: "Algorithms", percent: 80, color: "#9333EA" },
  { name: "Statistical Modelling", percent: 76, color: "#4F46E5" },
];

export const softSkills: string[] = [
  "Teamwork",
  "Time Management",
  "Critical Thinking",
  "Leadership",
  "Effective Communication",
];

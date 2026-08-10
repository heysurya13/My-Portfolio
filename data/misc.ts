export interface Achievement {
  count: number;
  suffix?: string;
  label: string;
}

export const achievements: Achievement[] = [
  { count: 20, suffix: "+", label: "Projects" },
  { count: 5, suffix: "+", label: "Clients" },
  { count: 100, suffix: "%", label: "Satisfaction" },
  { count: 15, suffix: "+", label: "Certificates" },
];

export const certifications = [
  "Completed Full Stack Development with Django Python by ICT.",
  "Completed Python for Data Science and Machine Learning Bootcamp from Udemy.",
  "Completed Building AI Powered Chatbots Without Programming IBM from Coursera.",
  "Completed NPTEL Course on Data Analytics with Python – Secured 59%.",
  "Completed NPTEL Course on Privacy and Security in Social Media – Earned Elite Certificate.",
  "Completed NPTEL Course on Cloud Computing – Secured 54%.",
  "Completed Infosys Springboard course on Python Programming.",
  "Completed Machine Learning using Python from SkillLearn.",
];

export interface Testimonial {
  quote: string;
  author: string;
}

export const testimonials: Testimonial[] = [
  {
    quote:
      "Working with him was amazing — clear communication, fast turnarounds, and the final product looked far better than what we asked for.",
    author: "Ananya R., Product Lead",
  },
  {
    quote:
      "He didn't just build what we described, he asked the right questions and made the product better in the process.",
    author: "Karan M., Founder",
  },
  {
    quote:
      "Genuinely rare to find someone this strong on both design instinct and technical execution.",
    author: "Priya S., Design Director",
  },
];

export interface TechCategory {
  category: string;
  items: string[];
}

export const techStack: TechCategory[] = [
  { category: "Programming", items: ["Python", "Java (Intermediate)"] },
  { category: "Data", items: ["Data Science", "Statistical Modelling"] },
  { category: "Databases", items: ["SQL", "MySQL"] },
  { category: "Web", items: ["Web Development", "Designing"] },
  { category: "Fundamentals", items: ["Data Structures", "Algorithms"] },
];

export const contactInfo = {
  email: "suryashaji1311@gmail.com",
  phone: "+91 98765 43210",
  location: "Kothamangalam",
  socials: [
    { label: "Gh", href: "https://github.com/heysurya13" },
    { label: "Li", href: "https://www.linkedin.com/in/surya-t-shaji-3b21652b0/" },
  ],
};

export interface AboutStat {
  count: number;
  label: string;
  value?: string;
}

export const aboutStats: AboutStat[] = [
  { count: 3, label: "Projects" },
  { count: 7, label: "Technologies" },
  { count: 0, label: "Experience", value: "Beginner" },
];

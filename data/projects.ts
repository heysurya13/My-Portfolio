export interface Project {
  index: string;
  title: string;
  description: string;
  tags: string[];
  image: string;
  liveUrl: string;
  githubUrl: string;
}

export const projects: Project[] = [
  {
    index: "01 / Featured",
    title: "Sign Talk",
    description:
      "Developed a real-time, bidirectional sign language translation system integrated into a video calling platform to enhance communication between hearing and non-hearing users.",
    tags: ["Python", "Real-Time", "Accessibility"],
    image: "/images/sign-talk.jpg",
    liveUrl: "#",
    githubUrl: "#",
  },
  {
    index: "02 / Featured",
    title: "DIGI HOSTEL for Students",
    description:
      "Designed and implemented a mobile application for hostel management, providing a digital platform to simplify and automate daily hostel operations.",
    tags: ["Mobile", "Management", "Automation"],
    image: "/images/digi-hostel.jpg",
    liveUrl: "#",
    githubUrl: "#",
  },
];

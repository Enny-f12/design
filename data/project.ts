export type Project = {
  title: string;
  category: string;
  year: string;
  description: string;
  tags: string[];
  color: string;
  link: string;
  image: string;
};

// your 3 projects, put images in public/projects
export const projects: Project[] = [
  {
    title: "Style Me",
    category: "Website App",
    year: "2026",
    description: "A landing page for an AI wardrobe app that digitises your closet and plans outfits by mood, weather and event, in light and dark mode.",
    tags: ["UI Design", "Prototyping", "Design System"],
    color: "#2554ff",
    link: "https://www.figma.com/design/PXS81vLkeu5DjmWRtOnf4d/Style-Me?node-id=4-202&t=3XQe06NP8dZOzrjU-1",
    image: "/projects/project-3.jpg",
  },
  {
    title: "Powerreev",
    category: "Website App and Dashboard",
    year: "2026",
    description: "A bold website for a tech company engineering energy, embedded systems and education for Africa, built around its three-part ecosystem.",
    tags: ["UX Research", "Wireframes", "UI"],
    color: "#00b2ff",
    link: "#",
    image: "/projects/project-2.jpg",
  },
  {
    title:"Hyperbuds",
    category: "Landing Page",
    year: "2025",
    description: "A vibrant landing page for an AI platform that matches creators for collaborations, livestreams and shared projects.",
    tags: ["Branding", "Web Design"],
    color: "#7b61ff",
    link: "#",
    image: "/projects/project-1.jpg",
  },
];
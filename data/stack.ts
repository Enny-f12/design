import { PenTool, Zap, Puzzle, Code2, Wind, Sparkles, type LucideIcon } from "lucide-react";

export type Tool = {
  name: string;
  use: string;
  level: number;
  icon: LucideIcon;
  logo: string;
  items?: string[];
};

// your tools, level is out of 100
// add a logo from public/stack, leave it empty to show the icon
export const stack: Tool[] = [
  { name: "Figma", use: "UI design, prototypes & design systems", level: 95, icon: PenTool, logo: "/stack/figma.svg" },
  { name: "Framer", use: "Interactive sites & motion", level: 85, icon: Zap, logo: "/stack/framer.svg" },
  {
    name: "Plugins",
    use: "The helpers that speed up my flow",
    level: 90,
    icon: Puzzle,
    logo: "",
    items: ["Autoflow", "Iconify", "Content Reel", "Stark", "Unsplash"],
  },
  { name: "Next.js", use: "Turning designs into real sites", level: 75, icon: Code2, logo: "" },
  { name: "Tailwind CSS", use: "Fast, clean styling", level: 80, icon: Wind, logo: "" },
  { name: "Framer Motion", use: "Smooth web animations", level: 70, icon: Sparkles, logo: "" },
];
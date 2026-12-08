import { Sparkles } from "lucide-react";
import { profile } from "@/data/profile";

// moving strip of skills
export default function Marquee() {
  const items = [...profile.skills, ...profile.skills];
  return (
    <div className="relative z-10 -my-6 -rotate-2 overflow-hidden bg-accent py-5 text-white shadow-xl">
      <div className="flex w-max animate-marquee">
        {items.map((skill, i) => (
          <span key={i} className="flex items-center gap-6 px-6 text-2xl font-medium tracking-tight sm:text-3xl">
            {i % 2 === 0 ? skill : <span className="font-serif italic">{skill}</span>}
            <Sparkles size={20} className="text-orange" />
          </span>
        ))}
      </div>
    </div>
  );
}
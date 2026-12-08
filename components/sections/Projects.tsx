"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { SwipeText, Swipe, Handles, FrameLabel } from "@/components/ui";
import { projects, type Project } from "@/data/project";

export default function Projects() {
  return (
    <section id="work" className="px-6 pb-32 pt-40">
      <div className="mx-auto max-w-6xl">
        <FrameLabel> Selected work</FrameLabel>
        <div className="mb-20 flex items-end justify-between">
          <h2 className="text-5xl font-semibold tracking-[-0.04em] sm:text-7xl">
            <SwipeText text="Selected" />
            <Swipe delay={0.1}>
              <span className="font-serif font-normal italic text-accent">work</span>
            </Swipe>
          </h2>
          <span className="font-mono text-sm text-muted">({String(projects.length).padStart(2, "0")})</span>
        </div>

        <div className="grid gap-16 md:grid-cols-2">
          {projects.map((project, i) => (
            <ProjectCard key={project.title} project={project} index={i} wide={i === 0} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ProjectCard({ project, index, wide }: { project: Project; index: number; wide: boolean }) {
  const ref = useRef<HTMLAnchorElement>(null);
  const [failed, setFailed] = useState(false);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "center center"] });

  // card zooms in and turns straight as it comes up, picture zooms out
  const scale = useTransform(scrollYProgress, [0, 1], [0.82, 1]);
  const rotate = useTransform(scrollYProgress, [0, 1], [index % 2 === 0 ? -4 : 4, 0]);
  const y = useTransform(scrollYProgress, [0, 1], [80, 0]);
  const imageScale = useTransform(scrollYProgress, [0, 1], [1.35, 1]);

  const showImage = project.image && !failed;

  return (
    <motion.a
      ref={ref}
      href={project.link}
      target={project.link.startsWith("http") ? "_blank" : undefined}
      style={{ scale, rotate, y }}
      className={`group relative block ${wide ? "md:col-span-2" : ""}`}
    >
      <div className="pointer-events-none absolute -inset-3 z-10 border border-accent opacity-0 transition-all duration-500 group-hover:-inset-4 group-hover:opacity-100">
        <Handles />
        <span className="absolute -bottom-7 left-1/2 -translate-x-1/2 rounded bg-accent px-1.5 py-0.5 font-mono text-[10px] text-white">
          {wide ? "1280 × 640" : "620 × 480"}
        </span>
      </div>

      <div
        className={`relative overflow-hidden rounded-3xl border border-line bg-card ${
          wide ? "aspect-[4/3] md:aspect-[2/1]" : "aspect-[4/3]"
        }`}
      >
        <motion.div style={{ scale: imageScale }} className="absolute inset-0">
          <div className="absolute inset-0 transition-transform duration-700 ease-out group-hover:scale-105">
            {showImage ? (
              <Image
                src={project.image}
                alt={project.title}
                fill
                sizes={wide ? "(min-width: 768px) 1152px, 100vw" : "(min-width: 768px) 50vw, 100vw"}
                onError={() => setFailed(true)}
                className="object-cover"
              />
            ) : (
              <Placeholder color={project.color} />
            )}
          </div>
        </motion.div>

        <span className="absolute left-5 top-5 rounded-full bg-card/80 px-3 py-1 font-mono text-xs backdrop-blur">
          {String(index + 1).padStart(2, "0")}
        </span>
      </div>

      <div className="mt-6 flex items-start justify-between gap-6">
        <div>
          <p className="mb-2 font-mono text-xs text-muted">
            {project.category} / {project.year}
          </p>
          <h3 className="text-2xl font-semibold tracking-tight transition-colors duration-300 group-hover:text-accent">
            {project.title}
          </h3>
          <p className="mt-2 max-w-md text-muted">{project.description}</p>
          <div className="mt-4 flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <span key={tag} className="rounded-full bg-accent-soft px-3 py-1 text-xs text-accent">
                {tag}
              </span>
            ))}
          </div>
        </div>
        <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full border border-line transition-all duration-500 group-hover:rotate-45 group-hover:scale-110 group-hover:border-orange group-hover:bg-orange group-hover:text-white">
          <ArrowUpRight size={20} />
        </span>
      </div>
    </motion.a>
  );
}

// shown when a project has no image yet
function Placeholder({ color }: { color: string }) {
  return (
    <div
      className="absolute inset-0 flex items-center justify-center"
      style={{ background: `linear-gradient(135deg, ${color}1a, ${color}66)` }}
    >
      <div className="w-[55%] rounded-xl border border-line bg-card p-4 shadow-2xl transition-transform duration-700 ease-out group-hover:-translate-y-3 group-hover:rotate-[-2deg]">
        <div className="mb-3 flex gap-1.5">
          <span className="h-2 w-2 rounded-full bg-fg/15" />
          <span className="h-2 w-2 rounded-full bg-fg/15" />
          <span className="h-2 w-2 rounded-full bg-fg/15" />
        </div>
        <div className="mb-2 h-3 w-2/3 rounded" style={{ background: color }} />
        <div className="mb-1.5 h-2 w-full rounded bg-fg/10" />
        <div className="mb-4 h-2 w-4/5 rounded bg-fg/10" />
        <div className="grid grid-cols-3 gap-2">
          <div className="h-10 rounded-md bg-fg/5" />
          <div className="h-10 rounded-md bg-fg/5" />
          <div className="h-10 rounded-md bg-fg/5" />
        </div>
      </div>
    </div>
  );
}
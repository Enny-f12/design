"use client";

import { useRef, useState, type ReactNode } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowDown, Sparkles, MapPin, PenTool, Code2, ArrowUpRight } from "lucide-react";
import { SwipeText, Swipe, Handles, ease } from "@/components/ui";
import { profile } from "@/data/profile";

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });

  // hero zooms out, fades and the photo tilts as you scroll
  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.82]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  const y = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const photoRotate = useTransform(scrollYProgress, [0, 1], [4, -8]);
  const photoY = useTransform(scrollYProgress, [0, 1], [0, -80]);
  const chipUp = useTransform(scrollYProgress, [0, 1], [0, -160]);
  const chipDown = useTransform(scrollYProgress, [0, 1], [0, 90]);

  return (
    <section ref={ref} id="home" className="canvas-grid relative flex min-h-screen items-center overflow-hidden px-6">
      <motion.div
        aria-hidden
        className="pointer-events-none absolute -right-40 -top-40 h-[520px] w-[520px] rounded-full bg-accent/20 blur-[120px]"
        animate={{ scale: [1, 1.15, 1], opacity: [0.6, 1, 0.6] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        aria-hidden
        className="pointer-events-none absolute -bottom-40 left-1/3 h-[420px] w-[420px] rounded-full bg-orange/15 blur-[120px]"
        animate={{ scale: [1.1, 1, 1.1], opacity: [0.8, 0.5, 0.8] }}
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
      />

      <motion.div
        style={{ scale, opacity, y }}
        className="mx-auto grid w-full max-w-6xl items-center gap-16 pb-16 pt-28 lg:grid-cols-[1.5fr_1fr]"
      >
        <div>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease }}
            className="mb-8 inline-flex items-center gap-2 rounded-full border border-line bg-card/60 px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.2em] text-muted backdrop-blur"
          >
            <Sparkles size={12} className="text-orange" />
            {profile.role}
          </motion.p>

          <h1 className="text-5xl font-semibold leading-[1.02] tracking-[-0.04em] sm:text-6xl xl:text-[76px]">
            <SwipeText text="I design interfaces that are" delay={0.3} />
            <span className="relative inline-block">
              <Swipe delay={0.75}>
                <span className="font-serif font-normal italic tracking-[-0.02em] text-accent">unique.</span>
              </Swipe>
              <Scribble />
            </span>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 1, ease }}
            className="mt-10 max-w-md text-lg text-muted"
          >
            Hi, I&apos;m <span className="font-medium text-fg">{profile.name}</span>, {profile.intro}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 1.15, ease }}
            className="mt-8 flex flex-wrap items-center gap-3"
          >
            <a
              href="#work"
              className="group flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-medium text-white shadow-[0_10px_30px_-10px_var(--accent)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_16px_40px_-10px_var(--accent)] active:scale-95"
            >
              See my work
              <ArrowDown size={16} className="transition-transform duration-300 group-hover:translate-y-0.5" />
            </a>
            <a
              href="#contact"
              className="rounded-full border border-line bg-card/60 px-6 py-3 text-sm font-medium backdrop-blur transition-all duration-300 hover:-translate-y-0.5 hover:border-accent hover:text-accent active:scale-95"
            >
              Get in touch
            </a>
          </motion.div>
        </div>

        <motion.div style={{ rotate: photoRotate, y: photoY }} className="relative mx-auto w-full max-w-sm">
          <PhotoCard />
          <motion.div style={{ y: chipUp }} className="absolute -left-10 top-[22%] z-20 hidden sm:block">
            <Chip icon={<PenTool size={16} />} label="Design" delay={1.5} />
          </motion.div>
          <motion.div style={{ y: chipDown }} className="absolute -right-8 top-[58%] z-20 hidden sm:block">
            <Chip icon={<Code2 size={16} />} label="Code" delay={1.7} dark href={profile.codeLink} />
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  );
}

// your photo inside a selected frame
function PhotoCard() {
  const [failed, setFailed] = useState(false);
  const showPhoto = profile.photo && !failed;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.7, rotate: 12, y: 80 }}
      animate={{ opacity: 1, scale: 1, rotate: 0, y: 0 }}
      transition={{ duration: 1.2, delay: 0.5, ease }}
      whileHover={{ scale: 1.03, rotate: -2 }}
      className="group relative"
    >
      <div className="absolute -inset-3 border border-accent">
        <Handles />
      </div>

      <div className="relative aspect-[4/5] overflow-hidden rounded-3xl border border-line bg-accent-soft shadow-2xl">
        {showPhoto ? (
          <Image
            src={profile.photo}
            alt={profile.name}
            fill
            priority
            sizes="(min-width: 1024px) 400px, 80vw"
            onError={() => setFailed(true)}
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
          />
        ) : (
          <div className="grid h-full place-items-center font-serif text-8xl italic text-accent">{profile.initials}</div>
        )}

        <div className="absolute inset-x-3 bottom-3 flex items-center justify-between rounded-2xl bg-card/80 px-4 py-3 backdrop-blur-md">
          <div>
            <p className="text-sm font-semibold">{profile.name}</p>
            <p className="flex items-center gap-1 text-xs text-muted">
              <MapPin size={12} /> {profile.location}
            </p>
          </div>
          <span className="relative flex h-2.5 w-2.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-500 opacity-60" />
            <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-green-500" />
          </span>
        </div>
      </div>
    </motion.div>
  );
}

// hand drawn line that sketches itself under the word
function Scribble() {
  return (
    <svg
      viewBox="0 0 300 30"
      fill="none"
      preserveAspectRatio="none"
      className="pointer-events-none absolute -bottom-2 left-0 h-4 w-full text-orange sm:h-5"
    >
      <motion.path
        d="M4 20 C 60 6, 120 26, 180 14 S 270 8, 296 16"
        stroke="currentColor"
        strokeWidth="5"
        strokeLinecap="round"
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: 1 }}
        transition={{ duration: 1, delay: 1.4, ease: "easeInOut" }}
      />
    </svg>
  );
}

// small floating tag beside the photo
function Chip({
  icon,
  label,
  delay,
  dark = false,
  href,
}: {
  icon: ReactNode;
  label: string;
  delay: number;
  dark?: boolean;
  href?: string;
}) {
  const Tag = href ? motion.a : motion.div;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.5, rotate: dark ? 20 : -20 }}
      animate={{ opacity: 1, scale: 1, rotate: dark ? 6 : -6 }}
      transition={{ duration: 0.8, delay, ease }}
    >
      <Tag
        href={href}
        target={href ? "_blank" : undefined}
        rel={href ? "noreferrer" : undefined}
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: dark ? 4.5 : 3.5, repeat: Infinity, ease: "easeInOut" }}
        whileHover={{ scale: 1.1, rotate: 0 }}
        className={`group flex items-center gap-2 rounded-2xl px-4 py-2.5 text-sm font-medium shadow-xl backdrop-blur-md ${href ? "cursor-pointer" : ""} ${
          dark ? "bg-fg text-bg" : "border border-line bg-card/90 text-fg"
        }`}
      >
        <span className={`grid h-7 w-7 place-items-center rounded-lg ${dark ? "bg-orange text-white" : "bg-accent-soft text-accent"}`}>
          {icon}
        </span>
        {label}
        {href && (
          <ArrowUpRight
            size={14}
            className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
          />
        )}
      </Tag>
    </motion.div>
  );
}
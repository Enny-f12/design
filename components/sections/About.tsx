"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { FrameLabel, ease } from "@/components/ui";
import { profile } from "@/data/profile";

export default function About() {
  return (
    <section id="about" className="px-6 py-40">
      <div className="mx-auto max-w-6xl">
        <FrameLabel>About</FrameLabel>
        <ScrollText text={profile.about} highlight={["moment", "invisible."]} />
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease }}
          className="mt-12 max-w-lg text-muted"
        >
          {profile.aboutMore}
        </motion.p>
      </div>
    </section>
  );
}

// words light up one by one as you scroll
function ScrollText({ text, highlight }: { text: string; highlight: string[] }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.45"] });
  const words = text.split(" ");

  return (
    <p ref={ref} className="flex max-w-5xl flex-wrap text-3xl font-medium leading-snug tracking-tight sm:text-5xl">
      {words.map((word, i) => (
        <Word
          key={i}
          progress={scrollYProgress}
          range={[i / words.length, (i + 1) / words.length]}
          styled={highlight.includes(word)}
        >
          {word}
        </Word>
      ))}
    </p>
  );
}

function Word({
  children,
  progress,
  range,
  styled,
}: {
  children: string;
  progress: MotionValue<number>;
  range: [number, number];
  styled: boolean;
}) {
  const opacity = useTransform(progress, range, [0.12, 1]);
  const y = useTransform(progress, range, [12, 0]);
  return (
    <motion.span
      style={{ opacity, y }}
      className={`mr-[0.25em] ${styled ? "font-serif font-normal italic text-accent" : ""}`}
    >
      {children}
    </motion.span>
  );
}
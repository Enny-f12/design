"use client";

import type { ReactNode } from "react";
import { motion } from "framer-motion";

export const ease = [0.22, 1, 0.36, 1] as const;

// text slides up from below, word by word
export function SwipeText({ text, delay = 0, className = "" }: { text: string; delay?: number; className?: string }) {
  return (
    <span className={className}>
      {text.split(" ").map((word, i) => (
        <Swipe key={i} delay={delay + i * 0.06}>
          {word}
        </Swipe>
      ))}
    </span>
  );
}

// one piece that slides up and turns straight
export function Swipe({ children, delay = 0 }: { children: ReactNode; delay?: number }) {
  return (
    <motion.span
      initial="hidden"
      whileInView="show"
      viewport={{ once: true }}
      className="mr-[0.22em] inline-block overflow-hidden pb-[0.12em] align-bottom"
    >
      <motion.span
        className="inline-block origin-bottom-left"
        variants={{ hidden: { y: "115%", rotate: 8 }, show: { y: 0, rotate: 0 } }}
        transition={{ duration: 1, delay, ease }}
      >
        {children}
      </motion.span>
    </motion.span>
  );
}

// the small squares on the corners of a selected box
export function Handles() {
  const spots = ["-left-1 -top-1", "-right-1 -top-1", "-left-1 -bottom-1", "-right-1 -bottom-1"];
  return (
    <>
      {spots.map((spot) => (
        <span key={spot} className={`absolute ${spot} z-10 h-2 w-2 border border-accent bg-white`} />
      ))}
    </>
  );
}

// small label like a frame name in figma
export function FrameLabel({ children }: { children: ReactNode }) {
  return (
    <motion.p
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.7, ease }}
      className="mb-6 flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-muted"
    >
      <span className="h-px w-6 bg-orange" />
      {children}
    </motion.p>
  );
}
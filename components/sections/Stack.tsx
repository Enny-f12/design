"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { SwipeText, Swipe, FrameLabel, ease } from "@/components/ui";
import { stack, type Tool } from "@/data/stack";

export default function Stack() {
  return (
    <section id="stack" className="canvas-grid border-y border-line px-6 py-32">
      <div className="mx-auto max-w-6xl">
        <FrameLabel>Stack</FrameLabel>
        <div className="mb-16 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <h2 className="text-5xl font-semibold tracking-[-0.04em] sm:text-7xl">
            <SwipeText text="My" />
            <Swipe delay={0.08}>
              <span className="font-serif font-normal italic text-accent">design</span>
            </Swipe>
            <SwipeText text="stack" delay={0.16} />
          </h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.3, ease }}
            className="max-w-xs text-muted"
          >
            The tools I use every day to take ideas from rough sketch to polished screens.
          </motion.p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {stack.map((tool, i) => (
            <ToolCard key={tool.name} tool={tool} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ToolCard({ tool, index }: { tool: Tool; index: number }) {
  const [failed, setFailed] = useState(false);
  const Icon = tool.icon;
  const showLogo = tool.logo && !failed;

  return (
    <motion.div
      initial={{ opacity: 0, y: 80, rotate: index % 2 === 0 ? -6 : 6, scale: 0.9 }}
      whileInView={{ opacity: 1, y: 0, rotate: 0, scale: 1 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.9, delay: (index % 3) * 0.1, ease }}
      whileHover={{ y: -8 }}
      className="group relative overflow-hidden rounded-3xl border border-line bg-card p-6 transition-[border-color,box-shadow] duration-500 hover:border-orange hover:shadow-[0_20px_50px_-20px_var(--orange)]"
    >
      <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-orange/10 blur-2xl transition-transform duration-700 group-hover:scale-[2.5]" />

      <div className="relative mb-10 grid h-12 w-12 place-items-center rounded-2xl bg-accent-soft text-accent transition-all duration-500 group-hover:rotate-[360deg] group-hover:bg-orange group-hover:text-white">
        {showLogo ? (
          <Image
            src={tool.logo}
            alt={tool.name}
            width={24}
            height={24}
            onError={() => setFailed(true)}
            className="h-6 w-6 object-contain"
          />
        ) : (
          <Icon size={22} />
        )}
      </div>

      <h3 className="relative text-lg font-semibold tracking-tight">{tool.name}</h3>
      <p className="relative mt-1 text-sm text-muted">{tool.use}</p>

      {tool.items && (
        <div className="relative mt-4 flex flex-wrap gap-1.5">
          {tool.items.map((item, i) => (
            <motion.span
              key={item}
              initial={{ opacity: 0, scale: 0.6 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.5 + i * 0.06, ease }}
              className="rounded-full bg-orange-soft px-2.5 py-1 text-[11px] font-medium text-orange"
            >
              {item}
            </motion.span>
          ))}
        </div>
      )}

      <div className="relative mt-5 flex items-center gap-3">
        <div className="h-1 flex-1 overflow-hidden rounded-full bg-fg/[0.07]">
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: `${tool.level}%` }}
            viewport={{ once: true }}
            transition={{ duration: 1.4, delay: 0.3 + (index % 3) * 0.1, ease }}
            className="h-full rounded-full bg-gradient-to-r from-accent to-orange"
          />
        </div>
        <span className="font-mono text-[11px] text-muted">{tool.level}%</span>
      </div>
    </motion.div>
  );
}
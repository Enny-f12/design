"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight, Asterisk, Mail, Phone } from "lucide-react";
import { ease } from "@/components/ui";
import { profile } from "@/data/profile";

export default function Contact() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "center center"] });

  // big title zooms in and the star turns as you arrive
  const scale = useTransform(scrollYProgress, [0, 1], [0.7, 1]);
  const spin = useTransform(scrollYProgress, [0, 1], [-180, 0]);

  return (
    <section ref={ref} id="contact" className="relative overflow-hidden bg-accent px-6 pb-10 pt-32 text-white">
      <div className="pointer-events-none absolute inset-0 opacity-30 bg-[radial-gradient(rgba(255,255,255,0.35)_1px,transparent_1px)] bg-size-[22px_22px]" />

      <div className="relative mx-auto max-w-6xl">
        <p className="mb-6 flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-white/70">
          <span className="h-px w-6 bg-white" />
          Frame 05 / Contact
        </p>

        <motion.div style={{ scale }} className="origin-left">
          <h2 className="text-5xl font-semibold leading-[0.95] tracking-tighter sm:text-8xl md:text-[140px]">
            Let&apos;s make
            <br />
            something{" "}
            <span className="inline-flex items-center gap-4 font-serif font-normal italic">
              good
              <motion.span style={{ rotate: spin }} className="inline-block">
                <Asterisk className="h-10 w-10 animate-spin-slow text-orange sm:h-20 sm:w-20" />
              </motion.span>
            </span>
          </h2>
        </motion.div>

        <div className="mt-10 flex flex-col items-start gap-3 sm:mt-14 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
          <motion.a
            href={`mailto:${profile.email}`}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2, ease }}
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            className="group inline-flex max-w-full items-center gap-2 rounded-full bg-white px-4 py-3 text-sm font-medium text-accent shadow-2xl transition-colors duration-300 hover:bg-orange hover:text-white sm:gap-3 sm:px-7 sm:py-4 sm:text-lg"
          >
            <Mail className="h-4 w-4 shrink-0 sm:h-5 sm:w-5" />
            <span className="truncate">{profile.email}</span>
            <ArrowUpRight className="h-4 w-4 shrink-0 sm:h-5 sm:w-5 transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1" />
          </motion.a>

          <motion.a
            href={`tel:${profile.phoneLink}`}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.3, ease }}
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            className="group inline-flex max-w-full items-center gap-2 rounded-full border border-white/40 px-4 py-3 text-sm font-medium text-white transition-colors duration-300 hover:border-orange hover:bg-orange sm:gap-3 sm:px-7 sm:py-4 sm:text-lg"
          >
            <Phone className="h-4 w-4 shrink-0 sm:h-5 sm:w-5" />
            {profile.phone}
          </motion.a>
        </div>

        <footer className="mt-32 flex flex-col gap-4 border-t border-white/20 pt-8 text-sm text-white/70 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 {profile.name}</p>
          <div className="flex flex-wrap gap-x-6 gap-y-3">
            {profile.socials.map((social) => (
              <a
                key={social.label}
                href={social.url}
                target="_blank"
                rel="noreferrer"
                className="group flex items-center gap-1 transition-colors duration-300 hover:text-white"
              >
                {social.label}
                <ArrowUpRight
                  size={14}
                  className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </a>
            ))}
          </div>
        </footer>
      </div>
    </section>
  );
}
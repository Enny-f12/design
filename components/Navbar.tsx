"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence, useScroll, useSpring } from "framer-motion";
import { useTheme } from "next-themes";
import { profile } from "@/data/profile";
import { Sun, Moon } from "lucide-react";

const links = [
  { id: "work", label: "Work" },
  { id: "stack", label: "Stack" },
  { id: "about", label: "About" },
  { id: "contact", label: "Contact" },
];

export default function Navbar() {
  const [active, setActive] = useState("home");
  const [mounted, setMounted] = useState(false);
  const { resolvedTheme, setTheme } = useTheme();

  // blue line at the top that fills as you scroll
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 25 });

  // show theme icon only after page loads
  // eslint-disable-next-line react-hooks/set-state-in-effect
  useEffect(() => setMounted(true), []);

  // highlight the section on screen
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );

    ["home", ...links.map((l) => l.id)].forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const isDark = resolvedTheme === "dark";

  return (
    <>
      <motion.div style={{ scaleX: progress }} className="fixed inset-x-0 top-0 z-[60] h-[3px] origin-left bg-gradient-to-r from-accent to-orange" />

      <motion.header
        initial={{ y: -60, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="fixed inset-x-0 top-4 z-50 flex justify-center px-4"
      >
        <nav className="flex items-center gap-1 rounded-full border border-line bg-card/70 p-1.5 shadow-[0_8px_30px_rgba(37,84,255,0.08)] backdrop-blur-xl">
          <a href="#home" className="group flex items-center gap-2 rounded-full px-3 py-1.5 font-mono text-xs">
            <span className="h-2 w-2 rounded-full bg-orange transition-transform duration-500 group-hover:scale-150" />
            {profile.initials}
          </a>

          <span className="mx-1 h-4 w-px bg-line" />

          {links.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              className="relative hidden rounded-full px-3 py-1.5 text-sm sm:block"
            >
              {active === link.id && (
                <motion.span
                  layoutId="nav-pill"
                  className="absolute inset-0 rounded-full bg-accent"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                />
              )}
              <span
                className={`relative transition-colors duration-300 ${
                  active === link.id ? "text-white" : "text-muted hover:text-fg"
                }`}
              >
                {link.label}
              </span>
            </a>
          ))}

          <span className="mx-1 hidden h-4 w-px bg-line sm:block" />

          <button
            onClick={() => setTheme(isDark ? "light" : "dark")}
            aria-label="Switch theme"
            className="grid h-8 w-8 place-items-center rounded-full text-muted transition-all duration-300 hover:bg-accent-soft hover:text-accent active:scale-90"
          >
            <AnimatePresence mode="wait" initial={false}>
              {mounted && (
                <motion.span
                  key={isDark ? "sun" : "moon"}
                  initial={{ rotate: -120, scale: 0, opacity: 0 }}
                  animate={{ rotate: 0, scale: 1, opacity: 1 }}
                  exit={{ rotate: 120, scale: 0, opacity: 0 }}
                  transition={{ duration: 0.35, ease: "easeOut" }}
                >
                  {isDark ? <Sun size={16} /> : <Moon size={16} />}
                </motion.span>
              )}
            </AnimatePresence>
          </button>
        </nav>
      </motion.header>
    </>
  );
}
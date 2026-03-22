"use client";

import { motion } from "framer-motion";
import { NetworkGraph } from "./network-graph";

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <NetworkGraph />

      <div className="relative z-10 max-w-5xl mx-auto px-6 lg:px-8 text-center">
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-foreground leading-tight text-balance"
        >
          We build the AI agents your business actually needs.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-6 md:mt-8 text-lg md:text-xl text-foreground-muted max-w-3xl mx-auto text-balance"
        >
          Custom multi-agent systems — designed around your teams, your tools, and your workflows. Not templates. Not off-the-shelf. Built for you.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <a
            href="#work"
            className="w-full sm:w-auto px-8 py-4 bg-primary hover:bg-primary-hover text-foreground font-semibold rounded-lg transition-colors duration-200 text-center"
          >
            See Our Work
          </a>
          <a
            href="#contact"
            className="w-full sm:w-auto px-8 py-4 border border-border hover:border-foreground-muted text-foreground font-semibold rounded-lg transition-colors duration-200 text-center"
          >
            Let&apos;s Talk
          </a>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.9 }}
          className="mt-12 text-sm text-foreground-muted"
        >
          Founded by an IITian & Claude Certified Architect.
        </motion.p>
      </div>

      {/* Gradient overlay at bottom */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent" />
    </section>
  );
}

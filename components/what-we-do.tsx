"use client";

import { motion } from "framer-motion";
import { Search, Cpu, Rocket } from "lucide-react";

const features = [
  {
    icon: Search,
    title: "We map your org",
    description:
      "We identify which teams, workflows, and decisions are bottlenecks. Then we design agents around those exact pain points.",
  },
  {
    icon: Cpu,
    title: "We build the agents",
    description:
      "Each agent is purpose-built: custom skills, MCP integrations connecting to your real tools, and Claude hooks for your specific logic.",
  },
  {
    icon: Rocket,
    title: "We deploy and scale",
    description:
      "From prototype to production. Guardrails, red-teaming, model lifecycle management — and we stay on to optimize.",
  },
];

export function WhatWeDo() {
  return (
    <section id="what-we-do" className="py-24 md:py-32 bg-background">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16 md:mb-20"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground text-balance">
            Every client gets a different system.
            <br />
            <span className="text-primary">That&apos;s the point.</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              className="group p-8 bg-background-secondary rounded-2xl border border-border hover:border-primary/50 transition-all duration-300"
            >
              <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors duration-300">
                <feature.icon className="w-7 h-7 text-primary" />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-3">
                {feature.title}
              </h3>
              <p className="text-foreground-muted leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

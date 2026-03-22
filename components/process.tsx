"use client";

import { motion } from "framer-motion";

const steps = [
  {
    number: "01",
    name: "Validate",
    timeframe: "Weeks 1–3",
    description:
      "We map your workflows, design the agent architecture, and build a working prototype.",
  },
  {
    number: "02",
    name: "Build",
    timeframe: "Weeks 4–10",
    description:
      "Agents go live, connected to your real stack via MCP and custom integrations.",
  },
  {
    number: "03",
    name: "Harden",
    timeframe: "Weeks 11–12",
    description:
      "Red-teaming, guardrails, and UAT sign-off. Production-ready.",
  },
  {
    number: "04",
    name: "Scale",
    timeframe: "Ongoing",
    description:
      "Model upgrades, drift monitoring, and continuous cost optimization.",
  },
];

export function Process() {
  return (
    <section id="process" className="py-24 md:py-32 bg-background">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16 md:mb-20"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground">
            Prototype to Production.
          </h2>
        </motion.div>

        {/* Desktop Timeline */}
        <div className="hidden lg:block">
          <div className="relative">
            {/* Timeline line */}
            <div className="absolute top-8 left-0 right-0 h-px bg-border" />
            <motion.div
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 1.5, ease: "easeOut" }}
              className="absolute top-8 left-0 right-0 h-px bg-gradient-to-r from-primary via-accent to-primary origin-left"
            />

            <div className="grid grid-cols-4 gap-8">
              {steps.map((step, index) => (
                <motion.div
                  key={step.number}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.6, delay: index * 0.15 }}
                  className="relative"
                >
                  {/* Node */}
                  <div className="relative z-10 w-16 h-16 rounded-full bg-background-secondary border-2 border-primary flex items-center justify-center mb-6">
                    <span className="text-primary font-bold text-lg">
                      {step.number}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-foreground mb-2">
                    {step.name}
                  </h3>
                  <p className="text-sm text-primary font-medium mb-3">
                    {step.timeframe}
                  </p>
                  <p className="text-foreground-muted leading-relaxed">
                    {step.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {/* Mobile Timeline */}
        <div className="lg:hidden">
          <div className="relative">
            {/* Vertical line */}
            <div className="absolute top-0 bottom-0 left-8 w-px bg-border" />
            <motion.div
              initial={{ scaleY: 0 }}
              whileInView={{ scaleY: 1 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 1.5, ease: "easeOut" }}
              className="absolute top-0 bottom-0 left-8 w-px bg-gradient-to-b from-primary via-accent to-primary origin-top"
            />

            <div className="flex flex-col gap-12">
              {steps.map((step, index) => (
                <motion.div
                  key={step.number}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.6, delay: index * 0.15 }}
                  className="relative pl-20"
                >
                  {/* Node */}
                  <div className="absolute left-0 w-16 h-16 rounded-full bg-background-secondary border-2 border-primary flex items-center justify-center">
                    <span className="text-primary font-bold text-lg">
                      {step.number}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-foreground mb-2">
                    {step.name}
                  </h3>
                  <p className="text-sm text-primary font-medium mb-3">
                    {step.timeframe}
                  </p>
                  <p className="text-foreground-muted leading-relaxed">
                    {step.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

"use client";

import { motion } from "framer-motion";
import { Check } from "lucide-react";

const tiers = [
  {
    name: "Validate",
    subtitle: "Strategy & Prototype",
    price: "Starting from $15,000",
    duration: "2–3 weeks",
    features: [
      "Workflow audit",
      "Agent architecture design",
      "Working MVE prototype",
      "ROI business case",
    ],
    badge: null,
  },
  {
    name: "Build",
    subtitle: "Full Production System",
    price: "$65,000 – $150,000",
    duration: "2–3 months",
    features: [
      "All agents built and deployed",
      "MCP integrations into your existing stack",
      "Guardrails and red-teaming",
      "UAT handoff",
    ],
    badge: "Most Common",
  },
  {
    name: "Scale",
    subtitle: "Managed Operations",
    price: "$3,000 – $7,500 / mo",
    duration: "Ongoing",
    features: [
      "Monthly model health monitoring",
      "Claude version upgrades",
      "Token cost optimization",
      "Ongoing agent improvements",
    ],
    badge: null,
  },
];

export function Pricing() {
  return (
    <section id="pricing" className="py-24 md:py-32 bg-background-secondary">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-6"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground text-balance">
            Built for your budget.
            <br />
            Scoped for your problem.
          </h2>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-center text-foreground-muted mb-16 md:mb-20"
        >
          Every engagement is different — but here&apos;s what to expect.
        </motion.p>

        <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
          {tiers.map((tier, index) => (
            <motion.div
              key={tier.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              className={`relative bg-background rounded-2xl border ${
                tier.badge
                  ? "border-primary"
                  : "border-border hover:border-primary/50"
              } transition-colors duration-300 overflow-hidden`}
            >
              {tier.badge && (
                <div className="absolute top-0 right-0 bg-primary text-foreground text-xs font-semibold px-3 py-1 rounded-bl-lg">
                  {tier.badge}
                </div>
              )}

              <div className="p-8">
                <h3 className="text-2xl font-bold text-foreground mb-1">
                  {tier.name}
                </h3>
                <p className="text-foreground-muted mb-6">{tier.subtitle}</p>

                <div className="mb-6">
                  <p className="text-xl font-semibold text-primary">
                    {tier.price}
                  </p>
                  <p className="text-sm text-foreground-muted mt-1">
                    {tier.duration}
                  </p>
                </div>

                <ul className="space-y-4 mb-8">
                  {tier.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-3">
                      <Check className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                      <span className="text-foreground-muted">{feature}</span>
                    </li>
                  ))}
                </ul>

                <a
                  href="#contact"
                  className={`block w-full py-3 text-center font-semibold rounded-lg transition-colors duration-200 ${
                    tier.badge
                      ? "bg-primary hover:bg-primary-hover text-foreground"
                      : "border border-border hover:border-primary text-foreground"
                  }`}
                >
                  Talk to Us
                </a>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="text-center text-foreground-muted text-sm mt-12"
        >
          Final pricing depends on the number of agents, integrations, and data complexity. Reach out and we&apos;ll scope it together.
        </motion.p>
      </div>
    </section>
  );
}

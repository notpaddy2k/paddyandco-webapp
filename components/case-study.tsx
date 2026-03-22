"use client";

import { motion } from "framer-motion";
import { Database, BarChart3, Users, Boxes, Brain, Cog, Cloud } from "lucide-react";

const agents = [
  { name: "Data Engineer", icon: Database, color: "#6366F1", description: "Pipeline automation" },
  { name: "Data Analyst", icon: BarChart3, color: "#8B5CF6", description: "Insight generation" },
  { name: "Business Analyst", icon: Users, color: "#A78BFA", description: "Report synthesis" },
  { name: "Product Manager", icon: Boxes, color: "#6366F1", description: "Roadmap alignment" },
  { name: "Data Scientist", icon: Brain, color: "#8B5CF6", description: "Model development" },
  { name: "ML Engineer", icon: Cog, color: "#A78BFA", description: "Training pipelines" },
  { name: "MLOps Engineer", icon: Cloud, color: "#6366F1", description: "Deployment & monitoring" },
];

const outcomes = [
  "7 agents deployed",
  "Full analytics org automated",
  "Custom MCP integrations",
];

export function CaseStudy() {
  return (
    <section id="work" className="py-24 md:py-32 bg-background-secondary">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground text-balance">
            What this looks like in practice.
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="relative bg-background rounded-2xl border border-border overflow-hidden"
        >
          {/* Indigo accent bar */}
          <div className="h-1 bg-gradient-to-r from-primary via-accent to-primary" />

          <div className="p-8 md:p-12">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">
              <div>
                <span className="text-sm font-medium text-primary uppercase tracking-wider">
                  Case Study
                </span>
                <h3 className="text-2xl md:text-3xl font-bold text-foreground mt-2">
                  Vuori
                </h3>
                <p className="text-foreground-muted mt-1">Activewear Brand</p>
              </div>
            </div>

            {/* Challenge */}
            <div className="mb-10">
              <h4 className="text-sm font-semibold text-foreground-muted uppercase tracking-wider mb-3">
                The Challenge
              </h4>
              <p className="text-lg text-foreground leading-relaxed max-w-4xl">
                An entire data & analytics org running on manual workflows — no coordination between data engineering, analysis, and business reporting.
              </p>
            </div>

            {/* What we built */}
            <div className="mb-10">
              <h4 className="text-sm font-semibold text-foreground-muted uppercase tracking-wider mb-3">
                What We Built
              </h4>
              <p className="text-lg text-foreground leading-relaxed max-w-4xl mb-8">
                A 7-agent system where each role in their data org got its own AI agent — all coordinated through a Claude orchestrator with custom skills, hooks, and MCP integrations.
              </p>

              {/* Agent cards */}
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-7 gap-4">
                {agents.map((agent, index) => (
                  <motion.div
                    key={agent.name}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-50px" }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    className="bg-background-secondary rounded-xl p-4 border border-border hover:border-primary/50 transition-colors duration-300"
                  >
                    <div
                      className="w-10 h-10 rounded-lg flex items-center justify-center mb-3"
                      style={{ backgroundColor: `${agent.color}20` }}
                    >
                      <agent.icon
                        className="w-5 h-5"
                        style={{ color: agent.color }}
                      />
                    </div>
                    <h5 className="text-sm font-semibold text-foreground mb-1">
                      {agent.name}
                    </h5>
                    <p className="text-xs text-foreground-muted">
                      {agent.description}
                    </p>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Outcomes */}
            <div className="flex flex-wrap gap-3 mb-8">
              {outcomes.map((outcome, index) => (
                <motion.span
                  key={outcome}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: 0.6 + index * 0.1 }}
                  className="px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-medium"
                >
                  {outcome}
                </motion.span>
              ))}
            </div>

            {/* Footer note */}
            <p className="text-foreground-muted text-sm italic">
              This is one example. Your system will be built around your org.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

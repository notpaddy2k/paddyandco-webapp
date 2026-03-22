"use client";

import { motion } from "framer-motion";

export function About() {
  return (
    <section id="about" className="py-24 md:py-32 bg-background">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Photo placeholder */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="aspect-square rounded-2xl bg-gradient-to-br from-primary/20 via-background-secondary to-accent/20 flex items-center justify-center border border-border">
              <div className="text-center">
                <div className="w-32 h-32 rounded-full bg-primary/20 mx-auto mb-4 flex items-center justify-center">
                  <span className="text-5xl font-bold text-primary">P</span>
                </div>
                <p className="text-foreground-muted text-sm">Founder Photo</p>
              </div>
            </div>
            {/* Decorative elements */}
            <div className="absolute -top-4 -right-4 w-24 h-24 border border-primary/30 rounded-2xl -z-10" />
            <div className="absolute -bottom-4 -left-4 w-32 h-32 border border-accent/30 rounded-2xl -z-10" />
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
              About Paddy & Co.
            </h2>
            <p className="text-lg text-foreground-muted leading-relaxed mb-6">
              Paddy & Co. was founded by a builder — an IITian and Claude Certified Architect who has shipped production multi-agent systems for leading brands.
            </p>
            <p className="text-lg text-foreground-muted leading-relaxed">
              We don&apos;t consult from the sidelines. We architect, build, and deploy alongside your team.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

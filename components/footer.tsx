"use client";

import { motion } from "framer-motion";

export function Footer() {
  return (
    <motion.footer
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="py-8 bg-background border-t border-border"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <p className="text-center text-foreground-muted text-sm">
          Paddy & Co. — Custom AI agent systems for the modern enterprise.
        </p>
      </div>
    </motion.footer>
  );
}

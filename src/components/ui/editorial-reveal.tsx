"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";

interface EditorialRevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  /** Animate immediately on mount (for above-the-fold hero content) */
  immediate?: boolean;
}

export function EditorialReveal({
  children,
  className = "",
  delay = 0,
  y = 14,
  immediate = false,
}: EditorialRevealProps) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  if (immediate) {
    return (
      <motion.div
        initial={{ opacity: 0, y }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          duration: 0.45,
          delay,
          ease: [0.2, 1, 0.3, 1],
        }}
        className={className}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{
        duration: 0.48,
        delay,
        ease: [0.2, 1, 0.3, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { EASE_CORPORATE } from "@/components/motion/variants";

export default function PageTemplate({
  children,
}: {
  children: React.ReactNode;
}) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <>{children}</>;
  }

  return (
    <motion.div
      initial={{ opacity: 0.9 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.28, ease: EASE_CORPORATE }}
    >
      {children}
    </motion.div>
  );
}

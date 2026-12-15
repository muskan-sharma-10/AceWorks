"use client";

import React, { useRef } from "react";
import {
  motion,
  type HTMLMotionProps,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import {
  EASE_CORPORATE,
  fadeUpVariants,
  imageRevealVariants,
  scaleRevealVariants,
  slideInVariants,
  staggerContainerVariants,
  staggerItemVariants,
  VIEWPORT_ONCE,
} from "@/components/motion/variants";

interface RevealProps extends HTMLMotionProps<"div"> {
  children: React.ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}

export function Reveal({
  children,
  delay = 0,
  y = 20,
  className = "",
  ...rest
}: RevealProps) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={VIEWPORT_ONCE}
      transition={{
        duration: 0.65,
        delay,
        ease: EASE_CORPORATE,
      }}
      className={className}
      {...rest}
    >
      {children}
    </motion.div>
  );
}

export function SlideIn({
  children,
  direction = "left",
  delay = 0,
  className = "",
}: {
  children: React.ReactNode;
  direction?: "left" | "right";
  delay?: number;
  className?: string;
}) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      variants={slideInVariants(direction)}
      initial="hidden"
      whileInView="visible"
      custom={delay}
      viewport={VIEWPORT_ONCE}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function ScaleReveal({
  children,
  delay = 0,
  className = "",
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      variants={scaleRevealVariants}
      initial="hidden"
      whileInView="visible"
      custom={delay}
      viewport={VIEWPORT_ONCE}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function MaskedTextReveal({
  children,
  delay = 0,
  className = "",
  immediate = false,
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
  immediate?: boolean;
}) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <div className={`overflow-hidden ${className}`}>
      <motion.div
        initial={{ opacity: 0, y: "36%" }}
        {...(immediate
          ? { animate: { opacity: 1, y: "0%" } }
          : {
              whileInView: { opacity: 1, y: "0%" },
              viewport: VIEWPORT_ONCE,
            })}
        transition={{
          duration: 0.78,
          delay,
          ease: EASE_CORPORATE,
        }}
      >
        {children}
      </motion.div>
    </div>
  );
}

interface ImageRevealProps {
  children: React.ReactNode;
  delay?: number;
  className?: string;
  parallax?: boolean;
  immediate?: boolean;
}

export function ImageReveal({
  children,
  delay = 0,
  className = "",
  parallax = false,
  immediate = false,
}: ImageRevealProps) {
  const prefersReduced = useReducedMotion();
  const containerRef = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });
  const parallaxY = useTransform(scrollYProgress, [0, 1], [-14, 14]);

  if (prefersReduced) {
    return (
      <div className={`relative overflow-hidden ${className}`}>{children}</div>
    );
  }

  return (
    <motion.div
      ref={containerRef}
      variants={imageRevealVariants}
      initial="hidden"
      {...(immediate
        ? { animate: "visible" }
        : { whileInView: "visible", viewport: VIEWPORT_ONCE })}
      custom={delay}
      className={`relative overflow-hidden ${className}`}
    >
      {parallax ? (
        <motion.div
          style={{ y: parallaxY }}
          className="relative w-full h-[108%] -top-[4%]"
        >
          {children}
        </motion.div>
      ) : (
        children
      )}
    </motion.div>
  );
}

interface StaggerContainerProps {
  children: React.ReactNode;
  className?: string;
  staggerDelay?: number;
}

export function StaggerContainer({
  children,
  className = "",
  staggerDelay = 0.08,
}: StaggerContainerProps) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.08 }}
      variants={staggerContainerVariants(staggerDelay)}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div variants={staggerItemVariants} className={className}>
      {children}
    </motion.div>
  );
}

export { fadeUpVariants };

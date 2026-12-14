import type { Variants } from "framer-motion";

export const EASE_CORPORATE: [number, number, number, number] = [0.22, 1, 0.36, 1];
export const EASE_SMOOTH: [number, number, number, number] = [0.16, 1, 0.3, 1];

export const VIEWPORT_ONCE = {
  once: true,
  amount: 0.14 as const,
};

export const fadeInVariants: Variants = {
  hidden: { opacity: 0 },
  visible: (delay = 0) => ({
    opacity: 1,
    transition: {
      duration: 0.55,
      delay,
      ease: EASE_CORPORATE,
    },
  }),
};

export const fadeUpVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.65,
      delay,
      ease: EASE_CORPORATE,
    },
  }),
};

export const slideInVariants = (
  direction: "left" | "right" = "left",
  distance = 24
): Variants => ({
  hidden: {
    opacity: 0,
    x: direction === "left" ? -distance : distance,
  },
  visible: (delay = 0) => ({
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.65,
      delay,
      ease: EASE_CORPORATE,
    },
  }),
});

export const staggerContainerVariants = (stagger = 0.08): Variants => ({
  hidden: {},
  visible: {
    transition: {
      staggerChildren: stagger,
    },
  },
});

export const staggerItemVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.58,
      ease: EASE_CORPORATE,
    },
  },
};

export const imageRevealVariants: Variants = {
  hidden: {
    opacity: 0,
    clipPath: "inset(8% 0% 0% 0%)",
    scale: 1.05,
  },
  visible: (delay = 0) => ({
    opacity: 1,
    clipPath: "inset(0% 0% 0% 0%)",
    scale: 1,
    transition: {
      duration: 0.85,
      delay,
      ease: EASE_SMOOTH,
    },
  }),
};

export const scaleRevealVariants: Variants = {
  hidden: { opacity: 0, scale: 0.96 },
  visible: (delay = 0) => ({
    opacity: 1,
    scale: 1,
    transition: {
      duration: 0.6,
      delay,
      ease: EASE_CORPORATE,
    },
  }),
};

export const cardHoverMotion = {
  y: -3,
  transition: { duration: 0.25, ease: EASE_CORPORATE },
};

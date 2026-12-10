import React, { useEffect, useRef } from "react";
import { LazyMotion, MotionConfig, domAnimation, AnimatePresence, animate, useInView } from "motion/react";
import * as m from "motion/react-m";

export { m, AnimatePresence };

export const spring = { type: "spring", stiffness: 420, damping: 34, mass: 0.7 };
export const ease = [0.22, 1, 0.36, 1];

// Root provider: tiny feature bundle, and every animation honours prefers-reduced-motion.
export function MotionRoot({ children }) {
  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </LazyMotion>
  );
}

export const pageVariants = {
  hidden: { opacity: 0, y: 12 },
  show: { opacity: 1, y: 0, transition: { duration: 0.32, ease } },
};

// Container that staggers its direct <Item> children in. Only the first `cap` children animate.
export function Stagger({ children, className, delay = 0.035, as = "div", ...rest }) {
  const Tag = m[as] || m.div;
  return (
    <Tag className={className} initial="hidden" animate="show" variants={{ show: { transition: { staggerChildren: delay } } }} {...rest}>
      {children}
    </Tag>
  );
}
export const itemVariants = {
  hidden: { opacity: 0, y: 10, scale: 0.97 },
  show: { opacity: 1, y: 0, scale: 1, transition: spring },
};
export function Item({ children, className, as = "div", ...rest }) {
  const Tag = m[as] || m.div;
  return <Tag className={className} variants={itemVariants} {...rest}>{children}</Tag>;
}

// Counts a number up to its value when it appears or changes.
export function CountUp({ value, duration = 0.7 }) {
  const ref = useRef(null);
  const prev = useRef(0);
  const num = typeof value === "number" ? value : parseFloat(value);
  useEffect(() => {
    if (!ref.current || !Number.isFinite(num)) return undefined;
    const dec = String(value).includes(".") ? String(value).split(".")[1].length : 0;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) { ref.current.textContent = num.toFixed(dec); return undefined; }
    const c = animate(prev.current, num, { duration, ease, onUpdate: (v) => { if (ref.current) ref.current.textContent = v.toFixed(dec); } });
    prev.current = num;
    return () => c.stop();
  }, [num, duration, value]);
  if (!Number.isFinite(num)) return <>{value}</>;
  return <span ref={ref}>{value}</span>;
}

export const modalBackdrop = { initial: { opacity: 0 }, animate: { opacity: 1 }, exit: { opacity: 0 }, transition: { duration: 0.18 } };
export const modalPanel = {
  initial: { opacity: 0, y: -14, scale: 0.98 },
  animate: { opacity: 1, y: 0, scale: 1, transition: spring },
  exit: { opacity: 0, y: -8, scale: 0.98, transition: { duration: 0.14 } },
};

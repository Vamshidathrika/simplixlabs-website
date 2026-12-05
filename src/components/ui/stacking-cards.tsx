"use client";

import React, { useRef } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useReducedMotion,
  type MotionValue,
} from "framer-motion";

interface StackingCardItemProps {
  index: number;
  total: number;
  progress: MotionValue<number>;
  range: [number, number];
  targetScale: number;
  children: React.ReactNode;
}

function StackingCardItem({
  index,
  progress,
  range,
  targetScale,
  children,
}: StackingCardItemProps) {
  const prefersReducedMotion = useReducedMotion();
  const scale = useTransform(progress, range, [1, targetScale]);

  return (
    <div
      className="md:sticky"
      style={{
        top: `${88 + index * 20}px`,
        zIndex: index + 1,
      }}
    >
      <motion.div
        style={{
          scale: prefersReducedMotion ? 1 : scale,
          transformOrigin: "top center",
        }}
        className="will-change-transform"
      >
        {children}
      </motion.div>
    </div>
  );
}

interface StackingCardsProps {
  children: React.ReactNode[];
  className?: string;
}

export function StackingCards({ children, className = "" }: StackingCardsProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const total = children.length;

  return (
    <div
      ref={containerRef}
      className={`relative flex flex-col gap-6 md:gap-10 md:pb-8 ${className}`}
    >
      {children.map((child, idx) => {
        const targetScale = 1 - (total - 1 - idx) * 0.035;
        const start = idx / Math.max(total, 1);
        return (
          <StackingCardItem
            key={idx}
            index={idx}
            total={total}
            progress={scrollYProgress}
            range={[start, 1]}
            targetScale={targetScale}
          >
            {child}
          </StackingCardItem>
        );
      })}
    </div>
  );
}

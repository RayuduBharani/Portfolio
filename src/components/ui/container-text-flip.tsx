"use client";

import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { cn } from "@/lib/utils";

export interface ContainerTextFlipProps {
  /** Array of words to cycle through in the animation */
  words?: string[];
  /** Time in milliseconds between word transitions */
  interval?: number;
  /** Additional CSS classes to apply to the container */
  className?: string;
  /** Additional CSS classes to apply to the text */
  textClassName?: string;
  /** Duration of the transition animation in milliseconds */
  animationDuration?: number;
}

const PADDING = 30;

/**
 * Pill that cycles through words. The container itself never remounts (that caused a
 * visible flicker); only the text swaps, and the width eases to the next word's size.
 */
export function ContainerTextFlip({
  words = ["better", "modern", "beautiful", "awesome"],
  interval = 3000,
  className,
  textClassName,
  animationDuration = 700,
}: ContainerTextFlipProps) {
  const [index, setIndex] = useState(0);
  const [width, setWidth] = useState<number | null>(null);
  const measureRef = useRef<HTMLSpanElement>(null);
  const word = words[index];

  // Measure the next word with an invisible copy before paint, so the width never jumps.
  useLayoutEffect(() => {
    if (measureRef.current) setWidth(measureRef.current.offsetWidth + PADDING);
  }, [word]);

  useEffect(() => {
    const id = setInterval(() => setIndex((i) => (i + 1) % words.length), interval);
    return () => clearInterval(id);
  }, [words.length, interval]);

  return (
    <motion.div
      initial={false}
      animate={width ? { width } : undefined}
      transition={{ duration: animationDuration / 2000, ease: "easeInOut" }}
      className={cn(
        "relative inline-flex items-center justify-center overflow-hidden whitespace-nowrap rounded-full py-1 text-center text-sm font-bold text-black md:text-sm dark:text-white",
        className,
      )}
      style={width ? undefined : { paddingInline: PADDING / 2 }}
    >
      {/* invisible copy used only for measuring */}
      <span ref={measureRef} aria-hidden className={cn("invisible absolute whitespace-nowrap", textClassName)}>
        {word}
      </span>

      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={word}
          className={cn("inline-block", textClassName)}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: animationDuration / 2500, ease: "easeOut" }}
        >
          {word}
        </motion.span>
      </AnimatePresence>
    </motion.div>
  );
}

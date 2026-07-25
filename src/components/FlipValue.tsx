"use client";

import { useEffect, useRef, useState } from "react";

type FlipValueProps = {
  value: string | number;
  prefix?: string;
  suffix?: string;
};

/**
 * "Departure Board" flip animation, used by every tool's live output panel.
 * Real transition (not the mockup's exact easing, since no public tool
 * mockup was supplied — this is a reasonable original implementation of
 * the same idea: value changes trigger a brief flip/slide).
 */
export function FlipValue({ value, prefix = "", suffix = "" }: FlipValueProps) {
  const [displayValue, setDisplayValue] = useState(value);
  const [flipping, setFlipping] = useState(false);
  const prevValue = useRef(value);

  useEffect(() => {
    if (prevValue.current === value) return;
    setFlipping(true);
    const t = setTimeout(() => {
      setDisplayValue(value);
      setFlipping(false);
      prevValue.current = value;
    }, 110);
    return () => clearTimeout(t);
  }, [value]);

  return (
    <span
      style={{
        fontFamily: "var(--font-mono)",
        display: "inline-block",
        transition: "transform 220ms ease, opacity 220ms ease",
        transform: flipping ? "translateY(-6px)" : "translateY(0)",
        opacity: flipping ? 0 : 1,
      }}
      aria-live="polite"
    >
      {prefix}
      {displayValue}
      {suffix}
    </span>
  );
}

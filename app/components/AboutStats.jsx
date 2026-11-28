"use client";

import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";

const stats = [
  {
    value: 4,
    decimals: 0,
    prefix: "",
    suffix: "+ yrs",
    label: "Performance marketing experience",
  },
  {
    value: 6.5,
    decimals: 1,
    prefix: "₹",
    suffix: "Cr+",
    label: "Ad spend managed by our founders",
  },
  {
    value: 34,
    decimals: 0,
    prefix: "",
    suffix: "",
    label: "Total clients",
  },
  {
    value: 48,
    decimals: 0,
    prefix: "",
    suffix: " hrs",
    label: "From launch to traffic",
  },
];

function StatCounter({ value, decimals, prefix, suffix, label }) {
  const [count, setCount] = useState(0);
  const statRef = useRef(null);
  const hasCounted = useRef(false);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const element = statRef.current;
    if (!element) return undefined;
    let animationFrame = 0;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting || hasCounted.current) return;
        hasCounted.current = true;
        observer.disconnect();

        if (prefersReducedMotion) {
          setCount(value);
          return;
        }

        const duration = 1100;
        const start = performance.now();
        const animate = (now) => {
          const progress = Math.min((now - start) / duration, 1);
          const eased = 1 - (1 - progress) ** 3;
          setCount(value * eased);
          if (progress < 1) animationFrame = requestAnimationFrame(animate);
        };
        animationFrame = requestAnimationFrame(animate);
      },
      { threshold: 0.35 },
    );

    observer.observe(element);
    return () => {
      observer.disconnect();
      if (animationFrame) cancelAnimationFrame(animationFrame);
    };
  }, [prefersReducedMotion, value]);

  return (
    <div ref={statRef} className="about-stat">
      <p className="about-stat-value" aria-label={`${prefix}${value}${suffix}`}>
        {prefix}{count.toFixed(decimals)}{suffix}
      </p>
      <p className="about-stat-label">{label}</p>
    </div>
  );
}

export default function AboutStats({ className = "" }) {
  return (
    <div className={`about-stats-strip ${className}`}>
      {stats.map((stat) => (
        <StatCounter key={stat.label} {...stat} />
      ))}
    </div>
  );
}

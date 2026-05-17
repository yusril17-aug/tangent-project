"use client";

import { useEffect, useState } from "react";

interface MetricTickerProps {
  value: number;
  duration?: number; // duration in ms
}

export function MetricTicker({ value, duration = 400 }: MetricTickerProps) {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    let startTime: number | null = null;
    let animationFrameId: number;

    const easeOutExpo = (t: number): number => {
      return t === 1 ? 1 : 1 - Math.pow(2, -10 * t);
    };

    const animate = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = timestamp - startTime;
      const percentage = Math.min(progress / duration, 1);

      // Apply ease out for mechanical rapid deceleration
      const easedProgress = easeOutExpo(percentage);

      setCurrent(Math.floor(easedProgress * value));

      if (progress < duration) {
        animationFrameId = requestAnimationFrame(animate);
      } else {
        setCurrent(value); // ensure it lands exactly on the target value
      }
    };

    animationFrameId = requestAnimationFrame(animate);

    return () => cancelAnimationFrame(animationFrameId);
  }, [value, duration]);

  return <span className="tabular-nums">{current.toLocaleString()}</span>;
}

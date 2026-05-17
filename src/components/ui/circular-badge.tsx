"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/lib/cn";

interface CircularBadgeProps {
  text?: string;
  size?: number;
  className?: string;
}

export function CircularBadge({
  text = "PREMIUM 3D ASSETS • TANGENT MARKETPLACE • ",
  size = 120,
  className,
}: CircularBadgeProps) {
  const textRef = useRef<SVGTextPathElement>(null);

  useEffect(() => {
    // Text is set via SVG textPath, no JS needed for rotation — pure CSS handles it
  }, []);

  return (
    <div
      className={cn(
        "relative flex items-center justify-center",
        className
      )}
      style={{ width: size, height: size }}
    >
      {/* Spinning text ring */}
      <svg
        viewBox="0 0 200 200"
        className="w-full h-full animate-spin"
        style={{ animationDuration: "12s" }}
      >
        <defs>
          <path
            id="circlePath"
            d="M 100, 100 m -75, 0 a 75,75 0 1,1 150,0 a 75,75 0 1,1 -150,0"
          />
        </defs>
        <text
          fill="currentColor"
          className="text-tangent-deep"
          fontSize="14"
          fontFamily="monospace"
          fontWeight="bold"
          letterSpacing="3"
        >
          <textPath ref={textRef} href="#circlePath">
            {text}
          </textPath>
        </text>
      </svg>

      {/* Center icon — arrow */}
      <div className="absolute inset-0 flex items-center justify-center">
        <svg
          width={size * 0.25}
          height={size * 0.25}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="square"
          className="text-tangent-deep"
        >
          <path d="M7 17L17 7" />
          <path d="M7 7h10v10" />
        </svg>
      </div>
    </div>
  );
}

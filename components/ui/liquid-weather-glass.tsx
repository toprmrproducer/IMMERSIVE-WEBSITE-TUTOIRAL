// @ts-nocheck
"use client";
import React, { useState } from "react";
import { motion } from "motion/react";
import { cn } from "@/lib/utils";

interface LiquidGlassCardProps {
  children: React.ReactNode;
  className?: string;
  draggable?: boolean;
  expandable?: boolean;
  width?: string;
  height?: string;
  expandedWidth?: string;
  expandedHeight?: string;
  blurIntensity?: "sm" | "md" | "lg" | "xl";
  shadowIntensity?: "none" | "xs" | "sm" | "md" | "lg" | "xl";
  borderRadius?: string;
  glowIntensity?: "none" | "xs" | "sm" | "md" | "lg" | "xl";
  style?: React.CSSProperties;
}

export const LiquidGlassCard = ({
  children,
  className = "",
  draggable = false,
  expandable = false,
  width,
  height,
  expandedWidth,
  expandedHeight,
  blurIntensity = "xl",
  borderRadius = "32px",
  glowIntensity = "sm",
  shadowIntensity = "md",
  style,
  ...props
}: LiquidGlassCardProps) => {
  const [isExpanded, setIsExpanded] = useState(false);

  const handleToggleExpansion = (e: any) => {
    if (!expandable) return;
    if (e.target.closest("a, button, input, select, textarea")) return;
    setIsExpanded(!isExpanded);
  };

  const blurClasses: Record<string, string> = {
    sm: "backdrop-blur-sm",
    md: "backdrop-blur-md",
    lg: "backdrop-blur-lg",
    xl: "backdrop-blur-xl",
  };

  const shadowStyles: Record<string, string> = {
    none: "inset 0 0 0 0 rgba(255,255,255,0)",
    xs:
      "inset 1px 1px 1px 0 rgba(255,255,255,0.3), inset -1px -1px 1px 0 rgba(255,255,255,0.3)",
    sm:
      "inset 2px 2px 2px 0 rgba(255,255,255,0.35), inset -2px -2px 2px 0 rgba(255,255,255,0.35)",
    md:
      "inset 3px 3px 3px 0 rgba(255,255,255,0.45), inset -3px -3px 3px 0 rgba(255,255,255,0.45)",
    lg:
      "inset 4px 4px 4px 0 rgba(255,255,255,0.5), inset -4px -4px 4px 0 rgba(255,255,255,0.5)",
    xl:
      "inset 6px 6px 6px 0 rgba(255,255,255,0.55), inset -6px -6px 6px 0 rgba(255,255,255,0.55)",
  };

  const glowStyles: Record<string, string> = {
    none: "0 4px 4px rgba(0,0,0,0.05)",
    xs: "0 4px 4px rgba(0,0,0,0.15), 0 0 16px rgba(255,255,255,0.05)",
    sm: "0 4px 4px rgba(0,0,0,0.15), 0 0 24px rgba(255,255,255,0.1)",
    md: "0 4px 4px rgba(0,0,0,0.15), 0 0 32px rgba(255,255,255,0.15)",
    lg: "0 4px 4px rgba(0,0,0,0.15), 0 0 40px rgba(255,255,255,0.2)",
    xl: "0 4px 4px rgba(0,0,0,0.15), 0 0 48px rgba(255,255,255,0.25)",
  };

  return (
    <>
      <svg className="hidden" aria-hidden="true">
        <defs>
          <filter
            id="glass-blur"
            x="0"
            y="0"
            width="100%"
            height="100%"
            filterUnits="objectBoundingBox"
          >
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.003 0.007"
              numOctaves="1"
              result="turbulence"
            />
            <feDisplacementMap
              in="SourceGraphic"
              in2="turbulence"
              scale="200"
              xChannelSelector="R"
              yChannelSelector="G"
            />
          </filter>
        </defs>
      </svg>
      <motion.div
        className={cn(
          "relative",
          draggable ? "cursor-grab active:cursor-grabbing" : "",
          expandable ? "cursor-pointer" : "",
          className
        )}
        style={{
          borderRadius,
          ...(width && { width }),
          ...(height && { height }),
          ...style,
        }}
        whileHover={{ scale: 1.01 }}
        whileTap={{ scale: 0.98 }}
        onClick={expandable ? handleToggleExpansion : undefined}
        {...(draggable
          ? {
              drag: true,
              dragConstraints: { left: 0, right: 0, top: 0, bottom: 0 },
              dragElastic: 0.3,
              whileDrag: { scale: 1.02 },
            }
          : {})}
        {...props}
      >
        <div
          className={`absolute inset-0 ${blurClasses[blurIntensity]} z-0`}
          style={{ borderRadius, filter: "url(#glass-blur)" }}
        />
        <div
          className="absolute inset-0 z-10"
          style={{ borderRadius, boxShadow: glowStyles[glowIntensity] }}
        />
        <div
          className="absolute inset-0 z-20"
          style={{ borderRadius, boxShadow: shadowStyles[shadowIntensity] }}
        />
        <div className="relative z-30">{children}</div>
      </motion.div>
    </>
  );
};

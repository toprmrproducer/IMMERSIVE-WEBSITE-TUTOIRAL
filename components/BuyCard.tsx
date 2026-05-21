"use client";

import { motion, AnimatePresence } from "motion/react";
import { LiquidGlassCard } from "@/components/ui/liquid-weather-glass";
import type { Frame } from "@/config/frames";

export default function BuyCard({
  frame,
  visible,
}: {
  frame: Frame;
  visible: boolean;
}) {
  const handleBuy = () => {
    const el = document.getElementById("catalog");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <AnimatePresence mode="wait">
      {visible && frame.price && (
        <motion.div
          key={frame.id}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: 12 }}
          transition={{ duration: 0.55, ease: [0.25, 0.46, 0.45, 0.94] }}
        >
          <LiquidGlassCard
            borderRadius="20px"
            blurIntensity="lg"
            shadowIntensity="xs"
            glowIntensity="xs"
            draggable={false}
            className="p-7 bg-black/25 border border-white/10"
            style={{ maxWidth: 280 }}
          >
            <p
              style={{
                fontFamily: '"Inter", sans-serif',
                fontSize: 9,
                letterSpacing: "0.35em",
                textTransform: "uppercase",
                color: "#F2D28B",
                marginBottom: 10,
              }}
            >
              Fragrance
            </p>
            <h3
              style={{
                fontFamily: '"Cormorant Garamond", serif',
                fontSize: 26,
                fontWeight: 400,
                color: "#F6F3F0",
                letterSpacing: "0.04em",
                marginBottom: 16,
              }}
            >
              {frame.title}
            </h3>

            {frame.notes && frame.notes.length > 0 && (
              <ul
                style={{
                  listStyle: "none",
                  padding: 0,
                  margin: "0 0 18px 0",
                  display: "flex",
                  flexDirection: "column",
                  gap: 7,
                }}
              >
                {frame.notes.map((note) => (
                  <li
                    key={note}
                    style={{
                      fontFamily: '"Inter", sans-serif',
                      fontSize: 12,
                      color: "rgba(246,243,240,0.6)",
                      letterSpacing: "0.1em",
                      display: "flex",
                      alignItems: "center",
                      gap: 9,
                    }}
                  >
                    <span style={{ color: "#F2D28B", fontSize: 7 }}>◆</span>
                    {note}
                  </li>
                ))}
              </ul>
            )}

            <p
              style={{
                fontFamily: '"Cormorant Garamond", serif',
                fontSize: 28,
                color: "#F6F3F0",
                fontWeight: 400,
                letterSpacing: "0.04em",
                marginBottom: 20,
              }}
            >
              {frame.price}
            </p>

            <motion.button
              onClick={handleBuy}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              style={{
                width: "100%",
                padding: "13px 0",
                borderRadius: 999,
                border: "1px solid #F2D28B",
                background: "transparent",
                color: "#F2D28B",
                fontFamily: '"Inter", sans-serif',
                fontSize: 10,
                letterSpacing: "0.22em",
                textTransform: "uppercase",
                cursor: "pointer",
                marginBottom: 12,
                transition: "background 0.25s",
              }}
              onMouseEnter={(e) =>
                ((e.currentTarget as HTMLElement).style.background =
                  "rgba(242,210,139,0.1)")
              }
              onMouseLeave={(e) =>
                ((e.currentTarget as HTMLElement).style.background =
                  "transparent")
              }
            >
              {frame.ctaPrimary || `Buy now — ${frame.price}`}
            </motion.button>

            {frame.ctaSecondary && (
              <button
                style={{
                  width: "100%",
                  background: "none",
                  border: "none",
                  color: "rgba(246,243,240,0.5)",
                  fontFamily: '"Inter", sans-serif',
                  fontSize: 10,
                  letterSpacing: "0.2em",
                  textTransform: "uppercase",
                  cursor: "pointer",
                  textDecoration: "underline",
                  textUnderlineOffset: 4,
                  padding: 0,
                  transition: "color 0.25s",
                }}
                onMouseEnter={(e) =>
                  ((e.currentTarget as HTMLElement).style.color = "#F6F3F0")
                }
                onMouseLeave={(e) =>
                  ((e.currentTarget as HTMLElement).style.color =
                    "rgba(246,243,240,0.5)")
                }
              >
                {frame.ctaSecondary}
              </button>
            )}
          </LiquidGlassCard>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

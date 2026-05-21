"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";

const fragrances = [
  { name: "Maheshwari",       href: "#maheshwari" },
  { name: "Mahalakshmi",      href: "#mahalakshmi" },
  { name: "Mahakali",         href: "#mahakali" },
  { name: "Mahashakti",       href: "#mahashakti" },
  { name: "Jungle Essence",   href: "#jungle-essence" },
  { name: "Himalaya Essence", href: "#himalaya-essence" },
];

// ── Monogram logo ─────────────────────────────────────────────────────────────
const IFLogo = () => (
  <a
    href="#hero"
    style={{
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      gap: 3,
      textDecoration: "none",
    }}
    aria-label="Indian Fragrances"
  >
    {/* Circular seal */}
    <div
      style={{
        position: "relative",
        width: 40,
        height: 40,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      {/* SVG ring + ornaments */}
      <svg
        width="40"
        height="40"
        viewBox="0 0 40 40"
        fill="none"
        style={{ position: "absolute", inset: 0 }}
        aria-hidden="true"
      >
        <circle
          cx="20"
          cy="20"
          r="18.5"
          stroke="#F2D28B"
          strokeWidth="0.7"
          strokeOpacity="0.65"
        />
        {/* Top diamond ornament */}
        <polygon
          points="20,2 21.4,4.2 20,6.4 18.6,4.2"
          fill="#F2D28B"
          fillOpacity="0.65"
        />
        {/* Bottom diamond ornament */}
        <polygon
          points="20,33.6 21.4,35.8 20,38 18.6,35.8"
          fill="#F2D28B"
          fillOpacity="0.65"
        />
        {/* Left tick */}
        <line
          x1="1.5"
          y1="20"
          x2="4"
          y2="20"
          stroke="#F2D28B"
          strokeWidth="0.7"
          strokeOpacity="0.4"
        />
        {/* Right tick */}
        <line
          x1="36"
          y1="20"
          x2="38.5"
          y2="20"
          stroke="#F2D28B"
          strokeWidth="0.7"
          strokeOpacity="0.4"
        />
      </svg>
      {/* IF monogram */}
      <span
        style={{
          fontFamily: '"Cormorant Garamond", serif',
          fontSize: 15,
          fontWeight: 400,
          letterSpacing: "0.1em",
          color: "#F2D28B",
          lineHeight: 1,
          position: "relative",
          zIndex: 1,
          userSelect: "none",
        }}
      >
        IF
      </span>
    </div>
    {/* Sub-brand label */}
    <span
      style={{
        fontFamily: '"Inter", sans-serif',
        fontSize: 6.5,
        letterSpacing: "0.32em",
        textTransform: "uppercase",
        color: "rgba(242,210,139,0.55)",
        lineHeight: 1,
      }}
    >
      Fragrances
    </span>
  </a>
);

// ─────────────────────────────────────────────────────────────────────────────
export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [expOpen, setExpOpen]   = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 60);
    fn();
    window.addEventListener("scroll", fn, { passive: true });
    return () => window.removeEventListener("scroll", fn);
  }, []);

  return (
    <motion.header
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 100,
        display: "flex",
        justifyContent: "center",
        paddingTop: 16,
        pointerEvents: "none",
      }}
      initial={{ y: -90, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.95, ease: [0.25, 0.46, 0.45, 0.94] }}
    >
      <nav
        style={{
          pointerEvents: "all",
          display: "flex",
          alignItems: "center",
          gap: 24,
          padding: "8px 20px 8px 20px",
          borderRadius: 999,
          border: "1px solid rgba(255,255,255,0.1)",
          backdropFilter: "blur(24px)",
          WebkitBackdropFilter: "blur(24px)",
          background: scrolled ? "rgba(5,5,9,0.8)" : "rgba(5,5,9,0.45)",
          transition: "background 0.4s ease",
        }}
      >
        {/* Logo */}
        <IFLogo />

        <div
          style={{ width: 1, height: 20, background: "rgba(255,255,255,0.12)" }}
        />

        {/* Experience with dropdown */}
        <div
          style={{ position: "relative" }}
          onMouseEnter={() => setExpOpen(true)}
          onMouseLeave={() => setExpOpen(false)}
        >
          <button
            style={{
              background: "none",
              border: "none",
              fontFamily: '"Inter", sans-serif',
              fontSize: 10,
              letterSpacing: "0.22em",
              textTransform: "uppercase",
              color: "rgba(246,243,240,0.72)",
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              gap: 5,
              padding: "4px 0",
              transition: "color 0.2s",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.color = "#F6F3F0")}
            onMouseLeave={(e) =>
              (e.currentTarget.style.color = "rgba(246,243,240,0.72)")
            }
          >
            Experience
            <motion.span
              animate={{ rotate: expOpen ? 180 : 0 }}
              transition={{ duration: 0.25 }}
              style={{ fontSize: 7, opacity: 0.6, display: "inline-block" }}
            >
              ▼
            </motion.span>
          </button>

          <AnimatePresence>
            {expOpen && (
              <motion.div
                initial={{ opacity: 0, y: 10, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 8, scale: 0.96 }}
                transition={{ duration: 0.2, ease: "easeOut" }}
                style={{
                  position: "absolute",
                  top: "calc(100% + 14px)",
                  left: "50%",
                  transform: "translateX(-50%)",
                  minWidth: 210,
                  borderRadius: 16,
                  border: "1px solid rgba(255,255,255,0.1)",
                  backdropFilter: "blur(24px)",
                  WebkitBackdropFilter: "blur(24px)",
                  background: "rgba(5,5,9,0.9)",
                  padding: "8px 6px",
                  zIndex: 200,
                }}
              >
                {fragrances.map((f, i) => (
                  <motion.a
                    key={f.name}
                    href={f.href}
                    initial={{ opacity: 0, x: -6 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.04 }}
                    style={{
                      display: "block",
                      padding: "9px 14px",
                      fontFamily: '"Cormorant Garamond", serif',
                      fontSize: 14,
                      letterSpacing: "0.06em",
                      color: "rgba(246,243,240,0.85)",
                      textDecoration: "none",
                      borderRadius: 10,
                      transition: "background 0.15s, color 0.15s",
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.background =
                        "rgba(242,210,139,0.07)";
                      e.currentTarget.style.color = "#F6F3F0";
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.background = "transparent";
                      e.currentTarget.style.color = "rgba(246,243,240,0.85)";
                    }}
                  >
                    {f.name}
                  </motion.a>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Collection */}
        <a
          href="#catalog"
          style={{
            fontFamily: '"Inter", sans-serif',
            fontSize: 10,
            letterSpacing: "0.22em",
            textTransform: "uppercase",
            color: "rgba(246,243,240,0.72)",
            textDecoration: "none",
            transition: "color 0.2s",
          }}
          onMouseEnter={(e) => (e.currentTarget.style.color = "#F6F3F0")}
          onMouseLeave={(e) =>
            (e.currentTarget.style.color = "rgba(246,243,240,0.72)")
          }
        >
          Collection
        </a>

        {/* Story */}
        <a
          href="#story"
          style={{
            fontFamily: '"Inter", sans-serif',
            fontSize: 10,
            letterSpacing: "0.22em",
            textTransform: "uppercase",
            color: "rgba(246,243,240,0.72)",
            textDecoration: "none",
            transition: "color 0.2s",
          }}
          onMouseEnter={(e) => (e.currentTarget.style.color = "#F6F3F0")}
          onMouseLeave={(e) =>
            (e.currentTarget.style.color = "rgba(246,243,240,0.72)")
          }
        >
          Story
        </a>

        <div
          style={{ width: 1, height: 20, background: "rgba(255,255,255,0.12)" }}
        />

        {/* Shop Now */}
        <motion.a
          href="#catalog"
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.97 }}
          style={{
            padding: "8px 20px",
            borderRadius: 999,
            border: "1px solid #F2D28B",
            background: "transparent",
            color: "#F2D28B",
            fontFamily: '"Inter", sans-serif',
            fontSize: 9,
            letterSpacing: "0.25em",
            textTransform: "uppercase",
            textDecoration: "none",
            transition: "background 0.25s",
            whiteSpace: "nowrap",
          }}
          onMouseEnter={(e) =>
            (e.currentTarget.style.background = "rgba(242,210,139,0.1)")
          }
          onMouseLeave={(e) =>
            (e.currentTarget.style.background = "transparent")
          }
        >
          Shop Now
        </motion.a>
      </nav>
    </motion.header>
  );
}

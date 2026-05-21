import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { frames } from "@/config/frames";
import type { Frame } from "@/config/frames";
import FrameText from "@/components/FrameText";
import BuyCard from "@/components/BuyCard";

// ─── Cloudinary video sources ─────────────────────────────────────────────────
const INTRO_VIDEO =
  "https://res.cloudinary.com/drql9cjic/video/upload/v1779364541/Fairy_plain_with_fireflies_and_202605201940_yc5vnp.mp4";
const EXPERIENCE_VIDEO =
  "https://res.cloudinary.com/drql9cjic/video/upload/v1779365073/Scroll_based_website_1_j5b72d.mp4";

// ─── Segment timeline (seconds) ──────────────────────────────────────────────
const SEGMENTS = [
  { id: "entry",            frameId: "entry",            transitionStart:  0, transitionEnd:  2, loopStart:  2, loopEnd:  3, scrollResume:  3 },
  { id: "maheshwari",       frameId: "maheshwari",       transitionStart:  3, transitionEnd:  6, loopStart:  6, loopEnd:  8, scrollResume:  8 },
  { id: "mahalakshmi",      frameId: "mahalakshmi",      transitionStart:  8, transitionEnd: 12, loopStart: 12, loopEnd: 16, scrollResume: 16 },
  { id: "mahakali",         frameId: "mahakali",         transitionStart: 16, transitionEnd: 21, loopStart: 21, loopEnd: 24, scrollResume: 24 },
  { id: "mahashakti",       frameId: "mahashakti",       transitionStart: 24, transitionEnd: 28, loopStart: 28, loopEnd: 32, scrollResume: 32 },
  { id: "jungle-essence",   frameId: "jungle-essence",   transitionStart: 32, transitionEnd: 36, loopStart: 36, loopEnd: 40, scrollResume: 40 },
  { id: "himalaya-essence", frameId: "himalaya-essence", transitionStart: 40, transitionEnd: 45, loopStart: 45, loopEnd: 50, scrollResume: 50 },
  { id: "outro",            frameId: "loop-complete",    transitionStart: 50, transitionEnd: 55, loopStart: 50, loopEnd: 55, scrollResume: 55 },
] as const;

const TOTAL_VIDEO_DURATION = 55;
const PX_PER_SECOND        = 200;
const TOTAL_SCROLL_PX      = TOTAL_VIDEO_DURATION * PX_PER_SECOND; // 11000
const LERP_FACTOR          = 0.08;
const SEEK_INTERVAL_MS     = 1000 / 24; // cap seeks at 24fps

// Frames that don't show product panels
const NO_PANEL_FRAMES = new Set(["entry", "loop-complete"]);

type Segment = (typeof SEGMENTS)[number];
type Mode    = "IDLE" | "SCRUB" | "LOOP";

function segmentFromTime(t: number): Segment {
  return (
    SEGMENTS.find((s) => t >= s.transitionStart && t < s.loopEnd) ??
    SEGMENTS[SEGMENTS.length - 1]
  ) as Segment;
}

export default function Hero() {
  const heroRef    = useRef<HTMLDivElement>(null);
  const stageRef   = useRef<HTMLDivElement>(null);
  const idleVidRef = useRef<HTMLVideoElement>(null);
  const expVidRef  = useRef<HTMLVideoElement>(null);

  // Logic refs — no stale closures
  const modeRef             = useRef<Mode>("IDLE");
  const segmentRef          = useRef<Segment>(SEGMENTS[0] as Segment);
  const lastProgressRef     = useRef<number>(0);
  const lastProgressMsRef   = useRef<number>(Date.now());
  const isResettingRef      = useRef<boolean>(false);
  const rafRef              = useRef<number | null>(null);
  const lastSeekMsRef       = useRef<number>(0);
  // Lerp state
  const targetTimeRef       = useRef<number>(0);
  const smoothedTimeRef     = useRef<number>(0);

  // Render state
  const [mode, setMode]                 = useState<Mode>("IDLE");
  const [currentFrame, setCurrentFrame] = useState<Frame>(frames[0]);

  useEffect(() => {
    const hero  = heroRef.current;
    const stage = stageRef.current;
    const exp   = expVidRef.current;
    if (!hero || !stage || !exp) return;

    let stInstance: any = null;

    // ── Unified RAF: lerp + throttled seek + loop watchdog ───────────────
    const rafLoop = (timestamp: number) => {
      const v   = expVidRef.current;
      const seg = segmentRef.current;
      if (!v) { rafRef.current = requestAnimationFrame(rafLoop); return; }

      const idleMs = Date.now() - lastProgressMsRef.current;

      if (modeRef.current === "SCRUB") {
        // Lerp smoothed → target
        const delta = targetTimeRef.current - smoothedTimeRef.current;
        if (Math.abs(delta) > 0.0005) {
          smoothedTimeRef.current += delta * LERP_FACTOR;
        }

        // Throttle actual DOM seek to 24fps + readyState guard
        const seekDelta = Math.abs(smoothedTimeRef.current - v.currentTime);
        if (
          timestamp - lastSeekMsRef.current >= SEEK_INTERVAL_MS &&
          v.readyState >= 2 &&
          seekDelta > 0.04
        ) {
          v.currentTime     = smoothedTimeRef.current;
          lastSeekMsRef.current = timestamp;
        }

        // SCRUB → LOOP after 550ms of no progress change
        if (
          idleMs > 550 &&
          v.currentTime >= seg.loopStart &&
          v.currentTime <  seg.loopEnd
        ) {
          modeRef.current = "LOOP";
          setMode("LOOP");
          v.play().catch(() => {});
        }
      }

      if (modeRef.current === "LOOP") {
        if (v.paused) v.play().catch(() => {});
        if (v.currentTime >= seg.loopEnd || v.currentTime < seg.loopStart) {
          v.currentTime = seg.loopStart;
        }
      }

      rafRef.current = requestAnimationFrame(rafLoop);
    };

    // ── ScrollTrigger setup ───────────────────────────────────────────────
    const init = async () => {
      const { gsap }           = await import("gsap");
      const { ScrollTrigger }  = await import("gsap/ScrollTrigger");
      const { ScrollToPlugin } = await import("gsap/ScrollToPlugin");
      gsap.registerPlugin(ScrollTrigger, ScrollToPlugin);

      ScrollTrigger.getAll().forEach((t: any) => t.kill());
      exp.pause();
      exp.currentTime         = 0;
      smoothedTimeRef.current = 0;
      targetTimeRef.current   = 0;

      stInstance = ScrollTrigger.create({
        trigger:       hero,
        start:         "top top",
        end:           `+=${TOTAL_SCROLL_PX}`,
        pin:           stage,
        pinSpacing:    true,
        anticipatePin: 1,
        onUpdate: (self: any) => {
          const p = self.progress;

          // ── IDLE at top ──────────────────────────────────────────────
          if (p < 0.004) {
            if (modeRef.current !== "IDLE") {
              modeRef.current         = "IDLE";
              setMode("IDLE");
              exp.pause();
              exp.currentTime         = 0;
              smoothedTimeRef.current = 0;
              targetTimeRef.current   = 0;
              segmentRef.current      = SEGMENTS[0] as Segment;
              setCurrentFrame(frames[0]);
            }
            return;
          }

          // ── Track real scroll stops (significant progress change) ────
          if (Math.abs(p - lastProgressRef.current) > 0.0008) {
            lastProgressRef.current   = p;
            lastProgressMsRef.current = Date.now();
          }

          // ── Wake SCRUB ───────────────────────────────────────────────
          if (modeRef.current === "IDLE") {
            modeRef.current = "SCRUB";
            setMode("SCRUB");
          } else if (modeRef.current === "LOOP") {
            modeRef.current = "SCRUB";
            setMode("SCRUB");
            exp.pause();
            const resumeT             = segmentRef.current.scrollResume;
            exp.currentTime           = resumeT;
            smoothedTimeRef.current   = resumeT;
            targetTimeRef.current     = resumeT;
          }

          // ── Target time (clamped per segment) ────────────────────────
          let next = p * TOTAL_VIDEO_DURATION;
          const seg = segmentFromTime(next);

          if (seg.id !== segmentRef.current.id) {
            segmentRef.current = seg;
            const f = frames.find((fr) => fr.id === seg.frameId) ?? frames[0];
            setCurrentFrame(f);
          }

          if (next < seg.transitionStart) next = seg.transitionStart;
          if (next > seg.scrollResume)    next = seg.scrollResume;
          targetTimeRef.current = next;

          // ── Outro reset ──────────────────────────────────────────────
          if (p > 0.98 && !isResettingRef.current) {
            isResettingRef.current = true;
            setTimeout(() => {
              gsap.to(window, {
                scrollTo:   { y: hero, offsetY: 0 },
                duration:   2.5,
                ease:       "power2.inOut",
                onComplete: () => {
                  exp.pause();
                  exp.currentTime         = 0;
                  smoothedTimeRef.current = 0;
                  targetTimeRef.current   = 0;
                  modeRef.current         = "IDLE";
                  setMode("IDLE");
                  segmentRef.current      = SEGMENTS[0] as Segment;
                  setCurrentFrame(frames[0]);
                  isResettingRef.current  = false;
                },
              });
            }, 1500);
          }
        },
      });

      ScrollTrigger.refresh();
      rafRef.current = requestAnimationFrame(rafLoop);
    };

    if (exp.readyState >= 1) init();
    else exp.addEventListener("loadedmetadata", init);

    return () => {
      exp.removeEventListener("loadedmetadata", init);
      if (stInstance) stInstance.kill();
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const isIdle        = mode === "IDLE";
  const showPanels    = !isIdle && !NO_PANEL_FRAMES.has(currentFrame.id);

  return (
    <section
      id="hero"
      ref={heroRef}
      style={{
        position: "relative",
        background: "#050509",
        minHeight: `calc(100vh + ${TOTAL_SCROLL_PX}px)`,
      }}
    >
      {/* ── Pinned full-bleed stage ──────────────────────────────────── */}
      <div
        ref={stageRef}
        id="heroStage"
        style={{
          position: "sticky",
          top: 0,
          width: "100%",
          height: "100vh",
          background: "#050509",
          overflow: "hidden",
        }}
      >
        {/* ── Intro / idle video ───────────────────────────────────────── */}
        <video
          ref={idleVidRef}
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          crossOrigin="anonymous"
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            objectFit: "cover",
            zIndex: 1,
            willChange: "transform",
            transform: "translateZ(0)",
            backfaceVisibility: "hidden",
            WebkitBackfaceVisibility: "hidden",
            opacity: isIdle ? 1 : 0,
            transition: "opacity 0.9s ease",
          }}
        >
          <source src={INTRO_VIDEO} type="video/mp4" />
        </video>

        {/* ── Experience video (scrubbed) ──────────────────────────────── */}
        <video
          ref={expVidRef}
          muted
          playsInline
          preload="auto"
          crossOrigin="anonymous"
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            objectFit: "cover",
            zIndex: 2,
            willChange: "transform",
            transform: "translateZ(0)",
            backfaceVisibility: "hidden",
            WebkitBackfaceVisibility: "hidden",
            opacity: isIdle ? 0 : 1,
            transition: "opacity 0.9s ease",
          }}
        >
          <source src={EXPERIENCE_VIDEO} type="video/mp4" />
        </video>

        {/* ── Radial vignette ──────────────────────────────────────────── */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            zIndex: 3,
            pointerEvents: "none",
            background:
              "radial-gradient(ellipse 80% 80% at 50% 50%, transparent 40%, rgba(5,5,9,0.55) 100%)",
          }}
        />

        {/* ── Idle scroll hint ─────────────────────────────────────────── */}
        <AnimatePresence>
          {isIdle && (
            <motion.div
              key="scroll-hint"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.8 }}
              style={{
                position: "absolute",
                bottom: 36,
                left: "50%",
                transform: "translateX(-50%)",
                zIndex: 5,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: 8,
                pointerEvents: "none",
              }}
            >
              <div
                style={{
                  width: 1,
                  height: 44,
                  background: "linear-gradient(to bottom, transparent, #F2D28B)",
                  animation: "scrollLine 2s ease-in-out infinite",
                }}
              />
              <span
                style={{
                  fontFamily: '"Inter", sans-serif',
                  fontSize: 9,
                  letterSpacing: "0.32em",
                  color: "rgba(242,210,139,0.65)",
                  textTransform: "uppercase",
                }}
              >
                Scroll
              </span>
            </motion.div>
          )}
        </AnimatePresence>

        {/* ── FrameText (left) + BuyCard (right) — product scenes only ─── */}
        {showPanels && (
          <div
            style={{
              position: "absolute",
              inset: 0,
              zIndex: 4,
              display: "grid",
              gridTemplateColumns: "minmax(280px, 1fr) 2.4fr minmax(280px, 1fr)",
              pointerEvents: "none",
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "flex-start",
                padding: "80px 20px 80px 44px",
                pointerEvents: "auto",
              }}
            >
              <FrameText frame={currentFrame} visible={true} />
            </div>
            <div />
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "flex-end",
                padding: "80px 44px 80px 20px",
                pointerEvents: "auto",
              }}
            >
              <BuyCard frame={currentFrame} visible={true} />
            </div>
          </div>
        )}

        {/* ── Chapter dots ─────────────────────────────────────────────── */}
        {!isIdle && (
          <div
            style={{
              position: "absolute",
              bottom: 28,
              left: "50%",
              transform: "translateX(-50%)",
              zIndex: 6,
              display: "flex",
              gap: 8,
            }}
          >
            {SEGMENTS.filter(
              (s) => s.id !== "entry" && s.id !== "outro"
            ).map((seg) => (
              <div
                key={seg.id}
                title={seg.id}
                style={{
                  width: currentFrame.id === seg.frameId ? 24 : 6,
                  height: 6,
                  borderRadius: 3,
                  background:
                    currentFrame.id === seg.frameId
                      ? "#F2D28B"
                      : "rgba(246,243,240,0.22)",
                  transition: "all 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94)",
                }}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

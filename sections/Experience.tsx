import { useEffect, useRef, useState } from "react";
import { frames } from "@/config/frames";
import type { Frame } from "@/config/frames";
import FrameText from "@/components/FrameText";
import BuyCard from "@/components/BuyCard";

// ─── Segment timeline ────────────────────────────────────────────────────────
const SEGMENTS = [
  { id: "entry",            frameId: "entry",            transitionStart:  0, transitionEnd:  2, loopStart:  2, loopEnd:  3, scrollResume:  3 },
  { id: "maheshwari",       frameId: "maheshwari",       transitionStart:  3, transitionEnd:  6, loopStart:  6, loopEnd:  8, scrollResume:  8 },
  { id: "mahalakshmi",      frameId: "mahalakshmi",      transitionStart:  8, transitionEnd: 12, loopStart: 12, loopEnd: 16, scrollResume: 16 },
  { id: "mahakali",         frameId: "mahakali",         transitionStart: 16, transitionEnd: 21, loopStart: 21, loopEnd: 24, scrollResume: 24 },
  { id: "mahashakti",       frameId: "mahashakti",       transitionStart: 24, transitionEnd: 28, loopStart: 28, loopEnd: 32, scrollResume: 32 },
  { id: "jungle-essence",   frameId: "jungle-essence",   transitionStart: 32, transitionEnd: 36, loopStart: 36, loopEnd: 40, scrollResume: 40 },
  { id: "himalaya-essence", frameId: "himalaya-essence", transitionStart: 40, transitionEnd: 45, loopStart: 45, loopEnd: 50, scrollResume: 50 },
  { id: "outro",            frameId: "loop-complete",    transitionStart: 50, transitionEnd: 56, loopStart: 50, loopEnd: 56, scrollResume: 56 },
] as const;

const TOTAL_VIDEO_DURATION = 56; // actual video duration
const TOTAL_SCROLL_PX      = 8000;

type Segment = typeof SEGMENTS[number];
type Mode    = "SCRUB" | "LOOP";

// ─── Helpers ─────────────────────────────────────────────────────────────────
function segmentFromTime(t: number): Segment {
  return (
    ([...SEGMENTS].reverse().find((s) => t >= s.transitionStart) ??
      SEGMENTS[0]) as Segment
  );
}

function frameFromSegment(seg: Segment): Frame {
  return frames.find((f) => f.id === seg.frameId) ?? frames[0];
}

// ─── Component ───────────────────────────────────────────────────────────────
export default function Experience() {
  const sectionRef      = useRef<HTMLDivElement>(null);
  const stageRef        = useRef<HTMLDivElement>(null);
  const videoRef        = useRef<HTMLVideoElement>(null);

  // All performance-critical state lives in refs (no stale closure issues)
  const modeRef         = useRef<Mode>("SCRUB");
  const segmentRef      = useRef<Segment>(SEGMENTS[0] as unknown as Segment);
  const lastScrollRef   = useRef<number>(Date.now());
  const scrubOffsetRef  = useRef<number>(0);
  const isResettingRef  = useRef<boolean>(false);
  const rafRef          = useRef<number | null>(null);
  const gsapRef         = useRef<any>(null);

  const [currentFrame, setCurrentFrame] = useState<Frame>(frames[0]);

  useEffect(() => {
    const video   = videoRef.current;
    const section = sectionRef.current;
    const stage   = stageRef.current;
    if (!video || !section || !stage) return;

    let stInstance: any = null;

    // ── RAF: ambient loop enforcement ─────────────────────────────────────
    const loopTick = () => {
      const v   = videoRef.current;
      const seg = segmentRef.current;
      if (!v) return;

      const idleMs = Date.now() - lastScrollRef.current;

      // Enter LOOP mode when user stops scrolling inside ambient range
      if (
        modeRef.current === "SCRUB" &&
        idleMs > 500 &&
        v.currentTime >= seg.loopStart &&
        v.currentTime < seg.loopEnd
      ) {
        modeRef.current = "LOOP";
        v.play().catch(() => {});
      }

      // Enforce loop boundary in LOOP mode
      if (modeRef.current === "LOOP") {
        if (v.paused) v.play().catch(() => {});
        if (v.currentTime >= seg.loopEnd || v.currentTime < seg.loopStart) {
          v.currentTime = seg.loopStart;
        }
      }

      rafRef.current = requestAnimationFrame(loopTick);
    };

    // ── ScrollTrigger init ─────────────────────────────────────────────────
    const init = async () => {
      const { gsap }          = await import("gsap");
      const { ScrollTrigger } = await import("gsap/ScrollTrigger");
      const { ScrollToPlugin } = await import("gsap/ScrollToPlugin");
      gsap.registerPlugin(ScrollTrigger, ScrollToPlugin);
      gsapRef.current = gsap;

      ScrollTrigger.getAll().forEach((t: any) => t.kill());
      video.pause();
      video.currentTime = 0;

      stInstance = ScrollTrigger.create({
        trigger:      section,
        start:        "top top",
        end:          `+=${TOTAL_SCROLL_PX}`,
        pin:          stage,
        pinSpacing:   true,
        anticipatePin: 1,
        onUpdate: (self: any) => {
          const p       = self.progress;
          const rawTime = p * TOTAL_VIDEO_DURATION;

          lastScrollRef.current = Date.now();

          // ── Exit LOOP → SCRUB ─────────────────────────────────────────
          if (modeRef.current === "LOOP") {
            const seg = segmentRef.current;
            modeRef.current = "SCRUB";
            video.pause();
            // Offset so video resumes from where the ambient ended
            scrubOffsetRef.current = seg.scrollResume - rawTime;
            video.currentTime      = seg.scrollResume;
            return;
          }

          // ── SCRUB: advance video ──────────────────────────────────────
          const adjusted = Math.max(
            0,
            Math.min(rawTime + scrubOffsetRef.current, TOTAL_VIDEO_DURATION)
          );
          video.currentTime = adjusted;

          // ── Update segment & frame display ────────────────────────────
          const seg = segmentFromTime(adjusted);
          if (seg.id !== segmentRef.current.id) {
            segmentRef.current = seg;
            setCurrentFrame(frameFromSegment(seg));
          }

          // ── Soft reset at outro end ───────────────────────────────────
          if (p > 0.98 && !isResettingRef.current) {
            isResettingRef.current = true;
            setTimeout(() => {
              gsap.to(window, {
                scrollTo:  { y: section, offsetY: 0 },
                duration:  2.5,
                ease:      "power2.inOut",
                onComplete: () => {
                  video.currentTime      = 0;
                  scrubOffsetRef.current = 0;
                  modeRef.current        = "SCRUB";
                  segmentRef.current     = SEGMENTS[0] as unknown as Segment;
                  setCurrentFrame(frames[0]);
                  isResettingRef.current = false;
                },
              });
            }, 1500);
          }
        },
      });

      ScrollTrigger.refresh();
      rafRef.current = requestAnimationFrame(loopTick);
    };

    if (video.readyState >= 1) {
      init();
    } else {
      video.addEventListener("loadedmetadata", init);
    }

    return () => {
      video.removeEventListener("loadedmetadata", init);
      if (stInstance) stInstance.kill();
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="experience"
      style={{ position: "relative" }}
    >
      {/* Pinned stage */}
      <div
        ref={stageRef}
        id="experienceStage"
        style={{
          width: "100%",
          height: "100vh",
          display: "grid",
          gridTemplateColumns: "1fr 2fr 1fr",
          background: "#050509",
          overflow: "hidden",
          position: "relative",
        }}
      >
        {/* LEFT — chapter title + subtitle */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "flex-end",
            padding: "0 40px 0 24px",
          }}
        >
          <FrameText frame={currentFrame} visible={true} />
        </div>

        {/* CENTER — video */}
        <div
          style={{
            position: "relative",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            overflow: "hidden",
          }}
        >
          {/* Vignette */}
          <div
            style={{
              position: "absolute",
              inset: 0,
              background:
                "radial-gradient(ellipse at center, transparent 55%, #050509 100%)",
              zIndex: 2,
              pointerEvents: "none",
            }}
          />

          <video
            ref={videoRef}
            muted
            playsInline
            preload="auto"
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              display: "block",
            }}
          >
            <source src="/video/experience.mp4" type="video/mp4" />
          </video>

          {/* Scroll hint on first chapter */}
          {currentFrame.id === "entry" && (
            <div
              style={{
                position: "absolute",
                bottom: 32,
                left: "50%",
                transform: "translateX(-50%)",
                zIndex: 3,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: 8,
                color: "#F6F3F0",
                fontFamily: '"Inter", sans-serif',
                fontSize: 11,
                letterSpacing: "0.2em",
                textTransform: "uppercase",
                opacity: 0.7,
                animation: "pulseHint 2s ease-in-out infinite",
              }}
            >
              <div
                style={{
                  width: 1,
                  height: 40,
                  background: "linear-gradient(to bottom, transparent, #F2D28B)",
                  animation: "scrollLine 2s ease-in-out infinite",
                }}
              />
              Scroll
            </div>
          )}
        </div>

        {/* RIGHT — BuyCard */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "flex-start",
            padding: "0 24px 0 40px",
          }}
        >
          <BuyCard frame={currentFrame} visible={true} />
        </div>

        {/* Chapter dots */}
        <div
          style={{
            position: "absolute",
            bottom: 24,
            left: "50%",
            transform: "translateX(-50%)",
            display: "flex",
            gap: 8,
            zIndex: 10,
          }}
        >
          {frames.map((f) => (
            <div
              key={f.id}
              style={{
                width: f.id === currentFrame.id ? 20 : 6,
                height: 6,
                borderRadius: 3,
                background:
                  f.id === currentFrame.id
                    ? "#F2D28B"
                    : "rgba(246,243,240,0.3)",
                transition: "all 0.4s ease",
              }}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

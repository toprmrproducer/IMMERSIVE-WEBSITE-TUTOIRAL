import { useEffect, useRef } from "react";

const panels = [
  {
    label: "The Philosophy",
    title: "Born from sacred\nlandscapes of India",
    body: "Each essence is drawn from a specific terrain — a desert at dawn, a jungle after rain, a Himalayan ridge at altitude. We do not blend in laboratories. We observe, we collect, we distill.",
    imageUrl:
      "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=900&auto=format&fit=crop&q=80",
    imageAlt: "Sacred landscape — misty mountain at dawn",
    imageRight: true,
    accent: "#F2D28B",
  },
  {
    label: "The Craft",
    title: "Cold-process extraction,\nzero synthetic accord",
    body: "Our process takes 14 days per batch. Every ingredient is sourced within 200km of its origin terrain. The result is a fragrance that carries the memory of a real place.",
    imageUrl:
      "https://images.unsplash.com/photo-1571781926291-c477ebfd024b?w=900&auto=format&fit=crop&q=80",
    imageAlt: "Artisan distillation — copper stills and botanicals",
    imageRight: false,
    accent: "#d4a0a8",
  },
];

export default function Story() {
  const blocksRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const observers: IntersectionObserver[] = [];

    blocksRef.current.forEach((block, idx) => {
      if (!block) return;
      const dir = panels[idx].imageRight ? -1 : 1;

      const observer = new IntersectionObserver(
        async ([entry]) => {
          if (!entry.isIntersecting) return;
          const { gsap } = await import("gsap");
          const textEl  = block.querySelector(".story-text");
          const imageEl = block.querySelector(".story-image");

          gsap.fromTo(
            textEl,
            { opacity: 0, x: dir * 32 },
            { opacity: 1, x: 0, duration: 1.1, ease: "power3.out" }
          );
          gsap.fromTo(
            imageEl,
            { opacity: 0, x: dir * -32, scale: 1.04 },
            {
              opacity: 1,
              x: 0,
              scale: 1,
              duration: 1.1,
              ease: "power3.out",
              delay: 0.12,
            }
          );

          observer.disconnect();
        },
        { threshold: 0.18 }
      );

      observer.observe(block);
      observers.push(observer);
    });

    return () => observers.forEach((o) => o.disconnect());
  }, []);

  return (
    <section
      id="story"
      style={{
        background: "#050509",
        padding: "0 0 6rem",
        overflow: "hidden",
      }}
    >
      {/* Top rule */}
      <div
        style={{
          width: "100%",
          height: 1,
          background:
            "linear-gradient(to right, transparent, rgba(242,210,139,0.18), transparent)",
          marginBottom: "7rem",
        }}
      />

      <div style={{ maxWidth: "1180px", margin: "0 auto", padding: "0 2rem" }}>
        {/* Section header */}
        <div style={{ textAlign: "center", marginBottom: "6rem" }}>
          <p
            className="label-small"
            style={{ color: "#F2D28B", marginBottom: "1rem" }}
          >
            The Story
          </p>
          <h2
            className="display-heading"
            style={{ fontSize: "clamp(2rem, 3.5vw, 3.6rem)" }}
          >
            Where Fragrance
            <br />
            <em style={{ fontWeight: 300, fontStyle: "italic" }}>
              Becomes Memory
            </em>
          </h2>
          <div className="divider-gold" />
        </div>

        {/* Alternating panels */}
        {panels.map((panel, i) => (
          <div
            key={panel.label}
            ref={(el) => { blocksRef.current[i] = el; }}
            style={{
              display: "grid",
              gridTemplateColumns: panel.imageRight ? "1fr 1fr" : "1fr 1fr",
              gap: "4rem",
              alignItems: "center",
              marginBottom: "7rem",
            }}
          >
            {/* Text block — order changes per panel */}
            <div
              className="story-text"
              style={{
                opacity: 0,
                order: panel.imageRight ? 1 : 2,
              }}
            >
              <p
                className="label-small"
                style={{ color: panel.accent, marginBottom: "1.2rem" }}
              >
                {panel.label}
              </p>
              <h3
                className="display-heading"
                style={{
                  fontSize: "clamp(1.8rem, 2.8vw, 3rem)",
                  whiteSpace: "pre-line",
                  marginBottom: "1.5rem",
                  lineHeight: 1.08,
                }}
              >
                {panel.title}
              </h3>
              <div
                style={{
                  width: 32,
                  height: 1,
                  background: panel.accent,
                  opacity: 0.45,
                  marginBottom: "1.5rem",
                }}
              />
              <p
                className="body-copy"
                style={{
                  maxWidth: "44ch",
                  fontSize: "0.9rem",
                  lineHeight: 1.95,
                }}
              >
                {panel.body}
              </p>
            </div>

            {/* Image */}
            <div
              className="story-image"
              style={{
                opacity: 0,
                order: panel.imageRight ? 2 : 1,
                height: "420px",
                borderRadius: "4px",
                overflow: "hidden",
                position: "relative",
              }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={panel.imageUrl}
                alt={panel.imageAlt}
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  display: "block",
                }}
              />
              {/* Tint overlay for brand consistency */}
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  background: `linear-gradient(135deg, rgba(5,5,9,0.25) 0%, transparent 60%)`,
                  mixBlendMode: "multiply",
                }}
              />
              {/* Caption */}
              <p
                style={{
                  position: "absolute",
                  bottom: 16,
                  left: 20,
                  fontFamily: '"Inter", sans-serif',
                  fontSize: 9,
                  letterSpacing: "0.25em",
                  textTransform: "uppercase",
                  color: "rgba(246,243,240,0.55)",
                }}
              >
                {panel.imageAlt}
              </p>
            </div>
          </div>
        ))}

        {/* Pull quote */}
        <div
          style={{
            textAlign: "center",
            padding: "4rem 2rem",
            borderTop: "1px solid rgba(242,210,139,0.1)",
            borderBottom: "1px solid rgba(242,210,139,0.1)",
          }}
        >
          <p
            className="display-heading"
            style={{
              fontSize: "clamp(1.4rem, 2.8vw, 2.4rem)",
              fontStyle: "italic",
              fontWeight: 300,
              lineHeight: 1.45,
              color: "rgba(246,243,240,0.72)",
              maxWidth: "660px",
              margin: "0 auto",
            }}
          >
            &ldquo;Scent is the only sense that bypasses reason entirely —
            <br />
            it arrives as pure feeling.&rdquo;
          </p>
          <p
            className="label-small"
            style={{ marginTop: "1.5rem", fontSize: "0.58rem" }}
          >
            — Indian Fragrances, Studio Notes
          </p>
        </div>
      </div>
    </section>
  );
}

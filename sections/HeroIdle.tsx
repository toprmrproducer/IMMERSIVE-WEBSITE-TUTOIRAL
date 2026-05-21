export default function HeroIdle() {
  const scrollToExperience = () => {
    document.getElementById("experience")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      style={{
        position: "relative",
        width: "100%",
        height: "100vh",
        minHeight: "100svh",
        overflow: "hidden",
        background: "#050509",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      {/* Idle fairy plain loop */}
      <video
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          objectFit: "cover",
          zIndex: 0,
        }}
      >
        <source src="/video/idle-fairy.mp4" type="video/mp4" />
      </video>

      {/* Dark overlay gradient */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(to bottom, rgba(5,5,9,0.35) 0%, rgba(5,5,9,0.55) 60%, rgba(5,5,9,1) 100%)",
          zIndex: 1,
          pointerEvents: "none",
        }}
      />

      {/* Content */}
      <div
        style={{
          position: "relative",
          zIndex: 2,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          textAlign: "center",
          padding: "0 24px",
          gap: "1.5rem",
        }}
      >
        {/* Brand */}
        <p
          style={{
            fontFamily: '"Inter", sans-serif',
            fontSize: "11px",
            letterSpacing: "0.35em",
            textTransform: "uppercase",
            color: "#F2D28B",
          }}
        >
          Indian Fragrances
        </p>

        {/* Headline */}
        <h1
          style={{
            fontFamily: '"Cormorant Garamond", Georgia, serif',
            fontSize: "clamp(2.4rem, 6vw, 5.5rem)",
            fontWeight: 400,
            lineHeight: 1.05,
            letterSpacing: "0.02em",
            color: "#F6F3F0",
            maxWidth: "800px",
          }}
        >
          Enter the Garden<br />of Fragrances
        </h1>

        {/* Sub-headline */}
        <p
          style={{
            fontFamily: '"Inter", sans-serif',
            fontSize: "clamp(0.85rem, 1.5vw, 1.1rem)",
            fontWeight: 300,
            color: "#9E9EAE",
            letterSpacing: "0.08em",
            maxWidth: "480px",
            lineHeight: 1.6,
          }}
        >
          A journey beyond the senses.
        </p>

        {/* CTA */}
        <button
          onClick={scrollToExperience}
          style={{
            marginTop: "0.5rem",
            background: "transparent",
            border: "1px solid #F2D28B",
            borderRadius: "9999px",
            padding: "14px 36px",
            color: "#F2D28B",
            fontFamily: '"Inter", sans-serif',
            fontSize: "11px",
            letterSpacing: "0.25em",
            textTransform: "uppercase",
            cursor: "pointer",
            transition: "all 0.3s ease",
          }}
          onMouseEnter={(e) => {
            const el = e.currentTarget;
            el.style.background = "rgba(242,210,139,0.1)";
            el.style.transform = "translateY(-2px)";
            el.style.boxShadow = "0 0 24px rgba(242,210,139,0.15)";
          }}
          onMouseLeave={(e) => {
            const el = e.currentTarget;
            el.style.background = "transparent";
            el.style.transform = "translateY(0)";
            el.style.boxShadow = "none";
          }}
        >
          Enter the Experience
        </button>

        {/* Microcopy */}
        <p
          style={{
            fontFamily: '"Inter", sans-serif',
            fontSize: "10px",
            letterSpacing: "0.2em",
            textTransform: "uppercase",
            color: "rgba(246,243,240,0.4)",
            marginTop: "-0.5rem",
          }}
        >
          Scroll to begin
        </p>
      </div>
    </section>
  );
}

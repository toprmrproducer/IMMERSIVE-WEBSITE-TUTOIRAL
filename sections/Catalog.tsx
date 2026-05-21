import { useEffect, useRef } from "react";

const products = [
  {
    id: "maheshwari",
    name: "Maheshwari",
    tagline: "White lotus at dawn",
    notes: "White lotus · Soft musk · White sand accord",
    price: "₹18,000",
    gradient: "linear-gradient(135deg, #e8e8f0 0%, #c8c8d8 50%, #a0a0b8 100%)",
    accent: "#e8e8f0",
  },
  {
    id: "mahalakshmi",
    name: "Mahalakshmi",
    tagline: "Abundance in bloom",
    notes: "Damask rose · Champagne pear · Cashmere amber",
    price: "₹18,000",
    gradient: "linear-gradient(135deg, #d4a0a8 0%, #b87888 50%, #904060 100%)",
    accent: "#d4a0a8",
  },
  {
    id: "mahakali",
    name: "Mahakali",
    tagline: "Power without apology",
    notes: "Smoked oud · Black pepper · Dark amber resin",
    price: "₹20,000",
    gradient: "linear-gradient(135deg, #4a2030 0%, #2a1018 50%, #180810 100%)",
    accent: "#8c4040",
  },
  {
    id: "mahashakti",
    name: "Mahashakti",
    tagline: "Divine feminine energy",
    notes: "Saffron · Golden vanilla · White woods",
    price: "₹22,000",
    gradient: "linear-gradient(135deg, #d4a84b 0%, #b08030 50%, #805818 100%)",
    accent: "#d4a84b",
  },
  {
    id: "jungle-essence",
    name: "Jungle Essence",
    tagline: "Cathedral rain and green fire",
    notes: "Living green leaves · Deep vetiver · Rain accord",
    price: "₹18,000",
    gradient: "linear-gradient(135deg, #4a7c59 0%, #2a5038 50%, #182818 100%)",
    accent: "#4a7c59",
  },
  {
    id: "himalaya-essence",
    name: "Himalaya Essence",
    tagline: "Silence above the clouds",
    notes: "Icy bergamot · Juniper berry · White musk",
    price: "₹20,000",
    gradient:
      "linear-gradient(135deg, #a8c4d4 0%, #7090a8 50%, #405868 100%)",
    accent: "#a8c4d4",
  },
];

export default function Catalog() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const cards = section.querySelectorAll(".catalog-card");

    const observer = new IntersectionObserver(
      async (entries) => {
        const { gsap } = await import("gsap");
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            gsap.fromTo(
              entry.target,
              { opacity: 0, y: 30 },
              { opacity: 1, y: 0, duration: 0.8, ease: "power2.out" }
            );
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );

    cards.forEach((card) => observer.observe(card));

    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="catalog"
      ref={sectionRef}
      style={{
        background:
          "linear-gradient(180deg, #050509 0%, #070710 40%, #050509 100%)",
        padding: "8rem 2rem",
      }}
    >
      <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: "5rem" }}>
          <p className="label-small" style={{ marginBottom: "1rem" }}>
            The Collection
          </p>
          <h2
            className="display-heading"
            style={{
              fontSize: "clamp(2.2rem, 4vw, 4rem)",
              marginBottom: "1.5rem",
            }}
          >
            Six Sacred Essences
          </h2>
          <div className="divider-gold" />
          <p
            className="body-copy"
            style={{
              maxWidth: "42ch",
              margin: "1.5rem auto 0",
              fontSize: "0.88rem",
            }}
          >
            Each fragrance drawn from a landscape of India — its light, its
            earth, its ancient silence.
          </p>
        </div>

        {/* Grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
            gap: "1.5rem",
          }}
        >
          {products.map((p) => (
            <div
              key={p.id}
              className="catalog-card"
              style={{
                opacity: 0,
                background: "rgba(255,255,255,0.02)",
                border: "1px solid rgba(242,210,139,0.1)",
                borderRadius: "4px",
                overflow: "hidden",
                transition: "transform 0.3s ease, border-color 0.3s ease",
                cursor: "pointer",
              }}
              onMouseEnter={(e) => {
                const el = e.currentTarget as HTMLElement;
                el.style.transform = "translateY(-4px) scale(1.01)";
                el.style.borderColor = "rgba(242,210,139,0.3)";
              }}
              onMouseLeave={(e) => {
                const el = e.currentTarget as HTMLElement;
                el.style.transform = "translateY(0) scale(1)";
                el.style.borderColor = "rgba(242,210,139,0.1)";
              }}
            >
              {/* Bottle visual */}
              <div
                style={{
                  height: "220px",
                  background: p.gradient,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  position: "relative",
                  overflow: "hidden",
                }}
              >
                {/* Bottle silhouette */}
                <div
                  style={{
                    width: "60px",
                    height: "120px",
                    background: "rgba(255,255,255,0.12)",
                    borderRadius: "30px 30px 6px 6px",
                    backdropFilter: "blur(4px)",
                    border: "1px solid rgba(255,255,255,0.2)",
                    position: "relative",
                    boxShadow: `0 0 40px ${p.accent}40`,
                  }}
                >
                  <div
                    style={{
                      position: "absolute",
                      top: "-14px",
                      left: "50%",
                      transform: "translateX(-50%)",
                      width: "20px",
                      height: "14px",
                      background: "rgba(255,255,255,0.15)",
                      borderRadius: "4px 4px 0 0",
                    }}
                  />
                </div>
                {/* Glow */}
                <div
                  style={{
                    position: "absolute",
                    inset: 0,
                    background: `radial-gradient(ellipse at center, ${p.accent}20 0%, transparent 70%)`,
                  }}
                />
              </div>

              {/* Info */}
              <div style={{ padding: "1.5rem" }}>
                <p className="label-small" style={{ marginBottom: "0.5rem" }}>
                  Eau de Parfum · 50ml
                </p>
                <h3
                  className="display-heading"
                  style={{
                    fontSize: "1.6rem",
                    marginBottom: "0.5rem",
                    color: "#F6F3F0",
                  }}
                >
                  {p.name}
                </h3>
                <p
                  style={{
                    fontFamily: '"Inter", sans-serif',
                    fontSize: "0.78rem",
                    color: "#9E9EAE",
                    fontStyle: "italic",
                    marginBottom: "0.75rem",
                    letterSpacing: "0.04em",
                  }}
                >
                  {p.tagline}
                </p>
                <p
                  className="body-copy"
                  style={{ fontSize: "0.72rem", marginBottom: "1.25rem" }}
                >
                  {p.notes}
                </p>

                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    marginTop: "auto",
                  }}
                >
                  <span
                    className="display-heading"
                    style={{ fontSize: "1.3rem", color: "#F2D28B" }}
                  >
                    {p.price}
                  </span>
                  <button
                    className="btn-solid"
                    style={{ fontSize: "0.65rem", padding: "0.55rem 1.25rem" }}
                    onClick={() => {
                      console.log(
                        `[IF] Purchase intent: ${p.name} — ${p.price}`
                      );
                    }}
                  >
                    Buy Now
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

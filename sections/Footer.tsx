import { useState } from "react";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubmitted(true);
      console.log("[IF] Email captured:", email);
    }
  };

  return (
    <footer
      style={{
        background: "#030306",
        borderTop: "1px solid rgba(242,210,139,0.08)",
        padding: "5rem 2rem 3rem",
      }}
    >
      <div
        style={{
          maxWidth: "1100px",
          margin: "0 auto",
        }}
      >
        {/* Top row */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr 1fr",
            gap: "3rem",
            marginBottom: "4rem",
          }}
          className="footer-grid"
        >
          {/* Brand */}
          <div>
            <h3
              className="display-heading"
              style={{ fontSize: "1.5rem", marginBottom: "0.75rem" }}
            >
              Indian Fragrances
            </h3>
            <p
              className="body-copy"
              style={{ fontSize: "0.78rem", maxWidth: "28ch", lineHeight: 1.9 }}
            >
              Luxury perfumery rooted in the landscapes, stories, and sacred
              essences of India.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <p
              className="label-small"
              style={{ marginBottom: "1.25rem", fontSize: "0.58rem" }}
            >
              Navigation
            </p>
            <nav>
              {[
                ["Experience", "#experience"],
                ["Collection", "#catalog"],
                ["Story", "#story"],
              ].map(([label, href]) => (
                <a
                  key={label}
                  href={href}
                  style={{
                    display: "block",
                    fontFamily: '"Inter", sans-serif',
                    fontSize: "0.78rem",
                    color: "#9E9EAE",
                    textDecoration: "none",
                    marginBottom: "0.6rem",
                    letterSpacing: "0.06em",
                    transition: "color 0.2s ease",
                  }}
                  onMouseEnter={(e) =>
                    ((e.target as HTMLAnchorElement).style.color = "#F6F3F0")
                  }
                  onMouseLeave={(e) =>
                    ((e.target as HTMLAnchorElement).style.color = "#9E9EAE")
                  }
                >
                  {label}
                </a>
              ))}
            </nav>
          </div>

          {/* Email capture */}
          <div>
            <p
              className="label-small"
              style={{ marginBottom: "1.25rem", fontSize: "0.58rem" }}
            >
              Stay in touch
            </p>
            {submitted ? (
              <p
                style={{
                  fontFamily: '"Inter", sans-serif',
                  fontSize: "0.78rem",
                  color: "#F2D28B",
                  letterSpacing: "0.06em",
                }}
              >
                Thank you. We will be in touch.
              </p>
            ) : (
              <form onSubmit={handleSubmit} style={{ display: "flex", gap: "0.5rem" }}>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Your email"
                  style={{
                    flex: 1,
                    background: "rgba(255,255,255,0.03)",
                    border: "1px solid rgba(242,210,139,0.15)",
                    borderRadius: "9999px",
                    padding: "0.55rem 1rem",
                    fontFamily: '"Inter", sans-serif',
                    fontSize: "0.72rem",
                    color: "#F6F3F0",
                    outline: "none",
                    letterSpacing: "0.05em",
                  }}
                />
                <button
                  type="submit"
                  className="btn-outline"
                  style={{ padding: "0.55rem 1rem", fontSize: "0.65rem" }}
                >
                  Join
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Divider */}
        <div
          style={{
            height: "1px",
            background: "rgba(242,210,139,0.08)",
            marginBottom: "2rem",
          }}
        />

        {/* Bottom row */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: "1rem",
          }}
        >
          <p
            style={{
              fontFamily: '"Inter", sans-serif',
              fontSize: "0.65rem",
              color: "#9E9EAE",
              letterSpacing: "0.08em",
            }}
          >
            © {new Date().getFullYear()} Indian Fragrances. All rights reserved.
          </p>

          <div style={{ display: "flex", gap: "2rem" }}>
            {["Privacy Policy", "Terms of Use", "Contact"].map((link) => (
              <a
                key={link}
                href="#"
                style={{
                  fontFamily: '"Inter", sans-serif',
                  fontSize: "0.65rem",
                  color: "#9E9EAE",
                  textDecoration: "none",
                  letterSpacing: "0.08em",
                  transition: "color 0.2s ease",
                }}
                onMouseEnter={(e) =>
                  ((e.target as HTMLAnchorElement).style.color = "#F6F3F0")
                }
                onMouseLeave={(e) =>
                  ((e.target as HTMLAnchorElement).style.color = "#9E9EAE")
                }
              >
                {link}
              </a>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .footer-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </footer>
  );
}

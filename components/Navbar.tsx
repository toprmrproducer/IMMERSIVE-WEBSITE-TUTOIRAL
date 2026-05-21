import { useEffect, useRef, useState } from "react";

const links = [
  { label: "Experience", href: "#experience" },
  { label: "Collection", href: "#catalog" },
  { label: "Story", href: "#story" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleNav = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const target = document.querySelector(href);
    if (target) target.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <nav
      ref={navRef}
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 1000,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "1.25rem 2.5rem",
        transition: "background 0.4s ease, border-color 0.4s ease",
        background: scrolled
          ? "rgba(5, 5, 9, 0.85)"
          : "transparent",
        backdropFilter: scrolled ? "blur(12px)" : "none",
        borderBottom: scrolled
          ? "1px solid rgba(242, 210, 139, 0.1)"
          : "1px solid transparent",
      }}
    >
      {/* Brand */}
      <a
        href="#"
        onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: "smooth" }); }}
        style={{
          fontFamily: '"Cormorant Garamond", Georgia, serif',
          fontSize: "1rem",
          fontWeight: 400,
          letterSpacing: "0.22em",
          textTransform: "uppercase",
          color: "#F6F3F0",
          textDecoration: "none",
          opacity: scrolled ? 1 : 0.9,
          transition: "opacity 0.3s ease",
        }}
      >
        Indian Fragrances
      </a>

      {/* Links */}
      <ul
        style={{
          display: "flex",
          gap: "2.5rem",
          listStyle: "none",
          margin: 0,
          padding: 0,
        }}
      >
        {links.map(({ label, href }) => (
          <li key={label}>
            <a
              href={href}
              onClick={(e) => handleNav(e, href)}
              style={{
                fontFamily: '"Inter", sans-serif',
                fontSize: "0.65rem",
                fontWeight: 400,
                letterSpacing: "0.22em",
                textTransform: "uppercase",
                color: "#9E9EAE",
                textDecoration: "none",
                transition: "color 0.2s ease",
              }}
              onMouseEnter={(e) =>
                ((e.target as HTMLElement).style.color = "#F6F3F0")
              }
              onMouseLeave={(e) =>
                ((e.target as HTMLElement).style.color = "#9E9EAE")
              }
            >
              {label}
            </a>
          </li>
        ))}
      </ul>

      {/* CTA */}
      <button
        className="btn-outline"
        style={{ fontSize: "0.62rem", padding: "0.5rem 1.25rem" }}
        onClick={() => {
          document
            .getElementById("catalog")
            ?.scrollIntoView({ behavior: "smooth" });
        }}
      >
        Shop Now
      </button>
    </nav>
  );
}

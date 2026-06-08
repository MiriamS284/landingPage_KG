"use client";

import { useLocale } from "next-intl";
import { useIsMobile } from "@/hooks/useMediaQuery";

export default function Footer() {
  const locale = useLocale();
  const isMobile = useIsMobile();

  return (
    <footer
      style={{
        background: "#101010",
        borderTop: "1px solid rgba(232,184,75,0.18)",
        padding: isMobile ? "2rem 1.5rem" : "2rem 3rem",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        flexWrap: "wrap",
        gap: "1rem",
        flexDirection: isMobile ? "column" : "row",
        textAlign: isMobile ? "center" : "left",
      }}
    >
      <div
        style={{
          fontSize: "0.68rem",
          letterSpacing: "0.2em",
          textTransform: "uppercase",
          color: "#555",
        }}
      >
        Karsten <span style={{ color: "#e8b84b" }}>Gerth</span> · Personal
        Trainer
      </div>

      <div style={{ display: "flex", gap: "2rem", alignItems: "center" }}>
        {[
          { label: locale === "de" ? "Impressum" : "Imprint", href: "#" },
          { label: locale === "de" ? "Datenschutz" : "Privacy", href: "#" },
        ].map((link) => (
          <a
            key={link.label}
            href={link.href}
            style={{
              fontSize: "0.65rem",
              letterSpacing: "0.1em",
              textTransform: "uppercase",
              color: "#555",
              textDecoration: "none",
              transition: "color 0.2s",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.color = "#e8b84b")}
            onMouseLeave={(e) => (e.currentTarget.style.color = "#555")}
          >
            {link.label}
          </a>
        ))}
      </div>

      <div
        style={{
          fontSize: "0.62rem",
          color: "rgba(255,255,255,0.15)",
          letterSpacing: "0.04em",
        }}
      >
        © 2026 · Vollmershain
      </div>
    </footer>
  );
}

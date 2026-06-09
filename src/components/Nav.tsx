"use client";

import { useTranslations, useLocale } from "next-intl";
import { useRouter, usePathname } from "@/navigation";
import { useEffect, useState } from "react";
import { useIsMobile } from "@/hooks/useMediaQuery";

export default function Nav() {
  const t = useTranslations("nav");
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const isMobile = useIsMobile();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 80);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const switchLocale = (newLocale: string) => {
    // Locale aus dem Pfad entfernen für saubere Navigation
    const cleanPath = pathname.replace(/^\/(de|en)/, "") || "/";
    router.replace(cleanPath || "/", { locale: newLocale });
    setMenuOpen(false);
  };

  const navStyle: React.CSSProperties = {
    position: "fixed",
    top: 0,
    left: 0,
    right: 0,
    zIndex: 50,
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    padding: isMobile ? "1rem 1.5rem" : "1.4rem 3rem",
    transition: "all 0.5s ease",
    background: scrolled || menuOpen ? "rgba(8,8,8,0.98)" : "transparent",
    borderBottom: scrolled ? "1px solid rgba(232,184,75,0.18)" : "none",
    backdropFilter: scrolled ? "blur(20px)" : "none",
  };

  const linkStyle: React.CSSProperties = {
    fontSize: "0.72rem",
    letterSpacing: "0.1em",
    textTransform: "uppercase",
    color: "#888",
    textDecoration: "none",
    transition: "color 0.2s",
  };

  return (
    <>
      <nav style={navStyle}>
        {/* Left links – desktop only */}
        {!isMobile && (
          <div style={{ display: "flex", gap: "2rem", alignItems: "center" }}>
            <a
              href="#ueber-mich"
              style={linkStyle}
              onMouseEnter={(e) => (e.currentTarget.style.color = "#e8b84b")}
              onMouseLeave={(e) => (e.currentTarget.style.color = "#888")}
            >
              {t("about")}
            </a>
            <a
              href="#konzept"
              style={linkStyle}
              onMouseEnter={(e) => (e.currentTarget.style.color = "#e8b84b")}
              onMouseLeave={(e) => (e.currentTarget.style.color = "#888")}
            >
              {t("concept")}
            </a>
          </div>
        )}

        {/* Logo */}
        <div
          style={{
            position: isMobile ? "static" : "absolute",
            left: isMobile ? "auto" : "50%",
            transform: isMobile ? "none" : "translateX(-50%)",
            textAlign: "center",
            lineHeight: 1,
          }}
        >
          <span
            style={{
              display: "block",
              fontSize: "1.4rem",
              color: "#e8b84b",
              letterSpacing: "0.05em",
            }}
          >
            ⊣⊢
          </span>
          <span
            style={{
              display: "block",
              fontSize: "0.6rem",
              letterSpacing: "0.28em",
              textTransform: "uppercase",
              color: "#fff",
              fontWeight: 500,
              marginTop: "0.1rem",
            }}
          >
            Karsten Gerth
          </span>
          <span
            style={{
              display: "block",
              fontSize: "0.46rem",
              letterSpacing: "0.22em",
              textTransform: "uppercase",
              color: "#666",
            }}
          >
            Personal Trainer
          </span>
        </div>

        {/* Right – desktop */}
        {!isMobile && (
          <div style={{ display: "flex", gap: "1.5rem", alignItems: "center" }}>
            <a
              href="#blog"
              style={linkStyle}
              onMouseEnter={(e) => (e.currentTarget.style.color = "#e8b84b")}
              onMouseLeave={(e) => (e.currentTarget.style.color = "#888")}
            >
              {t("blog")}
            </a>
            <a
              href="#kontakt"
              style={linkStyle}
              onMouseEnter={(e) => (e.currentTarget.style.color = "#e8b84b")}
              onMouseLeave={(e) => (e.currentTarget.style.color = "#888")}
            >
              {t("contact")}
            </a>
            <div
              style={{
                display: "flex",
                border: "1px solid rgba(232,184,75,0.25)",
              }}
            >
              {(["de", "en"] as const).map((l) => (
                <button
                  key={l}
                  onClick={() => switchLocale(l)}
                  style={{
                    background: locale === l ? "#e8b84b" : "transparent",
                    color: locale === l ? "#080808" : "#888",
                    border: "none",
                    cursor: "pointer",
                    fontFamily: "inherit",
                    fontSize: "0.6rem",
                    letterSpacing: "0.12em",
                    textTransform: "uppercase",
                    padding: "0.35rem 0.7rem",
                    fontWeight: locale === l ? 600 : 400,
                  }}
                >
                  {l.toUpperCase()}
                </button>
              ))}
            </div>
            <a
              href="#kontakt"
              style={{
                fontSize: "0.7rem",
                letterSpacing: "0.1em",
                textTransform: "uppercase",
                fontWeight: 500,
                color: "#080808",
                background: "#e8b84b",
                padding: "0.6rem 1.4rem",
                textDecoration: "none",
                whiteSpace: "nowrap",
              }}
              onMouseEnter={(e) =>
                (e.currentTarget.style.background = "#f2cc6e")
              }
              onMouseLeave={(e) =>
                (e.currentTarget.style.background = "#e8b84b")
              }
            >
              {t("cta")}
            </a>
          </div>
        )}

        {/* Hamburger – mobile */}
        {isMobile && (
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            style={{
              background: "none",
              border: "none",
              cursor: "pointer",
              display: "flex",
              flexDirection: "column",
              gap: "5px",
              padding: "4px",
            }}
          >
            {[0, 1, 2].map((i) => (
              <span
                key={i}
                style={{
                  display: "block",
                  width: "22px",
                  height: "1px",
                  background: "#e8b84b",
                  transition: "all 0.3s",
                  transform: menuOpen
                    ? i === 0
                      ? "rotate(45deg) translate(4px, 4px)"
                      : i === 1
                        ? "scaleX(0)"
                        : "rotate(-45deg) translate(4px, -4px)"
                    : "none",
                }}
              />
            ))}
          </button>
        )}
      </nav>

      {/* Mobile Menu */}
      {isMobile && menuOpen && (
        <div
          style={{
            position: "fixed",
            top: "64px",
            left: 0,
            right: 0,
            bottom: 0,
            background: "rgba(8,8,8,0.98)",
            zIndex: 49,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            gap: "2.5rem",
            backdropFilter: "blur(20px)",
          }}
        >
          {[
            { href: "#ueber-mich", label: t("about") },
            { href: "#konzept", label: t("concept") },
            { href: "#blog", label: t("blog") },
            { href: "#kontakt", label: t("contact") },
          ].map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              style={{
                fontFamily: "var(--font-cormorant), serif",
                fontSize: "2rem",
                fontWeight: 300,
                color: "#f5f2ec",
                textDecoration: "none",
                letterSpacing: "0.05em",
                transition: "color 0.2s",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.color = "#e8b84b")}
              onMouseLeave={(e) => (e.currentTarget.style.color = "#f5f2ec")}
            >
              {link.label}
            </a>
          ))}

          {/* Lang + CTA */}
          <div style={{ display: "flex", gap: "0.5rem", marginTop: "1rem" }}>
            {(["de", "en"] as const).map((l) => (
              <button
                key={l}
                onClick={() => switchLocale(l)}
                style={{
                  background: locale === l ? "#e8b84b" : "transparent",
                  color: locale === l ? "#080808" : "#888",
                  border: "1px solid rgba(232,184,75,0.25)",
                  cursor: "pointer",
                  fontFamily: "inherit",
                  fontSize: "0.7rem",
                  letterSpacing: "0.12em",
                  textTransform: "uppercase",
                  padding: "0.5rem 1rem",
                  fontWeight: locale === l ? 600 : 400,
                }}
              >
                {l.toUpperCase()}
              </button>
            ))}
          </div>

          <a
            href="#kontakt"
            onClick={() => setMenuOpen(false)}
            style={{
              fontSize: "0.78rem",
              letterSpacing: "0.12em",
              textTransform: "uppercase",
              fontWeight: 600,
              color: "#080808",
              background: "#e8b84b",
              padding: "1rem 3rem",
              textDecoration: "none",
            }}
          >
            {t("cta")}
          </a>
        </div>
      )}
    </>
  );
}

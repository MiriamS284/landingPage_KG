"use client";

import { useTranslations } from "next-intl";
import { motion } from "framer-motion";
import { useIsMobile } from "@/hooks/useMediaQuery";

export default function Hero() {
  const t = useTranslations("hero");
  const isMobile = useIsMobile();

  return (
    <section
      style={{
        position: "relative",
        minHeight: "100vh",
        overflow: "hidden",
        display: "flex",
        alignItems: "flex-end",
      }}
    >
      {/* Ken Burns background */}
      <motion.div
        initial={{ scale: 1.08 }}
        animate={{ scale: 1.0 }}
        transition={{ duration: 10, ease: "easeOut" }}
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: "url('/images/hero.jpg')",
          backgroundSize: "cover",
          backgroundPosition: isMobile ? "center center" : "center 30%",
        }}
      />

      {/* Overlays */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(to bottom, rgba(8,8,8,0.2) 0%, rgba(8,8,8,0.05) 25%, rgba(8,8,8,0.75) 65%, rgba(8,8,8,0.99) 100%)",
        }}
      />
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: isMobile
            ? "rgba(8,8,8,0.4)"
            : "linear-gradient(to right, rgba(8,8,8,0.75) 0%, transparent 55%)",
        }}
      />

      {/* Content */}
      <div
        style={{
          position: "relative",
          zIndex: 2,
          padding: isMobile ? "0 1.5rem 4rem" : "0 5rem 6rem",
          maxWidth: isMobile ? "100%" : "800px",
          width: "100%",
        }}
      >
        {/* Eyebrow */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          style={{
            display: "flex",
            alignItems: "center",
            gap: "1rem",
            marginBottom: "1.2rem",
          }}
        >
          <span
            style={{
              width: "2rem",
              height: "1px",
              background: "#e8b84b",
              display: "block",
              flexShrink: 0,
            }}
          />
          <span
            style={{
              fontSize: "0.65rem",
              letterSpacing: "0.22em",
              textTransform: "uppercase",
              color: "#e8b84b",
            }}
          >
            {t("eyebrow")}
          </span>
        </motion.div>

        {/* H1 */}
        <motion.h1
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.5 }}
          style={{
            fontFamily: "var(--font-cormorant), serif",
            fontSize: isMobile
              ? "clamp(3rem, 14vw, 5rem)"
              : "clamp(3.5rem, 8vw, 7.5rem)",
            fontWeight: 300,
            lineHeight: 1.0,
            color: "#f5f2ec",
            marginBottom: "1.5rem",
          }}
        >
          <span style={{ display: "block" }}>{t("h1a")}</span>
          <span style={{ display: "block" }}>{t("h1b")}</span>
          <em
            style={{ display: "block", fontStyle: "italic", color: "#e8b84b" }}
          >
            {t("h1em")}
          </em>
        </motion.h1>

        {/* Sub */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          style={{
            fontSize: isMobile ? "0.9rem" : "1rem",
            lineHeight: 1.8,
            color: "rgba(255,255,255,0.6)",
            maxWidth: isMobile ? "100%" : "460px",
            marginBottom: "2rem",
          }}
        >
          {t("sub")}
        </motion.p>

        {/* Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.9 }}
          style={{
            display: "flex",
            gap: "1rem",
            flexDirection: isMobile ? "column" : "row",
            flexWrap: "wrap",
          }}
        >
          <a
            href="#kontakt"
            style={{
              fontSize: "0.78rem",
              letterSpacing: "0.12em",
              textTransform: "uppercase",
              fontWeight: 600,
              color: "#080808",
              background: "#e8b84b",
              padding: isMobile ? "1rem" : "1rem 2.5rem",
              textDecoration: "none",
              textAlign: "center",
              transition: "all 0.2s",
              display: "block",
            }}
          >
            {t("cta")}
          </a>
          <a
            href="#konzept"
            style={{
              fontSize: "0.78rem",
              letterSpacing: "0.12em",
              textTransform: "uppercase",
              fontWeight: 400,
              color: "rgba(255,255,255,0.6)",
              border: "1px solid rgba(255,255,255,0.2)",
              padding: isMobile ? "1rem" : "1rem 2.5rem",
              textDecoration: "none",
              textAlign: "center",
              transition: "all 0.2s",
              display: "block",
            }}
          >
            {t("ghost")}
          </a>
        </motion.div>
      </div>

      {/* Scroll indicator – desktop only */}
      {!isMobile && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 1.3 }}
          style={{
            position: "absolute",
            bottom: "2rem",
            right: "3rem",
            zIndex: 2,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "0.5rem",
          }}
        >
          <div
            style={{
              width: "1px",
              height: "3.5rem",
              background: "linear-gradient(to bottom, #e8b84b, transparent)",
              animation: "pulse 2s ease-in-out infinite",
            }}
          />
          <span
            style={{
              fontSize: "0.55rem",
              letterSpacing: "0.2em",
              textTransform: "uppercase",
              color: "#555",
              writingMode: "vertical-rl",
            }}
          >
            Scroll
          </span>
        </motion.div>
      )}
    </section>
  );
}

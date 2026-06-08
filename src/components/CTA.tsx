"use client";

import { useTranslations } from "next-intl";
import { useInView } from "react-intersection-observer";
import { motion } from "framer-motion";
import Image from "next/image";
import { useState } from "react";
import { useIsMobile } from "@/hooks/useMediaQuery";

export default function CTA() {
  const t = useTranslations("cta");
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.15 });
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);
  const isMobile = useIsMobile();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) setSent(true);
  };

  return (
    <section
      id="kontakt"
      ref={ref}
      style={{
        position: "relative",
        minHeight: isMobile ? "70vh" : "80vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        textAlign: "center",
        overflow: "hidden",
      }}
    >
      <div style={{ position: "absolute", inset: 0 }}>
        <Image
          src="/images/cta.jpg"
          alt="CTA"
          fill
          sizes="100vw"
          style={{ objectFit: "cover", filter: "grayscale(30%)" }}
        />
      </div>
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(135deg, rgba(8,8,8,0.94) 0%, rgba(8,8,8,0.78) 100%)",
        }}
      />

      <motion.div
        initial={{ opacity: 0, y: 32 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.9 }}
        style={{
          position: "relative",
          zIndex: 2,
          padding: isMobile ? "3rem 1.5rem" : "5rem 2rem",
          maxWidth: "680px",
          width: "100%",
        }}
      >
        <h2
          style={{
            fontFamily: "var(--font-cormorant), serif",
            fontSize: isMobile
              ? "clamp(2.5rem, 12vw, 4rem)"
              : "clamp(2.8rem, 7vw, 5.5rem)",
            fontWeight: 300,
            color: "#f5f2ec",
            lineHeight: 1.05,
            marginBottom: "1.2rem",
          }}
        >
          {t("h2a")}
          <br />
          <em style={{ fontStyle: "italic", color: "#e8b84b" }}>{t("h2em")}</em>
        </h2>

        <p
          style={{
            color: "rgba(255,255,255,0.5)",
            fontSize: isMobile ? "0.9rem" : "1rem",
            marginBottom: "2.5rem",
            lineHeight: 1.7,
          }}
        >
          {t("p")}
        </p>

        {sent ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            style={{
              padding: "1.5rem 2rem",
              border: "1px solid rgba(232,184,75,0.4)",
              color: "#e8b84b",
              fontFamily: "var(--font-cormorant), serif",
              fontSize: "1.2rem",
              fontStyle: "italic",
            }}
          >
            Perfekt – ich melde mich bald bei dir. 🙏
          </motion.div>
        ) : (
          <form
            onSubmit={handleSubmit}
            style={{
              display: "flex",
              flexDirection: isMobile ? "column" : "row",
              gap: isMobile ? "0.8rem" : 0,
              maxWidth: "460px",
              margin: "0 auto",
            }}
          >
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder={t("placeholder")}
              required
              style={{
                flex: 1,
                padding: "1.1rem 1.4rem",
                background: "rgba(255,255,255,0.07)",
                border: "1px solid rgba(255,255,255,0.15)",
                borderRight: isMobile
                  ? "1px solid rgba(255,255,255,0.15)"
                  : "none",
                color: "#f5f2ec",
                fontFamily: "inherit",
                fontSize: "0.85rem",
                outline: "none",
              }}
            />
            <button
              type="submit"
              style={{
                background: "#e8b84b",
                color: "#080808",
                border: "none",
                cursor: "pointer",
                fontFamily: "inherit",
                fontSize: "0.72rem",
                letterSpacing: "0.12em",
                textTransform: "uppercase",
                fontWeight: 600,
                padding: isMobile ? "1rem" : "1.1rem 2rem",
                whiteSpace: "nowrap",
              }}
            >
              {t("btn")}
            </button>
          </form>
        )}

        <p
          style={{
            marginTop: "1.2rem",
            fontSize: "0.68rem",
            color: "rgba(255,255,255,0.25)",
            letterSpacing: "0.05em",
          }}
        >
          {t("note")}
        </p>
      </motion.div>
    </section>
  );
}

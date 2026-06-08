"use client";

import { useTranslations } from "next-intl";
import { useInView } from "react-intersection-observer";
import { motion } from "framer-motion";
import { useIsMobile } from "@/hooks/useMediaQuery";

const cards = [
  { t: "c1t", by: "c1by" },
  { t: "c2t", by: "c2by" },
] as const;

export default function Testimonials() {
  const t = useTranslations("testi");
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.15 });
  const isMobile = useIsMobile();

  return (
    <section
      ref={ref}
      style={{
        padding: isMobile ? "4rem 1.5rem" : "8rem 5rem",
        background: "#080808",
      }}
    >
      <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          style={{
            display: "flex",
            alignItems: "center",
            gap: "0.8rem",
            marginBottom: "1rem",
          }}
        >
          <span
            style={{
              width: "1.8rem",
              height: "1px",
              background: "#e8b84b",
              display: "block",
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

        <motion.h2
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.1 }}
          style={{
            fontFamily: "var(--font-cormorant), serif",
            fontSize: isMobile
              ? "clamp(2rem, 9vw, 3rem)"
              : "clamp(2.2rem, 4vw, 3.8rem)",
            fontWeight: 300,
            lineHeight: 1.1,
            color: "#f5f2ec",
            marginBottom: "1rem",
          }}
        >
          {t("h2")}{" "}
          <em style={{ fontStyle: "italic", color: "#e8b84b" }}>{t("h2em")}</em>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.2 }}
          style={{
            fontSize: "0.93rem",
            lineHeight: 1.9,
            color: "#888",
            marginBottom: "3rem",
          }}
        >
          {t("lead")}
        </motion.p>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: isMobile ? "1fr" : "repeat(2, 1fr)",
            border: "1px solid rgba(232,184,75,0.18)",
            gap: isMobile ? "1px" : 0,
            background: isMobile ? "rgba(232,184,75,0.18)" : "transparent",
          }}
        >
          {cards.map((card, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 24 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.3 + i * 0.15 }}
              style={{
                padding: isMobile ? "2rem 1.5rem" : "3.5rem",
                background: "#080808",
                borderRight:
                  !isMobile && i === 0
                    ? "1px solid rgba(232,184,75,0.18)"
                    : "none",
              }}
            >
              <div
                style={{
                  color: "#e8b84b",
                  fontSize: "0.85rem",
                  letterSpacing: "0.15em",
                  marginBottom: "1.5rem",
                }}
              >
                ★ ★ ★ ★ ★
              </div>
              <p
                style={{
                  fontFamily: "var(--font-cormorant), serif",
                  fontSize: isMobile ? "1rem" : "1.15rem",
                  fontStyle: "italic",
                  fontWeight: 300,
                  lineHeight: 1.8,
                  color: "#f5f2ec",
                  marginBottom: "1.5rem",
                }}
              >
                {t(card.t)}
              </p>
              <div
                style={{ display: "flex", alignItems: "center", gap: "0.8rem" }}
              >
                <div
                  style={{
                    width: "2rem",
                    height: "1px",
                    background: "#e8b84b",
                  }}
                />
                <span
                  style={{
                    fontSize: "0.7rem",
                    letterSpacing: "0.1em",
                    textTransform: "uppercase",
                    color: "#888",
                  }}
                >
                  {t(card.by)}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

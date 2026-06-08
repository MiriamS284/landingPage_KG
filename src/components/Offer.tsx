"use client";

import { useTranslations } from "next-intl";
import { useInView } from "react-intersection-observer";
import { motion } from "framer-motion";
import { useIsMobile } from "@/hooks/useMediaQuery";

const cards = [
  { h: "c1h", p: "c1p", n: "01", featured: false },
  { h: "c2h", p: "c2p", n: "02", featured: true },
  { h: "c3h", p: "c3p", n: "03", featured: false },
] as const;

export default function Offer() {
  const t = useTranslations("offer");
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
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            marginBottom: "3rem",
            flexWrap: "wrap",
            gap: "1rem",
            flexDirection: isMobile ? "column" : "row",
            alignItems: isMobile ? "flex-start" : "flex-end",
          }}
        >
          <div>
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
              }}
            >
              {t("h2")}{" "}
              <em style={{ fontStyle: "italic", color: "#e8b84b" }}>
                {t("h2em")}
              </em>
            </motion.h2>
          </div>
          {!isMobile && (
            <motion.p
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ duration: 0.7, delay: 0.2 }}
              style={{
                fontSize: "0.93rem",
                lineHeight: 1.9,
                color: "#888",
                maxWidth: "280px",
              }}
            >
              {t("lead")}
            </motion.p>
          )}
        </div>

        {isMobile && (
          <p
            style={{
              fontSize: "0.9rem",
              lineHeight: 1.8,
              color: "#888",
              marginBottom: "2rem",
            }}
          >
            {t("lead")}
          </p>
        )}

        <div
          style={{
            display: "grid",
            gridTemplateColumns: isMobile ? "1fr" : "repeat(3, 1fr)",
            gap: "1rem",
          }}
        >
          {cards.map((card, i) => (
            <motion.div
              key={card.n}
              initial={{ opacity: 0, y: 24 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.2 + i * 0.12 }}
              style={{
                padding: isMobile ? "2rem" : "3rem 2.5rem",
                background: card.featured ? "#e8b84b" : "#080808",
                border: card.featured
                  ? "1px solid #e8b84b"
                  : "1px solid rgba(232,184,75,0.18)",
                position: "relative",
                overflow: "hidden",
              }}
            >
              <span
                style={{
                  display: "block",
                  fontFamily: "var(--font-cormorant), serif",
                  fontSize: isMobile ? "4rem" : "6rem",
                  fontWeight: 300,
                  lineHeight: 1,
                  color: card.featured
                    ? "rgba(0,0,0,0.07)"
                    : "rgba(232,184,75,0.09)",
                  marginBottom: "1rem",
                }}
              >
                {card.n}
              </span>
              <h3
                style={{
                  fontSize: "0.95rem",
                  fontWeight: 500,
                  color: card.featured ? "#080808" : "#f5f2ec",
                  marginBottom: "0.6rem",
                }}
              >
                {t(card.h)}
              </h3>
              <p
                style={{
                  fontSize: "0.84rem",
                  lineHeight: 1.8,
                  color: card.featured ? "rgba(0,0,0,0.6)" : "#888",
                }}
              >
                {t(card.p)}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

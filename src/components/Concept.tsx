"use client";

import { useTranslations } from "next-intl";
import { useInView } from "react-intersection-observer";
import { motion } from "framer-motion";
import { useIsMobile } from "@/hooks/useMediaQuery";

const items = [
  { key: "i1", icon: "🧠" },
  { key: "i2", icon: "🍎" },
  { key: "i3", icon: "⚡" },
  { key: "i4", icon: "🌙" },
  { key: "i5", icon: "☯" },
] as const;

export default function Concept() {
  const t = useTranslations("concept");
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.15 });
  const isMobile = useIsMobile();

  return (
    <section
      id="konzept"
      ref={ref}
      style={{
        padding: isMobile ? "4rem 1.5rem" : "8rem 5rem",
        background: "#101010",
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
            maxWidth: "440px",
            marginBottom: "3rem",
          }}
        >
          {t("lead")}
        </motion.p>

        {/* Cards – 3 cols mobile, 5 cols desktop */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: isMobile ? "repeat(3, 1fr)" : "repeat(5, 1fr)",
            border: "1px solid rgba(232,184,75,0.18)",
          }}
        >
          {items.map((item, i) => (
            <motion.div
              key={item.key}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.3 + i * 0.08 }}
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                padding: isMobile ? "1.5rem 0.5rem" : "3rem 1.5rem",
                background: "#101010",
                borderRight: isMobile
                  ? i % 3 !== 2
                    ? "1px solid rgba(232,184,75,0.18)"
                    : "none"
                  : i < 4
                    ? "1px solid rgba(232,184,75,0.18)"
                    : "none",
                borderBottom:
                  isMobile && i < 3
                    ? "1px solid rgba(232,184,75,0.18)"
                    : "none",
              }}
            >
              <div
                style={{
                  width: isMobile ? "3rem" : "4rem",
                  height: isMobile ? "3rem" : "4rem",
                  borderRadius: "50%",
                  border: "1px solid rgba(232,184,75,0.2)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: isMobile ? "1.2rem" : "1.5rem",
                  marginBottom: isMobile ? "0.8rem" : "1.2rem",
                }}
              >
                {item.icon}
              </div>
              <span
                style={{
                  fontSize: isMobile ? "0.58rem" : "0.7rem",
                  letterSpacing: "0.1em",
                  textTransform: "uppercase",
                  color: "#888",
                  textAlign: "center",
                }}
              >
                {t(item.key)}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

"use client";

import { useTranslations } from "next-intl";
import { useInView } from "react-intersection-observer";
import { motion } from "framer-motion";
import { useIsMobile } from "@/hooks/useMediaQuery";

export default function Approach() {
  const t = useTranslations("approach");
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });
  const isMobile = useIsMobile();

  const phases = [
    {
      num: "01",
      titleKey: "phase1" as const,
      itemsKey: "phase1items" as const,
      icon: "📋",
    },
    {
      num: "02",
      titleKey: "phase2" as const,
      itemsKey: "phase2items" as const,
      icon: "⚙️",
      featured: true,
    },
    {
      num: "03",
      titleKey: "phase3" as const,
      itemsKey: "phase3items" as const,
      icon: "🏆",
    },
  ];

  return (
    <section
      ref={ref}
      style={{
        padding: isMobile ? "4rem 1.5rem" : "8rem 5rem",
        background: "#101010",
      }}
    >
      <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
        {/* Header */}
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
            marginBottom: "3.5rem",
          }}
        >
          {t("lead")}
        </motion.p>

        {/* Phase Cards */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: isMobile ? "1fr" : "repeat(3, 1fr)",
            gap: "1.5rem",
          }}
        >
          {phases.map((phase, i) => {
            const items = t.raw(phase.itemsKey) as string[];
            return (
              <motion.div
                key={phase.num}
                initial={{ opacity: 0, y: 24 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.7, delay: 0.3 + i * 0.15 }}
                style={{
                  padding: "2.5rem",
                  background: phase.featured
                    ? "rgba(232,184,75,0.06)"
                    : "#080808",
                  border: phase.featured
                    ? "1px solid rgba(232,184,75,0.4)"
                    : "1px solid rgba(232,184,75,0.15)",
                  position: "relative",
                  overflow: "hidden",
                }}
              >
                {/* Number bg */}
                <span
                  style={{
                    position: "absolute",
                    top: "1rem",
                    right: "1.5rem",
                    fontFamily: "var(--font-cormorant), serif",
                    fontSize: "5rem",
                    fontWeight: 300,
                    lineHeight: 1,
                    color: phase.featured
                      ? "rgba(232,184,75,0.12)"
                      : "rgba(232,184,75,0.06)",
                  }}
                >
                  {phase.num}
                </span>

                {/* Icon */}
                <div
                  style={{
                    fontSize: "1.8rem",
                    marginBottom: "1rem",
                  }}
                >
                  {phase.icon}
                </div>

                {/* Title */}
                <h3
                  style={{
                    fontFamily: "var(--font-cormorant), serif",
                    fontSize: "1.3rem",
                    fontWeight: 400,
                    color: phase.featured ? "#e8b84b" : "#f5f2ec",
                    marginBottom: "1.5rem",
                  }}
                >
                  {t(phase.titleKey)}
                </h3>

                {/* Items */}
                <ul
                  style={{
                    listStyle: "none",
                    display: "flex",
                    flexDirection: "column",
                    gap: "0.7rem",
                  }}
                >
                  {items.map((item, j) => (
                    <li
                      key={j}
                      style={{
                        display: "flex",
                        gap: "0.8rem",
                        alignItems: "flex-start",
                      }}
                    >
                      <span
                        style={{
                          color: "#e8b84b",
                          fontSize: "0.7rem",
                          marginTop: "0.2rem",
                          flexShrink: 0,
                        }}
                      >
                        →
                      </span>
                      <span
                        style={{
                          fontSize: "0.84rem",
                          lineHeight: 1.6,
                          color: "#888",
                        }}
                      >
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

"use client";

import { useTranslations } from "next-intl";
import { useInView } from "react-intersection-observer";
import { motion } from "framer-motion";
import { useIsMobile } from "@/hooks/useMediaQuery";

const stats = [
  { numKey: "s1n", labelKey: "s1l" },
  { numKey: "s2n", labelKey: "s2l" },
  { numKey: "s3n", labelKey: "s3l" },
  { numKey: "s4n", labelKey: "s4l" },
] as const;

export default function Stats() {
  const t = useTranslations("stats");
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.2 });
  const isMobile = useIsMobile();

  return (
    <section
      ref={ref}
      style={{
        display: "grid",
        gridTemplateColumns: isMobile ? "repeat(2, 1fr)" : "repeat(4, 1fr)",
        borderTop: "1px solid rgba(232,184,75,0.18)",
        borderBottom: "1px solid rgba(232,184,75,0.18)",
        background: "#101010",
      }}
    >
      {stats.map((stat, i) => (
        <motion.div
          key={stat.numKey}
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: i * 0.1 }}
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            padding: isMobile ? "2rem 1rem" : "3rem 2rem",
            textAlign: "center",
            borderRight: isMobile
              ? i % 2 === 0
                ? "1px solid rgba(232,184,75,0.18)"
                : "none"
              : i < 3
                ? "1px solid rgba(232,184,75,0.18)"
                : "none",
            borderBottom:
              isMobile && i < 2 ? "1px solid rgba(232,184,75,0.18)" : "none",
          }}
        >
          <span
            style={{
              fontFamily: "var(--font-cormorant), serif",
              fontSize: isMobile ? "2.2rem" : "3rem",
              fontWeight: 600,
              color: "#e8b84b",
              lineHeight: 1,
              marginBottom: "0.4rem",
            }}
          >
            {t(stat.numKey)}
          </span>
          <span
            style={{
              fontSize: isMobile ? "0.62rem" : "0.7rem",
              letterSpacing: "0.06em",
              color: "#888",
              lineHeight: 1.4,
            }}
          >
            {t(stat.labelKey)}
          </span>
        </motion.div>
      ))}
    </section>
  );
}

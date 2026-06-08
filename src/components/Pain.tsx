"use client";

import { useTranslations } from "next-intl";
import { useInView } from "react-intersection-observer";
import { motion } from "framer-motion";
import Image from "next/image";
import { useIsMobile } from "@/hooks/useMediaQuery";

const cards = [
  { h: "c1h", p: "c1p", n: "01" },
  { h: "c2h", p: "c2p", n: "02" },
  { h: "c3h", p: "c3p", n: "03" },
  { h: "c4h", p: "c4p", n: "04" },
] as const;

export default function Pain() {
  const t = useTranslations("pain");
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });
  const isMobile = useIsMobile();

  return (
    <section ref={ref} style={{ background: "#080808" }}>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: isMobile ? "1fr" : "1fr 1fr",
          minHeight: isMobile ? "auto" : "700px",
        }}
      >
        {/* Image */}
        <div
          style={{
            position: "relative",
            height: isMobile ? "280px" : "auto",
            order: isMobile ? 1 : 1,
          }}
        >
          <Image
            src="/images/training.jpg"
            alt="Training"
            fill
            sizes="(max-width:768px) 100vw, 50vw"
            style={{
              objectFit: "cover",
              filter: "grayscale(15%) contrast(1.1)",
            }}
          />
          <div
            style={{
              position: "absolute",
              inset: 0,
              background: isMobile
                ? "linear-gradient(to bottom, transparent 50%, rgba(8,8,8,0.8))"
                : "linear-gradient(to right, rgba(8,8,8,0.2), transparent)",
            }}
          />
        </div>

        {/* Content */}
        <div
          style={{
            padding: isMobile ? "2.5rem 1.5rem" : "5rem 4rem",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            borderLeft: isMobile ? "none" : "1px solid rgba(232,184,75,0.18)",
            borderTop: isMobile ? "1px solid rgba(232,184,75,0.18)" : "none",
            order: isMobile ? 2 : 2,
          }}
        >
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
            <em style={{ fontStyle: "italic", color: "#e8b84b" }}>
              {t("h2em")}
            </em>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
            style={{
              fontSize: "0.93rem",
              lineHeight: 1.9,
              color: "#888",
              marginBottom: "2rem",
            }}
          >
            {t("lead")}
          </motion.p>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              border: "1px solid rgba(232,184,75,0.18)",
            }}
          >
            {cards.map((card, i) => (
              <motion.div
                key={card.n}
                initial={{ opacity: 0, y: 16 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.3 + i * 0.1 }}
                style={{
                  padding: isMobile ? "1.2rem" : "2rem",
                  borderRight:
                    i % 2 === 0 ? "1px solid rgba(232,184,75,0.18)" : "none",
                  borderBottom:
                    i < 2 ? "1px solid rgba(232,184,75,0.18)" : "none",
                  position: "relative",
                  overflow: "hidden",
                }}
              >
                <span
                  style={{
                    position: "absolute",
                    top: "0.5rem",
                    right: "0.8rem",
                    fontFamily: "var(--font-cormorant), serif",
                    fontSize: isMobile ? "2rem" : "3.5rem",
                    fontWeight: 300,
                    color: "rgba(232,184,75,0.07)",
                    lineHeight: 1,
                  }}
                >
                  {card.n}
                </span>
                <div
                  style={{
                    width: "1.5rem",
                    height: "1px",
                    background: "#e8b84b",
                    marginBottom: "0.7rem",
                  }}
                />
                <h3
                  style={{
                    fontSize: isMobile ? "0.82rem" : "0.95rem",
                    fontWeight: 500,
                    color: "#f5f2ec",
                    marginBottom: "0.4rem",
                  }}
                >
                  {t(card.h)}
                </h3>
                <p
                  style={{
                    fontSize: isMobile ? "0.75rem" : "0.82rem",
                    lineHeight: 1.7,
                    color: "#888",
                  }}
                >
                  {t(card.p)}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

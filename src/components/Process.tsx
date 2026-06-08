"use client";

import { useTranslations } from "next-intl";
import { useInView } from "react-intersection-observer";
import { motion } from "framer-motion";
import Image from "next/image";
import { useIsMobile } from "@/hooks/useMediaQuery";

const steps = [
  { h: "s1h", p: "s1p", n: "I" },
  { h: "s2h", p: "s2p", n: "II" },
  { h: "s3h", p: "s3p", n: "III" },
] as const;

export default function Process() {
  const t = useTranslations("process");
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
        {/* Content */}
        <div
          style={{
            padding: isMobile
              ? "4rem 1.5rem"
              : "clamp(3rem,8vw,8rem) clamp(2rem,5vw,5rem)",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            borderRight: isMobile ? "none" : "1px solid rgba(232,184,75,0.18)",
            order: 1,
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
              marginBottom: "2.5rem",
            }}
          >
            {t("lead")}
          </motion.p>

          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: 0,
              position: "relative",
            }}
          >
            {!isMobile && (
              <div
                style={{
                  position: "absolute",
                  left: "2.7rem",
                  top: "5rem",
                  bottom: "2rem",
                  width: "1px",
                  background: "rgba(232,184,75,0.15)",
                }}
              />
            )}
            {steps.map((step, i) => (
              <motion.div
                key={step.n}
                initial={{ opacity: 0, x: -20 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.3 + i * 0.15 }}
                style={{
                  display: "flex",
                  gap: isMobile ? "1rem" : "2rem",
                  alignItems: "flex-start",
                  paddingBottom: "2rem",
                }}
              >
                <div
                  style={{
                    width: isMobile ? "4rem" : "5.5rem",
                    height: isMobile ? "4rem" : "5.5rem",
                    flexShrink: 0,
                    border: "1px solid #e8b84b",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontFamily: "var(--font-cormorant), serif",
                    fontSize: isMobile ? "1.5rem" : "2rem",
                    fontWeight: 300,
                    color: "#e8b84b",
                    background: "#080808",
                    position: "relative",
                    zIndex: 1,
                  }}
                >
                  {step.n}
                </div>
                <div style={{ paddingTop: "0.8rem" }}>
                  <h3
                    style={{
                      fontSize: "0.95rem",
                      fontWeight: 500,
                      color: "#f5f2ec",
                      marginBottom: "0.4rem",
                    }}
                  >
                    {t(step.h)}
                  </h3>
                  <p
                    style={{
                      fontSize: "0.84rem",
                      lineHeight: 1.8,
                      color: "#888",
                    }}
                  >
                    {t(step.p)}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Image – hidden on mobile */}
        {!isMobile && (
          <motion.div
            initial={{ opacity: 0, scale: 1.05 }}
            animate={inView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 1.2, ease: "easeOut" }}
            style={{ position: "relative", minHeight: "600px", order: 2 }}
          >
            <Image
              src="/images/about.jpg"
              alt="Training"
              fill
              sizes="50vw"
              style={{
                objectFit: "cover",
                filter: "grayscale(15%) contrast(1.1)",
              }}
            />
            <div
              style={{
                position: "absolute",
                inset: 0,
                background:
                  "linear-gradient(to left, rgba(8,8,8,0.2), transparent)",
              }}
            />
          </motion.div>
        )}
      </div>
    </section>
  );
}

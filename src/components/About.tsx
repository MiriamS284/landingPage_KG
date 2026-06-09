"use client";

import { useTranslations } from "next-intl";
import { useInView } from "react-intersection-observer";
import { motion } from "framer-motion";
import Image from "next/image";
import { useIsMobile } from "@/hooks/useMediaQuery";

const badges = ["b1", "b2", "b3", "b4", "b5"] as const;

export default function About() {
  const t = useTranslations("about");
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });
  const isMobile = useIsMobile();

  return (
    <section id="ueber-mich" ref={ref} style={{ background: "#101010" }}>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: isMobile ? "1fr" : "1fr 1fr",
          minHeight: isMobile ? "auto" : "700px",
        }}
      >
        {/* Image */}
        <motion.div
          initial={{ opacity: 0, scale: 1.05 }}
          animate={inView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 1.2, ease: "easeOut" }}
          style={{
            position: "relative",
            height: isMobile ? "350px" : "auto",
            order: 1,
          }}
        >
          <Image
            src="/images/about2.jpg"
            alt="Karsten Gerth"
            fill
            sizes="(max-width:768px) 100vw, 50vw"
            loading="eager"
            style={{
              objectFit: "cover",
              objectPosition: "center top",
              filter: "grayscale(10%) contrast(1.1)",
            }}
          />
          <div
            style={{
              position: "absolute",
              inset: 0,
              background: isMobile
                ? "linear-gradient(to bottom, transparent 40%, rgba(16,16,16,0.95))"
                : "linear-gradient(to right, transparent 60%, rgba(16,16,16,0.8))",
            }}
          />

          {/* Quote overlay */}
          {!isMobile && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.6 }}
              style={{
                position: "absolute",
                bottom: "3rem",
                left: "2rem",
                right: "2rem",
                borderLeft: "3px solid #e8b84b",
                padding: "1.5rem 2rem",
                background: "rgba(8,8,8,0.85)",
                backdropFilter: "blur(8px)",
              }}
            >
              <p
                style={{
                  fontFamily: "var(--font-cormorant), serif",
                  fontSize: "1.1rem",
                  fontStyle: "italic",
                  fontWeight: 300,
                  lineHeight: 1.7,
                  color: "#f5f2ec",
                  marginBottom: "0.8rem",
                }}
              >
                {t("quote")}
              </p>
              <span
                style={{
                  fontSize: "0.65rem",
                  letterSpacing: "0.15em",
                  textTransform: "uppercase",
                  color: "#e8b84b",
                }}
              >
                {t("quoteby")}
              </span>
            </motion.div>
          )}
        </motion.div>

        {/* Content */}
        <div
          style={{
            padding: isMobile
              ? "2.5rem 1.5rem 4rem"
              : "clamp(3rem,8vw,8rem) clamp(2rem,5vw,5rem)",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            borderLeft: isMobile ? "none" : "1px solid rgba(232,184,75,0.18)",
            order: 2,
          }}
        >
          {/* Quote on mobile */}
          {isMobile && (
            <div
              style={{
                borderLeft: "3px solid #e8b84b",
                padding: "1.2rem 1.5rem",
                background: "rgba(232,184,75,0.04)",
                marginBottom: "2rem",
              }}
            >
              <p
                style={{
                  fontFamily: "var(--font-cormorant), serif",
                  fontSize: "1rem",
                  fontStyle: "italic",
                  fontWeight: 300,
                  lineHeight: 1.7,
                  color: "#f5f2ec",
                  marginBottom: "0.6rem",
                }}
              >
                {t("quote")}
              </p>
              <span
                style={{
                  fontSize: "0.62rem",
                  letterSpacing: "0.12em",
                  textTransform: "uppercase",
                  color: "#e8b84b",
                }}
              >
                {t("quoteby")}
              </span>
            </div>
          )}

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
                ? "clamp(1.8rem, 8vw, 2.5rem)"
                : "clamp(2rem, 3.5vw, 3rem)",
              fontWeight: 300,
              lineHeight: 1.2,
              color: "#f5f2ec",
              marginBottom: "1.5rem",
            }}
          >
            {t("h2a")}
            <br />
            <em style={{ fontStyle: "italic", color: "#e8b84b" }}>
              {t("h2em")}
            </em>
          </motion.h2>

          {(["p1", "p2", "p3"] as const).map((key, i) => (
            <motion.p
              key={key}
              initial={{ opacity: 0, y: 16 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 + i * 0.1 }}
              style={{
                fontSize: "0.88rem",
                lineHeight: 1.95,
                color: "#888",
                marginBottom: "1rem",
              }}
            >
              {t(key)}
            </motion.p>
          ))}

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.5 }}
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: "0.5rem",
              marginTop: "1rem",
            }}
          >
            {badges.map((key) => (
              <span
                key={key}
                style={{
                  fontSize: "0.62rem",
                  letterSpacing: "0.1em",
                  textTransform: "uppercase",
                  border: "1px solid rgba(232,184,75,0.25)",
                  color: "#e8b84b",
                  padding: "0.3rem 0.9rem",
                }}
              >
                {t(key)}
              </span>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

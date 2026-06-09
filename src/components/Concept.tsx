"use client";

import { useTranslations } from "next-intl";
import { useInView } from "react-intersection-observer";
import { motion } from "framer-motion";
import { useIsMobile } from "@/hooks/useMediaQuery";
import { useState } from "react";
import { RiMentalHealthLine } from "react-icons/ri";
import { IoNutritionOutline } from "react-icons/io5";
import { MdSportsGymnastics } from "react-icons/md";
import { GiSleepingBag, GiDistressSignal } from "react-icons/gi";
import type { ReactNode } from "react";

const items: { key: string; descKey: string; icon: ReactNode }[] = [
  { key: "i1", descKey: "i1desc", icon: <RiMentalHealthLine /> },
  { key: "i2", descKey: "i2desc", icon: <IoNutritionOutline /> },
  { key: "i3", descKey: "i3desc", icon: <MdSportsGymnastics /> },
  { key: "i4", descKey: "i4desc", icon: <GiSleepingBag /> },
  { key: "i5", descKey: "i5desc", icon: <GiDistressSignal /> },
];

interface FlipCardProps {
  icon: ReactNode;
  label: string;
  desc: string;
  index: number;
  inView: boolean;
  isMobile: boolean;
}

function FlipCard({
  icon,
  label,
  desc,
  index,
  inView,
  isMobile,
}: FlipCardProps) {
  const [flipped, setFlipped] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: 0.3 + index * 0.08 }}
      onClick={() => isMobile && setFlipped(!flipped)}
      onMouseEnter={() => !isMobile && setFlipped(true)}
      onMouseLeave={() => !isMobile && setFlipped(false)}
      style={{
        perspective: "1000px",
        cursor: "pointer",
        height: isMobile ? "160px" : "220px",
        borderRight: index < 4 ? "1px solid rgba(232,184,75,0.18)" : "none",
      }}
    >
      <div
        style={{
          position: "relative",
          width: "100%",
          height: "100%",
          transformStyle: "preserve-3d",
          transition: "transform 0.6s cubic-bezier(0.4, 0, 0.2, 1)",
          transform: flipped ? "rotateY(180deg)" : "rotateY(0deg)",
        }}
      >
        {/* Front */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            backfaceVisibility: "hidden",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            padding: isMobile ? "1rem 0.5rem" : "2rem 1.5rem",
            background: "#101010",
            gap: isMobile ? "0.6rem" : "1rem",
          }}
        >
          <div
            style={{
              width: isMobile ? "3rem" : "4.5rem",
              height: isMobile ? "3rem" : "4.5rem",
              borderRadius: "50%",
              border: "1px solid rgba(232,184,75,0.25)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: isMobile ? "1.4rem" : "2rem",
              color: "#e8b84b",
            }}
          >
            {icon}
          </div>
          <span
            style={{
              fontSize: isMobile ? "0.6rem" : "0.72rem",
              letterSpacing: "0.12em",
              textTransform: "uppercase",
              color: "#888",
              textAlign: "center",
            }}
          >
            {label}
          </span>
        </div>

        {/* Back */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            backfaceVisibility: "hidden",
            transform: "rotateY(180deg)",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            padding: isMobile ? "1rem" : "1.5rem",
            background: "rgba(232,184,75,0.06)",
            border: "1px solid rgba(232,184,75,0.3)",
            gap: "0.8rem",
          }}
        >
          <span
            style={{
              fontSize: isMobile ? "0.6rem" : "0.7rem",
              letterSpacing: "0.1em",
              textTransform: "uppercase",
              color: "#e8b84b",
              marginBottom: "0.2rem",
            }}
          >
            {label}
          </span>
          <p
            style={{
              fontSize: isMobile ? "0.72rem" : "0.82rem",
              lineHeight: 1.7,
              color: "#f5f2ec",
              textAlign: "center",
            }}
          >
            {desc}
          </p>
        </div>
      </div>
    </motion.div>
  );
}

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
            maxWidth: "540px",
            marginBottom: "3rem",
          }}
        >
          {t("lead")}
        </motion.p>

        {/* Flip Cards */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: isMobile ? "repeat(3, 1fr)" : "repeat(5, 1fr)",
            border: "1px solid rgba(232,184,75,0.18)",
          }}
        >
          {items.map((item, i) => (
            <FlipCard
              key={item.key}
              icon={item.icon}
              label={t(item.key as Parameters<typeof t>[0])}
              desc={t(item.descKey as Parameters<typeof t>[0])}
              index={i}
              inView={inView}
              isMobile={isMobile}
            />
          ))}
        </div>

        {isMobile && (
          <p
            style={{
              fontSize: "0.65rem",
              color: "rgba(232,184,75,0.5)",
              textAlign: "center",
              marginTop: "1rem",
              letterSpacing: "0.08em",
            }}
          ></p>
        )}
      </div>
    </section>
  );
}

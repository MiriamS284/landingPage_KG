"use client";

import { useTranslations } from "next-intl";

export default function Formula() {
  const t = useTranslations();
  const text = `${t("formula")} · `;
  const repeated = text.repeat(4);

  return (
    <section
      style={{
        background: "#e8b84b",
        padding: "1.6rem 0",
        overflow: "hidden",
        whiteSpace: "nowrap",
      }}
    >
      <div style={{ display: "flex" }}>
        <span
          style={{
            fontFamily: "var(--font-cormorant), serif",
            fontSize: "clamp(1rem, 2.2vw, 1.6rem)",
            fontStyle: "italic",
            fontWeight: 400,
            color: "#080808",
            display: "inline-block",
            animation: "marquee 28s linear infinite",
            willChange: "transform",
          }}
        >
          {repeated}
        </span>
        <span
          aria-hidden
          style={{
            fontFamily: "var(--font-cormorant), serif",
            fontSize: "clamp(1rem, 2.2vw, 1.6rem)",
            fontStyle: "italic",
            fontWeight: 400,
            color: "#080808",
            display: "inline-block",
            animation: "marquee 28s linear infinite",
            willChange: "transform",
          }}
        >
          {repeated}
        </span>
      </div>
    </section>
  );
}

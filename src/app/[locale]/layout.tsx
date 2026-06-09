import type { Metadata } from "next";
import { NextIntlClientProvider } from "next-intl";
import { getMessages } from "next-intl/server";
import { notFound } from "next/navigation";
import { cormorant, dmSans } from "@/lib/fonts";
import "../globals.css";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;

  return {
    title:
      locale === "de"
        ? "Karsten Gerth · Personal Trainer für Familienväter im Altenburger Land"
        : "Karsten Gerth · Personal Trainer for Fathers in Altenburg Region",
    description:
      locale === "de"
        ? "Individuelles Personal Training für Familienväter. Maßgeschneiderte Trainingspläne, Ernährungsberatung und mentale Stärke – in 12 Wochen spürbar stärker."
        : "Individual personal training for fathers. Tailored training plans, nutrition coaching and mental strength – noticeably stronger in 12 weeks.",
    keywords:
      locale === "de"
        ? [
            "Personal Trainer",
            "Familienväter",
            "Altenburger Land",
            "Krafttraining",
            "Ernährungsberatung",
            "CrossFit",
            "Sportwissenschaft",
          ]
        : [
            "Personal Trainer",
            "Fathers",
            "Altenburg",
            "Strength Training",
            "Nutrition Coaching",
            "CrossFit",
          ],
    openGraph: {
      title:
        locale === "de"
          ? "Karsten Gerth · Personal Trainer für Familienväter"
          : "Karsten Gerth · Personal Trainer for Fathers",
      description:
        locale === "de"
          ? "Stark sein als Vater und Vorbild. Individuelles Training im Altenburger Land."
          : "Be strong as a father and role model. Individual training in Altenburg Region.",
      url: "https://karsten-gerth.de",
      siteName: "Karsten Gerth Personal Training",
      locale: locale === "de" ? "de_DE" : "en_US",
      type: "website",
    },
  };
}

const locales = ["de", "en"] as const;
type Locale = (typeof locales)[number];

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!locales.includes(locale as Locale)) {
    notFound();
  }

  const messages = await getMessages();

  return (
    <html
      lang={locale}
      data-scroll-behavior="smooth"
      className={`${cormorant.variable} ${dmSans.variable}`}
    >
      <body suppressHydrationWarning>
        <NextIntlClientProvider messages={messages}>
          {children}
        </NextIntlClientProvider>
      </body>
    </html>
  );
}

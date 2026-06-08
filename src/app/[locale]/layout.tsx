import type { Metadata } from 'next'
import { NextIntlClientProvider } from 'next-intl'
import { getMessages } from 'next-intl/server'
import { notFound } from 'next/navigation'
import { cormorant, dmSans } from '@/lib/fonts'
import '../globals.css'

export const metadata: Metadata = {
  title: 'Karsten Gerth · Personal Trainer',
  description: 'Personal Training im Altenburger Land. Maßgeschneiderte Trainingspläne für Familienväter.',
}

const locales = ['de', 'en'] as const
type Locale = typeof locales[number]

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params

  if (!locales.includes(locale as Locale)) {
    notFound()
  }

  const messages = await getMessages()

  return (
    <html
      lang={locale}
      className={`${cormorant.variable} ${dmSans.variable}`}
    >
      <body>
        <NextIntlClientProvider messages={messages}>
          {children}
        </NextIntlClientProvider>
      </body>
    </html>
  )
}
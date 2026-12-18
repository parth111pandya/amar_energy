import type { Metadata } from 'next'

export const metadata: Metadata = {
  metadataBase: new URL('https://www.amarenergy.com'),
  title: 'Savan Fultariya | Amar Energy Industries',
  description:
    'Digital business card for Savan Fultariya, Amar Energy Industries, Morbi, Gujarat. Call +91 99784 10572, WhatsApp, email morbi_solar@yahoo.com, download catalogue, view location & gallery.',
  openGraph: {
    title: 'Savan Fultariya — Amar Energy Industries',
    description:
      'Manufacturers of Solar Water Heaters · Morbi, Gujarat · +91 99784 10572 · morbi_solar@yahoo.com',
    url: '/Savanfultariya',
    siteName: 'Amar Energy Industries',
    type: 'profile',
    locale: 'en_IN',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Savan Fultariya — Amar Energy Industries',
    description:
      'Manufacturers of Solar Water Heaters · Morbi, Gujarat · +91 99784 10572',
  },
}

export default function SavanFultariyaLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return children
}

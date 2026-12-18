import type { Metadata } from 'next'

export const metadata: Metadata = {
  metadataBase: new URL('https://www.amarenergy.com'),
  title: 'Nitin Fultariya | Amar Energy Industries',
  description:
    'Digital business card for Nitin Fultariya, Amar Energy Industries, Morbi, Gujarat. Call +91 98252 18572, WhatsApp, email morbi_solar@yahoo.com, download catalogue, view location & gallery.',
  openGraph: {
    title: 'Nitin Fultariya — Amar Energy Industries',
    description:
      'Manufacturers of Solar Water Heaters · Morbi, Gujarat · +91 98252 18572 · morbi_solar@yahoo.com',
    url: '/Nitinfultariya',
    siteName: 'Amar Energy Industries',
    type: 'profile',
    locale: 'en_IN',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Nitin Fultariya — Amar Energy Industries',
    description:
      'Manufacturers of Solar Water Heaters · Morbi, Gujarat · +91 98252 18572',
  },
}

export default function NitinFultariyaLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return children
}

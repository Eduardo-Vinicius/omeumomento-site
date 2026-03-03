import type { Metadata } from "next"
import { Poppins, Great_Vibes } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { WhatsAppButton } from "@/components/whatsapp-button"
import "./globals.css"

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-poppins",
})

const greatVibes = Great_Vibes({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-great-vibes",
})

export const metadata: Metadata = {
  title: "O Meu Momento | Presentes Personalizados e Lembrancinhas",
  description:
    "Presentes personalizados que se transformam em memorias inesqueciveis. Lembrancinhas, canecas, kits e muito mais para tornar cada momento especial.",
  openGraph: {
    title: "O Meu Momento | Presentes Personalizados e Lembrancinhas",
    description:
      "Mais do que um presente. E um momento. Presentes personalizados que criam memorias inesqueciveis.",
    type: "website",
    locale: "pt_BR",
    siteName: "O Meu Momento",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="pt-BR">
      <body
        className={`${poppins.variable} ${greatVibes.variable} font-sans antialiased`}
      >
        <Navbar />
        <main>{children}</main>
        <Footer />
        <WhatsAppButton />
        <Analytics />
      </body>
    </html>
  )
}

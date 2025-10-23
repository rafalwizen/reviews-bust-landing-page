import type React from "react"
import type { Metadata } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"

const _geist = Geist({ subsets: ["latin"] })
const _geistMono = Geist_Mono({ subsets: ["latin"] })

export const metadata: Metadata = {
    title: "OpiniePlus - Zbieraj więcej opinii w Google",
    description:
        "Proste narzędzie dla restauracji, salonów i sklepów do automatycznego zbierania pozytywnych opinii w Google.",
    generator: "v0.app",
}

export default function RootLayout({
                                       children,
                                   }: Readonly<{
    children: React.ReactNode
}>) {
    return (
        <html lang="pl">
        <body className={`font-sans antialiased`}>
        {children}
        <Analytics />
        </body>
        </html>
    )
}

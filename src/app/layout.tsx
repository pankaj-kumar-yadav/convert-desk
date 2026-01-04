import type { Metadata } from "next";
import { Inter } from "next/font/google";
import type React from "react";
import "./globals.css";
// import { ThemeProvider } from "@/components/theme-provider"
import { Footer } from "@/components/layout/footer";
import { Navbar } from "@/components/layout/navbar";
import { Analytics } from '@vercel/analytics/next';

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "XLSX to JSON Converter",
  description: "Convert Excel files to JSON with advanced options",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={inter.className} suppressHydrationWarning>
        <div
          className="min-h-screen bg-gradient-to-br from-background via-background to-muted/20"
        >
          <Navbar />
          {/* <ThemeProvider attribute="class" defaultTheme="light" enableSystem disableTransitionOnChange> */}
          {children}
          {/* </ThemeProvider> */}
          <Analytics />
          <Footer />
        </div>
      </body>
    </html>
  )
}

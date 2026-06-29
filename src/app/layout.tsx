import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ThemeProvider from "@/components/ThemeProvider";

export const metadata: Metadata = {
  title: "Sultani Jan Seva Kendra | Cyber Cafe & Documentation Services",
  description: "PAN Card, Aadhaar Card, Voter ID, Passport, Caste Certificate, Money Transfer, PF Works, Resume Making & All Cyber Cafe Services. CSC VLE, E-District Kendra Prabhari.",
  keywords: "cyber cafe, PAN card, Aadhaar card, voter ID, passport, caste certificate, ration card, money transfer, PF works, resume making, CSC VLE, E-District, Sultani, Jan Seva Kendra",
  openGraph: {
    title: "Sultani Jan Seva Kendra",
    description: "Your One-Stop Solution for All Government & Cyber Cafe Services",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
    >
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
      </head>
      <body className="min-h-dvh flex flex-col antialiased" suppressHydrationWarning>
        <ThemeProvider>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}

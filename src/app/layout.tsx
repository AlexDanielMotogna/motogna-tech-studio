import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { LocaleProvider } from "@/lib/locale-context";

// opsz gives headings the Inter Display cut
const inter = Inter({
  subsets: ["latin", "latin-ext"],
  axes: ["opsz"],
  variable: "--font-inter-next",
  display: "swap",
});
const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-next",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://motogna.tech"),
  title: "MOTOGNA Tech Studio | Software engineered for your business",
  description: "We build scalable digital solutions for businesses in Austria and beyond. Configurable software, modern websites, and product-grade design.",
  keywords: "software development, web development, Austria, configurable software, UI/UX design, business software",
  authors: [{ name: "Alex Daniel Motogna" }],
  icons: {
    icon: '/favicon.svg',
    apple: '/apple-touch-icon.png',
  },
  openGraph: {
    title: "MOTOGNA Tech Studio",
    description: "Engineered for business. Built to scale.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${jetbrains.variable}`}>
      <body className="antialiased">
        <LocaleProvider>
          {children}
        </LocaleProvider>
      </body>
    </html>
  );
}

import type { Metadata } from "next";
import Script from "next/script";
import { Plus_Jakarta_Sans, Inter, Caveat } from "next/font/google";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { contentRepository } from "@/lib/content-repository";
import "@/styles/globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-display",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
});

const caveat = Caveat({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-hand",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "DVCT — Digital Product Engineering & Technology",
    template: "%s | DVCT",
  },
  description:
    "DV Communication & Technology (DVCT), the technology division of Digital Vigyapan. Software engineering, SaaS products, AI automation and cloud delivery.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const company = contentRepository.getCompanyProfile();
  const services = contentRepository.getPublishedServices();
  const projects = contentRepository.getPublishedProjects();

  return (
    <html
      lang="en"
      className={`${plusJakarta.variable} ${inter.variable} ${caveat.variable}`}
    >
      <body className="flex min-h-screen flex-col bg-[var(--color-paper)] text-[var(--color-body)]">
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <Header services={services} />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <Footer company={company} services={services} projects={projects} />
        <Script
          src="https://cdn.lordicon.com/lordicon.js"
          strategy="afterInteractive"
        />
      </body>
    </html>
  );
}

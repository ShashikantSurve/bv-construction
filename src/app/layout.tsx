import type { Metadata } from "next";
import { Montserrat, Inter } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { FloatingWidgets } from "@/components/FloatingWidgets";

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-montserrat",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title:
    "BV Construction | Complete Construction & Property Solutions in Pune",
  description:
    "BV Construction offers dependable waterproofing, basement waterproofing, marble & granite flooring, plumbing, residential & commercial construction, renovation, painting, and structural repair solutions in Pune, Maharashtra.",
  keywords: [
    "BV Construction Pune",
    "waterproofing Pune",
    "basement waterproofing Pune",
    "marble granite flooring Pune",
    "plumbing services Pune",
    "building construction Pune",
    "home renovation Pune",
    "painting services Pune",
    "structural repair Pune",
  ],
  openGraph: {
    title: "BV Construction — Building Trust. Creating Excellence.",
    description:
      "Complete Construction, Civil Engineering, Waterproofing, Renovation & Property Solutions in Pune, Maharashtra.",
    type: "website",
    locale: "en_IN",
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
      className={`${montserrat.variable} ${inter.variable} scroll-smooth`}
    >
      <body className="min-h-screen flex flex-col bg-white font-body text-charcoal">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
        <FloatingWidgets />
      </body>
    </html>
  );
}

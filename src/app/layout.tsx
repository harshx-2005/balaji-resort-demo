import type { Metadata } from "next";
import { Playfair_Display, Cormorant_Garamond, Inter } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FloatingActions from "@/components/FloatingActions";
import LoadingScreen from "@/components/LoadingScreen";
import SmoothScroll from "@/components/SmoothScroll";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-cormorant",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Balaji Excellency Resort | Premium Family Resort in Mahabaleshwar",
  description: "Experience scenic mountain views, comfortable rooms, swimming pools, homely food, and warm hospitality at Balaji Excellency Resort, Mahabaleshwar. Book direct for exclusive packages.",
  keywords: [
    "Mahabaleshwar Resort",
    "Best Resort In Mahabaleshwar",
    "Family Resort Mahabaleshwar",
    "Swimming Pool Resort Mahabaleshwar",
    "Luxury Resort Mahabaleshwar",
    "Mountain View Resort Mahabaleshwar",
    "Weekend Getaway Mahabaleshwar",
    "Resort Near Venna Lake",
    "Budget Luxury Resort Mahabaleshwar",
    "Resort With Pool Mahabaleshwar"
  ],
  openGraph: {
    title: "Balaji Excellency Resort | Premium Family Resort in Mahabaleshwar",
    description: "Experience scenic mountain views, comfortable rooms, swimming pools, homely food, and warm hospitality at Balaji Excellency Resort, Mahabaleshwar.",
    url: "https://balajiexcellency.com",
    siteName: "Balaji Excellency Resort",
    locale: "en_IN",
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
      className={`${playfair.variable} ${cormorant.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-warm-white text-charcoal">
        <LoadingScreen />
        <SmoothScroll>
          <Header />
          <main className="flex-grow pt-[68px] lg:pt-[72px]">
            {children}
          </main>
          <Footer />
          <FloatingActions />
        </SmoothScroll>
      </body>
    </html>
  );
}

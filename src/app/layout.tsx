import type { Metadata } from "next";
import { Outfit } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FloatingActions from "@/components/FloatingActions";
import SmoothScroll from "@/components/SmoothScroll";
import { EnquiryProvider } from "@/components/Enquiry";
import { site } from "@/lib/site";

const outfit = Outfit({ variable: "--font-outfit", subsets: ["latin"] });

export const metadata: Metadata = {
  title: {
    default: `${site.fullName} | DHA & Clifton, Karachi`,
    template: `%s | ${site.fullName}`,
  },
  description:
    "Boutique, founder-led real estate counsel for DHA Karachi, Clifton, Bath Island, Frere Town, Civil Lines and Karachi's flagship developments.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={outfit.variable}>
      <body>
        <EnquiryProvider>
          <Header />
          <main>{children}</main>
          <Footer />
          <FloatingActions />
          <SmoothScroll />
        </EnquiryProvider>
      </body>
    </html>
  );
}

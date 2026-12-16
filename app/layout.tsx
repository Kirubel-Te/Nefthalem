import type { Metadata } from "next";
import { Suspense } from "react";
import { Inter, Lora } from "next/font/google";
import "./globals.css";
import Header from "./components/header";
import FooterMob from "./components/footerMob";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const lora = Lora({
  variable: "--font-lora",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Nefthalem Choir",
  description: "A choir website built with Next.js 16 and Tailwind CSS",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${lora.variable} h-full antialiased`}
    >
      <body className="flex min-h-dvh flex-col">
        <div className="sticky top-0 z-50 shrink-0 border-b-0 border-[#1B3764] bg-[#f6f8fc]">
          <Suspense fallback={null}>
            <Header />
          </Suspense>
        </div>
        <div className="flex flex-1 flex-col bg-[#edf0ff] pb-[calc(4rem+env(safe-area-inset-bottom))] lg:pb-0">
          {children}
        </div>
        <Suspense fallback={null}>
          <FooterMob />
        </Suspense>
      </body>
    </html>
  );
}

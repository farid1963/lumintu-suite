import type { Metadata } from "next";
import "./globals.css";

import Header from "@/components/Header";
import BottomNav from "@/components/BottomNav";

export const metadata: Metadata = {
  title: "Automation Marketplace",
  description: "Marketplace Tools & Automation",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id">
      <body className="min-h-screen bg-[#f6f8fc]">
        <Header />

        <main className="mx-auto max-w-[1400px] px-4 pb-24">
          {children}
        </main>

        <BottomNav />
      </body>
    </html>
  );
}
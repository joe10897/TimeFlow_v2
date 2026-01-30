import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { SessionProvider } from "next-auth/react";
import { auth } from "@/auth";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "TimeFlow | 讓打卡、簽核變得優雅",
  description: "極致美學的考勤管理系統，基於 LINE 整合，提供 Apple/Tesla 級別的流暢體驗。",
};

import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const session = await auth();

  return (
    <html lang="en" className="dark">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <SessionProvider session={session}>
          <Navbar />
          {children}
          {/* Footer removed from layout to avoid duplication if page adds it, or kept if global */}
          {/* Based on previous steps, Footer was removed from page.tsx but added here? 
              Wait, previous instruction said: "Remove duplicate Footer component" from page.tsx.
              And layout.tsx had <Footer />.
              So Footer IS here. Correct. */}
           <Footer />
        </SessionProvider>
      </body>
    </html>
  );
}

import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import SmoothScrolling from "@/components/SmoothScrolling";
import { ThemeProvider } from "@/components/liquid-glass/ThemeProvider";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Nihon Urbanization Growth",
  description: "An advanced predictive model analyzing urbanization and demographic shifts across Japan's 47 prefectures.",
  icons: {
    icon: "/favicon.png",
    apple: "/favicon.png",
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
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col" suppressHydrationWarning>
        {/* Screens narrower than a laptop (< 1024px) see only this notice; the site below is hidden (CSS only, no flash). */}
        <div
          role="alert"
          className="fixed inset-0 z-[2147483647] flex lg:hidden flex-col items-center justify-center gap-6 bg-[#0a0a0a] px-8 text-center text-white"
        >
          <div className="text-5xl font-light tracking-widest text-[#e27676]" lang="ja">日本</div>
          <h1 className="text-lg font-medium uppercase tracking-[0.2em]">Nihon Urbanization Growth</h1>
          <p className="max-w-sm text-base leading-relaxed text-gray-300">
            This project isn&apos;t optimized for this screen yet. It will be available soon.
          </p>
          <p className="max-w-sm text-sm text-gray-500">Please open it on a laptop or desktop.</p>
        </div>
        <div className="hidden lg:contents">
          <ThemeProvider>
            <SmoothScrolling>
              {children}
            </SmoothScrolling>
          </ThemeProvider>
        </div>
      </body>
    </html>
  );
}

import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Link from "next/link";
import { Home, Camera, ShoppingBag, Briefcase, User, Bell, MessageCircle, Sparkles } from "lucide-react";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "KarirHub",
  description: "Platform lengkap untuk perjalanan karirmu",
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
    >
      <body className="min-h-full flex flex-col bg-slate-50 dark:bg-slate-950 pb-16 md:pb-0">
        {/* Top Nav (Web) */}
        <header className="sticky top-0 z-40 w-full border-b bg-white/80 backdrop-blur-md dark:bg-slate-950/80 hidden md:block">
          <div className="container mx-auto flex h-16 items-center justify-between px-4 md:px-6">
            <Link href="/" className="flex items-center gap-2">
              <Sparkles className="h-6 w-6 text-blue-600 dark:text-blue-400" />
              <span className="text-xl font-bold tracking-tight">KarirHub</span>
            </Link>
            <nav className="flex gap-6 text-sm font-medium">
              <Link href="/" className="flex items-center gap-2 hover:text-blue-600 transition-colors"><Home className="h-4 w-4" /> Beranda</Link>
              <Link href="/ai-foto" className="flex items-center gap-2 hover:text-blue-600 transition-colors"><Camera className="h-4 w-4" /> AI Foto CV</Link>
              <Link href="/jasa" className="flex items-center gap-2 hover:text-blue-600 transition-colors"><ShoppingBag className="h-4 w-4" /> Jasa Karir</Link>
              <Link href="/lowongan" className="flex items-center gap-2 hover:text-blue-600 transition-colors"><Briefcase className="h-4 w-4" /> Lowongan</Link>
              <Link href="/profil" className="flex items-center gap-2 hover:text-blue-600 transition-colors"><User className="h-4 w-4" /> Profil</Link>
            </nav>
          </div>
        </header>

        {/* Top Header Mobile */}
        <header className="sticky top-0 z-40 w-full border-b bg-white/80 backdrop-blur-md dark:bg-slate-950/80 md:hidden">
          <div className="flex h-14 items-center justify-center px-4">
            <Link href="/" className="flex items-center gap-2">
              <Sparkles className="h-5 w-5 text-blue-600 dark:text-blue-400" />
              <span className="text-lg font-bold tracking-tight">KarirHub</span>
            </Link>
          </div>
        </header>

        {/* Main Content */}
        <main className="flex-1">
          {children}
        </main>

        {/* Bottom Tab Bar (Mobile) */}
        <nav className="md:hidden fixed bottom-0 left-0 right-0 z-50 flex items-center justify-around h-16 border-t bg-white dark:bg-slate-950 pb-safe">
          <Link href="/" className="flex flex-col items-center justify-center w-full h-full text-slate-500 hover:text-blue-600">
            <Home className="h-5 w-5" />
            <span className="text-[10px] mt-1">Beranda</span>
          </Link>
          <Link href="/ai-foto" className="flex flex-col items-center justify-center w-full h-full text-slate-500 hover:text-blue-600">
            <Camera className="h-5 w-5" />
            <span className="text-[10px] mt-1">AI Foto</span>
          </Link>
          <Link href="/jasa" className="flex flex-col items-center justify-center w-full h-full text-slate-500 hover:text-blue-600">
            <ShoppingBag className="h-5 w-5" />
            <span className="text-[10px] mt-1">Jasa Karir</span>
          </Link>
          <Link href="/lowongan" className="flex flex-col items-center justify-center w-full h-full text-slate-500 hover:text-blue-600">
            <Briefcase className="h-5 w-5" />
            <span className="text-[10px] mt-1">Lowongan</span>
          </Link>
          <Link href="/profil" className="flex flex-col items-center justify-center w-full h-full text-slate-500 hover:text-blue-600">
            <User className="h-5 w-5" />
            <span className="text-[10px] mt-1">Profil</span>
          </Link>
        </nav>

        {/* Floating/Global Actions */}
        <div className="fixed bottom-20 md:bottom-8 right-4 md:right-8 z-50 flex flex-col gap-3">
          <button className="flex items-center justify-center w-12 h-12 rounded-full bg-white dark:bg-slate-800 shadow-lg border hover:scale-105 transition-transform text-slate-700 dark:text-slate-300">
            <Bell className="h-5 w-5" />
          </button>
          <button className="flex items-center justify-center w-12 h-12 rounded-full bg-blue-600 text-white shadow-lg shadow-blue-600/30 hover:scale-105 transition-transform">
            <MessageCircle className="h-5 w-5" />
          </button>
        </div>
      </body>
    </html>
  );
}

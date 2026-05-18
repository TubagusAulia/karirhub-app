import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Briefcase, Camera, Sparkles, Target, Zap } from "lucide-react";
import Link from "next/link";

export default function Home() {
  return (
    <div className="flex flex-col bg-slate-50 dark:bg-slate-950">
      <main className="flex-1">
        {/* Hero Section */}
        <section className="w-full py-12 md:py-24 lg:py-32 xl:py-48 bg-gradient-to-b from-white to-slate-50 dark:from-slate-950 dark:to-slate-900">
          <div className="container mx-auto px-4 md:px-6">
            <div className="flex flex-col items-center space-y-6 text-center">
              <div className="inline-flex items-center rounded-full border px-3 py-1 text-sm font-semibold text-blue-600 bg-blue-50 dark:bg-blue-900/30 dark:text-blue-400 mb-4">
                <Zap className="mr-2 h-4 w-4" /> 
                Revolusi Karir Dimulai Dari Sini
              </div>
              <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl md:text-6xl lg:text-7xl max-w-4xl">
                Wujudkan <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">Karir Impianmu</span> dengan KarirHub
              </h1>
              <p className="mx-auto max-w-[700px] text-slate-500 md:text-xl dark:text-slate-400">
                Platform lengkap untuk mengubah selfie menjadi Foto CV profesional dengan AI, temukan jasa konsultasi karir, dan lamar pekerjaan impianmu.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 mt-8">
                <Button size="lg" className="bg-blue-600 hover:bg-blue-700 h-12 px-8 text-lg rounded-full">
                  Coba AI Foto CV Gratis
                </Button>
                <Button size="lg" variant="outline" className="h-12 px-8 text-lg rounded-full">
                  Eksplor Jasa Karir
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="w-full py-12 md:py-24 bg-white dark:bg-slate-950">
          <div className="container mx-auto px-4 md:px-6">
            <div className="flex flex-col items-center justify-center space-y-4 text-center mb-12">
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Solusi Lengkap Karirmu</h2>
              <p className="max-w-[900px] text-slate-500 md:text-lg dark:text-slate-400">
                KarirHub hadir dengan fitur-fitur inovatif untuk mempercepat langkahmu menuju pekerjaan impian.
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {/* Feature 1 */}
              <Card className="border-0 shadow-lg bg-slate-50 dark:bg-slate-900 transition-all hover:-translate-y-1 duration-300">
                <CardHeader>
                  <div className="w-12 h-12 rounded-lg bg-blue-100 dark:bg-blue-900/50 flex items-center justify-center mb-4">
                    <Camera className="h-6 w-6 text-blue-600 dark:text-blue-400" />
                  </div>
                  <CardTitle className="text-xl">AI Foto CV Instan</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base">
                    Ubah foto selfie biasa menjadi pas foto profesional dengan kemeja jas atau blazer hanya dalam hitungan detik. Cepat, murah, dan hasilnya memukau.
                  </CardDescription>
                </CardContent>
              </Card>

              {/* Feature 2 */}
              <Card className="border-0 shadow-lg bg-slate-50 dark:bg-slate-900 transition-all hover:-translate-y-1 duration-300">
                <CardHeader>
                  <div className="w-12 h-12 rounded-lg bg-indigo-100 dark:bg-indigo-900/50 flex items-center justify-center mb-4">
                    <Target className="h-6 w-6 text-indigo-600 dark:text-indigo-400" />
                  </div>
                  <CardTitle className="text-xl">Marketplace Jasa Karir</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base">
                    Temukan dan pekerjakan mentor profesional untuk Review CV, Mock Interview, atau konsultasi karir 1-on-1 dengan sistem pembayaran Escrow yang aman.
                  </CardDescription>
                </CardContent>
              </Card>

              {/* Feature 3 */}
              <Card className="border-0 shadow-lg bg-slate-50 dark:bg-slate-900 transition-all hover:-translate-y-1 duration-300">
                <CardHeader>
                  <div className="w-12 h-12 rounded-lg bg-emerald-100 dark:bg-emerald-900/50 flex items-center justify-center mb-4">
                    <Briefcase className="h-6 w-6 text-emerald-600 dark:text-emerald-400" />
                  </div>
                  <CardTitle className="text-xl">Portal Lowongan Kerja</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base">
                    Akses ribuan lowongan pekerjaan dari perusahaan ternama. Lamar langsung dengan profil dan CV yang sudah dipoles sempurna.
                  </CardDescription>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="w-full border-t bg-white dark:bg-slate-950 py-8">
        <div className="container mx-auto px-4 md:px-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-2">
            <Sparkles className="h-5 w-5 text-blue-600" />
            <span className="font-semibold">KarirHub</span>
          </div>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            © 2025 KarirHub. Hak Cipta Dilindungi.
          </p>
          <div className="flex gap-4">
            <Link href="#" className="text-sm text-slate-500 hover:text-blue-600">Ketentuan</Link>
            <Link href="#" className="text-sm text-slate-500 hover:text-blue-600">Privasi</Link>
            <Link href="#" className="text-sm text-slate-500 hover:text-blue-600">Kontak</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Search, Star, Filter } from "lucide-react";

export default function JasaKarirPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      {/* Search & Filter Header */}
      <div className="flex flex-col md:flex-row justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Marketplace Jasa Karir</h1>
          <p className="text-slate-500 mt-1">Temukan mentor ahli untuk Review CV, Mock Interview, dan Konsultasi Karir.</p>
        </div>
        <div className="flex gap-2 w-full md:w-auto mt-4 md:mt-0">
          <div className="relative w-full md:w-64">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-slate-500" />
            <Input type="search" placeholder="Cari jasa..." className="pl-8 bg-white dark:bg-slate-900" />
          </div>
          <Button variant="outline" className="shrink-0"><Filter className="mr-2 h-4 w-4" /> Filter</Button>
        </div>
      </div>

      {/* Categories */}
      <div className="flex gap-2 overflow-x-auto pb-4 mb-4 scrollbar-hide">
        {["Semua", "Review CV", "Mock Interview", "Career Coaching", "LinkedIn Opt.", "Tes Psikologi"].map((cat) => (
          <Button key={cat} variant={cat === "Semua" ? "default" : "outline"} className="rounded-full whitespace-nowrap">
            {cat}
          </Button>
        ))}
      </div>

      {/* Service Listings */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {[1, 2, 3, 4, 5, 6].map((item) => (
          <Card key={item} className="overflow-hidden hover:shadow-md transition-shadow">
            <div className="aspect-video w-full bg-slate-200 dark:bg-slate-800"></div>
            <CardHeader className="p-4 pb-2">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-6 h-6 rounded-full bg-blue-100 flex items-center justify-center text-[10px] font-bold text-blue-600">
                  S
                </div>
                <span className="text-xs text-slate-500">Seller Profesional</span>
              </div>
              <CardTitle className="text-lg leading-tight hover:text-blue-600 cursor-pointer transition-colors">
                Jasa Review CV & Optimasi Profil LinkedIn (Bahasa / English)
              </CardTitle>
            </CardHeader>
            <CardContent className="p-4 pt-0">
              <div className="flex items-center gap-1 text-sm text-slate-600 font-medium">
                <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                4.9 <span className="text-slate-400 font-normal">(120 ulasan)</span>
              </div>
            </CardContent>
            <CardFooter className="p-4 pt-0 flex justify-between items-center border-t border-slate-100 dark:border-slate-800 mt-2">
              <div>
                <span className="text-xs text-slate-500 block">Mulai dari</span>
                <span className="font-bold text-slate-900 dark:text-white">Rp 50.000</span>
              </div>
              <Button size="sm">Pesan</Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
}

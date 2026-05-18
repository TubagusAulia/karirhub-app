import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Search, MapPin, Building2, Briefcase } from "lucide-react";

export default function LowonganPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      {/* Search Header */}
      <div className="bg-blue-600 rounded-2xl p-8 mb-10 text-white shadow-lg">
        <h1 className="text-3xl font-bold mb-2">Temukan Pekerjaan Impianmu</h1>
        <p className="text-blue-100 mb-6">Ribuan lowongan dari perusahaan ternama menantimu.</p>
        
        <div className="flex flex-col md:flex-row gap-2">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-3 h-5 w-5 text-slate-400" />
            <Input type="text" placeholder="Posisi atau kata kunci" className="pl-10 h-12 bg-white text-slate-900 border-0 focus-visible:ring-2 focus-visible:ring-blue-400" />
          </div>
          <div className="relative flex-1">
            <MapPin className="absolute left-3 top-3 h-5 w-5 text-slate-400" />
            <Input type="text" placeholder="Lokasi (Kota atau Provinsi)" className="pl-10 h-12 bg-white text-slate-900 border-0 focus-visible:ring-2 focus-visible:ring-blue-400" />
          </div>
          <Button size="lg" variant="secondary" className="h-12 px-8 font-bold text-blue-700 bg-white hover:bg-blue-50">Cari Lowongan</Button>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Filters Sidebar */}
        <div className="w-full lg:w-64 shrink-0 space-y-6">
          <div>
            <h3 className="font-semibold mb-3">Tipe Pekerjaan</h3>
            <div className="space-y-2">
              {["Full-time", "Part-time", "Internship", "Remote"].map(type => (
                <label key={type} className="flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" className="rounded border-slate-300 text-blue-600 focus:ring-blue-500" />
                  <span className="text-sm text-slate-600 dark:text-slate-300">{type}</span>
                </label>
              ))}
            </div>
          </div>
          <div>
            <h3 className="font-semibold mb-3">Pengalaman</h3>
            <div className="space-y-2">
              {["Fresh Graduate", "1-3 Tahun", "3-5 Tahun", "5+ Tahun"].map(exp => (
                <label key={exp} className="flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" className="rounded border-slate-300 text-blue-600 focus:ring-blue-500" />
                  <span className="text-sm text-slate-600 dark:text-slate-300">{exp}</span>
                </label>
              ))}
            </div>
          </div>
        </div>

        {/* Job Listings */}
        <div className="flex-1 space-y-4">
          <div className="flex justify-between items-center mb-4">
            <h2 className="font-semibold text-lg">Menampilkan 120 Lowongan</h2>
            <select className="border rounded-md px-3 py-1.5 text-sm bg-white dark:bg-slate-900">
              <option>Paling Relevan</option>
              <option>Terbaru</option>
            </select>
          </div>

          {[1, 2, 3, 4, 5].map((job) => (
            <Card key={job} className="hover:border-blue-300 hover:shadow-md transition-all cursor-pointer">
              <CardContent className="p-6">
                <div className="flex flex-col sm:flex-row gap-4 justify-between">
                  <div className="flex gap-4">
                    <div className="w-16 h-16 rounded bg-slate-100 flex items-center justify-center shrink-0">
                      <Building2 className="text-slate-400" />
                    </div>
                    <div>
                      <h3 className="font-bold text-lg hover:text-blue-600 transition-colors">Software Engineer - Frontend</h3>
                      <p className="text-slate-500 mb-2">PT Teknologi Maju Bersama</p>
                      <div className="flex flex-wrap gap-2 text-sm text-slate-600">
                        <span className="flex items-center gap-1 bg-slate-100 dark:bg-slate-800 px-2 py-1 rounded"><MapPin className="h-3 w-3" /> Jakarta Selatan</span>
                        <span className="flex items-center gap-1 bg-slate-100 dark:bg-slate-800 px-2 py-1 rounded"><Briefcase className="h-3 w-3" /> Full-time</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex flex-col justify-between items-end">
                    <Button variant="outline" size="sm">Simpan</Button>
                    <span className="text-xs text-slate-400 mt-4 sm:mt-0">Diunggah 2 hari lalu</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}

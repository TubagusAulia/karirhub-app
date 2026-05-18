import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { User, Mail, MapPin, FileText, Settings, Image as ImageIcon, Briefcase, GraduationCap } from "lucide-react";

export default function ProfilPage() {
  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold tracking-tight">Profil Anda</h1>
        <Button variant="outline" size="sm"><Settings className="mr-2 h-4 w-4" /> Pengaturan</Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Sidebar Profile Card */}
        <div className="md:col-span-1 space-y-6">
          <Card>
            <CardContent className="pt-6 flex flex-col items-center text-center">
              <div className="w-24 h-24 rounded-full bg-slate-200 mb-4 overflow-hidden border-4 border-white shadow-lg relative group cursor-pointer">
                <div className="absolute inset-0 bg-black/40 hidden group-hover:flex items-center justify-center text-white text-xs">
                  Ubah Foto
                </div>
              </div>
              <h2 className="text-xl font-bold">Budi Santoso</h2>
              <p className="text-slate-500 text-sm mb-4">Fresh Graduate - Teknik Informatika</p>
              
              <div className="w-full space-y-2 text-sm text-left">
                <div className="flex items-center text-slate-600"><Mail className="h-4 w-4 mr-2" /> budi.santoso@email.com</div>
                <div className="flex items-center text-slate-600"><MapPin className="h-4 w-4 mr-2" /> Bandung, Indonesia</div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-semibold">CV & Resume</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-between p-3 border rounded-lg bg-slate-50 dark:bg-slate-900">
                <div className="flex items-center gap-2 overflow-hidden">
                  <FileText className="h-5 w-5 text-red-500 shrink-0" />
                  <span className="text-sm truncate">CV_Budi_Santoso_2025.pdf</span>
                </div>
              </div>
              <Button variant="outline" className="w-full mt-3 text-xs">Perbarui CV</Button>
            </CardContent>
          </Card>
        </div>

        {/* Main Content Area */}
        <div className="md:col-span-2 space-y-6">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-lg flex items-center gap-2"><ImageIcon className="h-5 w-5 text-blue-600" /> Galeri AI Foto CV</CardTitle>
              <Button variant="ghost" size="sm" className="text-blue-600">Lihat Semua</Button>
            </CardHeader>
            <CardContent>
              <div className="flex gap-4 overflow-x-auto pb-2">
                <div className="w-24 h-32 bg-slate-200 rounded-lg flex-shrink-0 relative overflow-hidden border">
                  {/* Image Placeholder */}
                </div>
                <div className="w-24 h-32 bg-slate-100 rounded-lg flex-shrink-0 flex items-center justify-center border-2 border-dashed border-slate-300 text-slate-400 cursor-pointer hover:bg-slate-50">
                  + Baru
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-lg flex items-center gap-2"><Briefcase className="h-5 w-5 text-indigo-600" /> Status Lamaran</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex justify-between items-center p-3 border rounded-lg">
                  <div>
                    <h4 className="font-semibold text-sm">Frontend Developer Intern</h4>
                    <p className="text-xs text-slate-500">Gojek Indonesia</p>
                  </div>
                  <span className="px-2 py-1 bg-yellow-100 text-yellow-700 text-xs rounded-full font-medium">Dalam Review</span>
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-lg flex items-center gap-2"><GraduationCap className="h-5 w-5 text-emerald-600" /> Riwayat Pendidikan</CardTitle>
              <Button variant="ghost" size="sm" className="text-blue-600">Edit</Button>
            </CardHeader>
            <CardContent>
              <div className="relative border-l-2 border-slate-200 ml-3 pl-4 pb-4">
                <div className="absolute w-3 h-3 bg-slate-200 rounded-full -left-[7px] top-1"></div>
                <h4 className="font-semibold text-sm">Telkom University</h4>
                <p className="text-xs text-slate-600">S1 Rekayasa Perangkat Lunak</p>
                <p className="text-xs text-slate-400">2021 - 2025</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

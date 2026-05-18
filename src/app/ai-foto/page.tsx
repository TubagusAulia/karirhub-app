import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Camera, Upload, Sparkles, Image as ImageIcon } from "lucide-react";

export default function AIFotoPage() {
  return (
    <div className="container mx-auto px-4 py-8 max-w-5xl">
      <div className="flex flex-col items-center text-center space-y-4 mb-12">
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">AI Foto CV Instan</h1>
        <p className="text-slate-500 max-w-2xl">
          Ubah selfie biasa menjadi pas foto profesional dengan kemeja jas atau blazer dalam hitungan detik.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Upload Section */}
        <Card className="border-2 border-dashed flex flex-col items-center justify-center p-12 text-center hover:bg-slate-50 dark:hover:bg-slate-900 transition-colors cursor-pointer">
          <div className="w-16 h-16 rounded-full bg-blue-100 dark:bg-blue-900/50 flex items-center justify-center mb-4">
            <Upload className="h-8 w-8 text-blue-600 dark:text-blue-400" />
          </div>
          <h3 className="text-lg font-semibold mb-2">Unggah Selfie Anda</h3>
          <p className="text-sm text-slate-500 mb-6">
            Pastikan wajah terlihat jelas, tidak blur, dan pencahayaan cukup. Format JPG, PNG, max 10MB.
          </p>
          <div className="flex gap-4">
            <Button className="bg-blue-600 hover:bg-blue-700">
              <Camera className="mr-2 h-4 w-4" /> Buka Kamera
            </Button>
            <Button variant="outline">Pilih File</Button>
          </div>
        </Card>

        {/* Style Selection & Guidance */}
        <div className="flex flex-col space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Pilih Gaya Foto</CardTitle>
              <CardDescription>Pilih preset pakaian dan latar belakang yang sesuai untuk industri incaran Anda.</CardDescription>
            </CardHeader>
            <CardContent className="grid grid-cols-2 gap-4">
              <div className="border rounded-lg p-4 cursor-pointer hover:border-blue-600 ring-1 ring-transparent hover:ring-blue-600 transition-all text-center">
                <div className="w-full h-24 bg-slate-200 dark:bg-slate-800 rounded mb-2 flex items-center justify-center">
                  <ImageIcon className="text-slate-400" />
                </div>
                <p className="font-medium text-sm">Formal (Jas)</p>
              </div>
              <div className="border rounded-lg p-4 cursor-pointer hover:border-blue-600 ring-1 ring-transparent hover:ring-blue-600 transition-all text-center">
                <div className="w-full h-24 bg-slate-200 dark:bg-slate-800 rounded mb-2 flex items-center justify-center">
                  <ImageIcon className="text-slate-400" />
                </div>
                <p className="font-medium text-sm">Business Casual</p>
              </div>
              <div className="border rounded-lg p-4 cursor-pointer hover:border-blue-600 ring-1 ring-transparent hover:ring-blue-600 transition-all text-center">
                <div className="w-full h-24 bg-slate-200 dark:bg-slate-800 rounded mb-2 flex items-center justify-center">
                  <ImageIcon className="text-slate-400" />
                </div>
                <p className="font-medium text-sm">Creative Startup</p>
              </div>
              <div className="border rounded-lg p-4 cursor-pointer hover:border-blue-600 ring-1 ring-transparent hover:ring-blue-600 transition-all text-center">
                <div className="w-full h-24 bg-slate-200 dark:bg-slate-800 rounded mb-2 flex items-center justify-center">
                  <ImageIcon className="text-slate-400" />
                </div>
                <p className="font-medium text-sm">PNS / BUMN (Merah)</p>
              </div>
            </CardContent>
          </Card>
          
          <Button size="lg" className="w-full h-14 text-lg bg-blue-600 hover:bg-blue-700" disabled>
            <Sparkles className="mr-2 h-5 w-5" /> Generate Foto CV
          </Button>
        </div>
      </div>
    </div>
  );
}

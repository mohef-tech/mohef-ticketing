"use client";

import { useState } from "react";
import { supabase } from "@/lib/supabase";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function FormPelaporan() {
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    kategori: "PC/Laptop",
    deskripsi: "",
    lokasi: "",
    remote_id: "",
  });

  // Fungsi untuk mengirim data ke Supabase
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    const { error } = await supabase.from("tickets").insert([
      {
        kategori: formData.kategori,
        deskripsi: formData.deskripsi,
        lokasi: formData.lokasi,
        remote_id: formData.remote_id,
      },
    ]);

    if (error) {
      alert("Gagal mengirim laporan: " + error.message);
    } else {
      alert("Tiket berhasil dikirim! Tim IT akan segera memprosesnya.");
      // Kosongkan form setelah berhasil
      setFormData({ kategori: "PC/Laptop", deskripsi: "", lokasi: "", remote_id: "" });
    }
    
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <Card className="w-full max-w-lg shadow-lg">
        <CardHeader>
          <CardTitle className="text-2xl text-center">Helpdesk IT</CardTitle>
          <CardDescription className="text-center">
            Laporkan kendala perangkat atau sistem Anda di sini.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            
            {/* Kategori Masalah */}
            <div className="space-y-2">
              <label className="text-sm font-medium">Kategori Masalah</label>
              <select 
                className="flex h-10 w-full items-center justify-between rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                value={formData.kategori}
                onChange={(e) => setFormData({ ...formData, kategori: e.target.value })}
              >
                <option value="PC/Laptop">PC/Laptop (Mati, Lemot, dsb)</option>
                <option value="Jaringan">Jaringan / Internet Putus</option>
                <option value="Printer">Printer / Scanner</option>
                <option value="Sistem">Sistem Internal / Software</option>
              </select>
            </div>

            {/* Lokasi / Nomor Meja */}
            <div className="space-y-2">
              <label className="text-sm font-medium">Divisi / Nomor Meja <span className="text-red-500">*</span></label>
              <Input 
                placeholder="Contoh: Keuangan - Meja 04" 
                required
                value={formData.lokasi}
                onChange={(e) => setFormData({ ...formData, lokasi: e.target.value })}
              />
            </div>

            {/* ID AnyDesk */}
            <div className="space-y-2">
              <label className="text-sm font-medium">ID AnyDesk / UltraViewer (Opsional)</label>
              <Input 
                placeholder="Contoh: 123 456 789" 
                value={formData.remote_id}
                onChange={(e) => setFormData({ ...formData, remote_id: e.target.value })}
              />
            </div>

            {/* Deskripsi */}
            <div className="space-y-2">
              <label className="text-sm font-medium">Detail Masalah <span className="text-red-500">*</span></label>
              <Textarea 
                placeholder="Jelaskan kendala yang Anda alami..." 
                rows={4}
                required
                value={formData.deskripsi}
                onChange={(e) => setFormData({ ...formData, deskripsi: e.target.value })}
              />
            </div>

            {/* Tombol Submit */}
            <Button type="submit" className="w-full" disabled={loading}>
              {loading ? "Mengirim..." : "Kirim Laporan"}
            </Button>
            
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
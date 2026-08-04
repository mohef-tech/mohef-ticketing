"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { LogOut } from "lucide-react";
import { toast } from "sonner";

export default function FormPelaporan() {
  const router = useRouter();
  const [isChecking, setIsChecking] = useState(true);
  const [loading, setLoading] = useState(false);
  const [userEmail, setUserEmail] = useState("");
  
  const [formData, setFormData] = useState({
    kategori: "PC/Laptop",
    deskripsi: "",
    remote_id: "",
  });

  useEffect(() => {
    const checkUserAndRole = async () => {
      try {
        const { data: { user }, error: authError } = await supabase.auth.getUser();
        
        if (authError || !user) {
          router.push("/login");
          return;
        }

        setUserEmail(user.email || "");

        const { data: profile } = await supabase
          .from("profiles")
          .select("role")
          .eq("id", user.id)
          .single();

        if (profile?.role === "it") {
          router.push("/dashboard");
        } else {
          setIsChecking(false);
        }
      } catch (err) {
        router.push("/login");
      }
    };
    
    checkUserAndRole();
  }, [router]);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    router.push("/login");
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    const { error } = await supabase.from("tickets").insert([
      {
        kategori: formData.kategori,
        deskripsi: formData.deskripsi,
        remote_id: formData.remote_id,
        lokasi: "-", 
        pelapor_email: userEmail,
      },
    ]);

    if (error) {
      toast.error("Gagal mengirim laporan: " + error.message);
    } else {
      toast.success("Tiket berhasil dikirim!", {
        description: "Tim IT akan segera memproses laporan Anda."
      });
      setFormData({ kategori: "PC/Laptop", deskripsi: "", remote_id: "" });
    }
    
    setLoading(false);
  };

  if (isChecking) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <p className="text-gray-500 animate-pulse">Memverifikasi sesi pengguna...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center p-4">
      
      <div className="w-full max-w-lg flex justify-end mb-4">
        <Button variant="outline" size="sm" onClick={handleLogout} className="text-red-600 hover:text-red-700 hover:bg-red-50 border-red-200">
          <LogOut size={16} className="mr-2" />
          Keluar Akun
        </Button>
      </div>

      <Card className="w-full max-w-lg shadow-lg">
        <CardHeader>
          <CardTitle className="text-2xl text-center">Helpdesk IT</CardTitle>
          <CardDescription className="text-center">
            Halo, <span className="font-semibold text-gray-800">{userEmail}</span>! Silakan laporkan kendala Anda.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <label className="text-sm font-medium">Kategori Masalah</label>
              <select 
                className="flex h-10 w-full items-center justify-between rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2"
                value={formData.kategori}
                onChange={(e) => setFormData({ ...formData, kategori: e.target.value })}
              >
                <option value="PC/Laptop">PC/Laptop (Mati, Lemot, dsb)</option>
                <option value="Jaringan">Jaringan / Internet Putus</option>
                <option value="Printer">Printer / Scanner</option>
                <option value="Sistem">Sistem Internal / Software</option>
              </select>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">ID AnyDesk / UltraViewer (Opsional)</label>
              <Input 
                placeholder="Contoh: 123 456 789" 
                value={formData.remote_id}
                onChange={(e) => setFormData({ ...formData, remote_id: e.target.value })}
              />
            </div>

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

            <Button type="submit" className="w-full" disabled={loading}>
              {loading ? "Mengirim..." : "Kirim Laporan"}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
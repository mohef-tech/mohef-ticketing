"use client";

import { useState } from "react";
import { supabase } from "@/lib/supabase";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Eye, EyeOff } from "lucide-react";

export default function HalamanLogin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [isRegister, setIsRegister] = useState(false); 
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);

  const handleAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    if (isRegister) {
      // Logika Mendaftar Akun Baru
      const { error } = await supabase.auth.signUp({ email, password });
      
      if (error) {
        alert("Gagal mendaftar: " + error.message);
      } else {
        alert("Akun berhasil dibuat! Silakan klik tombol Login.");
        setIsRegister(false); // Kembalikan tampilan ke mode Login
        setPassword(""); // Kosongkan password demi keamanan
      }
    } else {
      // Logika Login
      const { error } = await supabase.auth.signInWithPassword({ email, password });
      
      if (error) {
        alert("Gagal login: Email atau password salah.");
      } else {
        alert("Login berhasil!");
        router.push("/"); // Otomatis pindah ke halaman form pelaporan
      }
    }
    
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <Card className="w-full max-w-sm shadow-lg">
        <CardHeader>
          <CardTitle className="text-2xl text-center">
            {isRegister ? "Daftar Akun" : "Login SSO Internal"}
          </CardTitle>
          <CardDescription className="text-center">
            Gunakan email perusahaan Anda
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleAuth} className="space-y-4">
            
            <div className="space-y-2">
              <label className="text-sm font-medium">Email</label>
              <Input 
                type="email" 
                placeholder="nama@perusahaan.com" 
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            {/* Bagian Password yang Baru */}
            <div className="space-y-2">
              <label className="text-sm font-medium">Password</label>
              <div className="relative">
                <Input 
                  type={showPassword ? "text" : "password"} 
                  placeholder="Minimal 6 karakter" 
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="pr-10" // Memberi ruang agar teks tidak tertimpa ikon
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700"
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            <Button type="submit" className="w-full" disabled={loading}>
              {loading ? "Memproses..." : (isRegister ? "Buat Akun" : "Masuk")}
            </Button>
            
          </form>

          {/* Tombol Toggle antara Login dan Register */}
          <div className="mt-4 text-center text-sm">
            <button 
              type="button" 
              onClick={() => setIsRegister(!isRegister)}
              className="text-blue-600 hover:underline"
            >
              {isRegister 
                ? "Sudah punya akun? Login di sini" 
                : "Belum punya akun? Daftar di sini"}
            </button>
          </div>

        </CardContent>
      </Card>
    </div>
  );
}
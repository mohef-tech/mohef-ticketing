"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ArrowLeft, UserPlus } from "lucide-react";
import { Badge } from "@/components/ui/badge";

type Profile = {
  id: string;
  email: string;
  role: string;
};

export default function UserManagement() {
  const [users, setUsers] = useState<Profile[]>([]);
  const [loading, setLoading] = useState(true);
  const [isAuthorized, setIsAuthorized] = useState(false);
  
  // State untuk form
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("karyawan");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const router = useRouter();

  const fetchUsers = async () => {
    setLoading(true);
    const { data, error } = await supabase.from("profiles").select("*").order("email", { ascending: true });
    if (!error && data) {
      setUsers(data);
    }
    setLoading(false);
  };

  useEffect(() => {
    const checkAuth = async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return router.push("/login");

      const { data: profile } = await supabase.from("profiles").select("role").eq("id", user.id).single();
      if (profile?.role !== "it") {
        alert("Akses Ditolak!");
        return router.push("/");
      }

      setIsAuthorized(true);
      fetchUsers();
    };

    checkAuth();
  }, [router]);

  const handleCreateUser = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Menembak API Jalur Belakang yang kita buat tadi
    const res = await fetch("/api/create-user", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password, role }),
    });

    const data = await res.json();

    if (res.ok) {
      alert("Akun berhasil dibuat!");
      setEmail("");
      setPassword("");
      setRole("karyawan");
      fetchUsers(); // Refresh tabel setelah berhasil
    } else {
      alert("Gagal membuat akun: " + data.error);
    }

    setIsSubmitting(false);
  };

  if (!isAuthorized) return <div className="min-h-screen bg-gray-50 flex items-center justify-center">Memverifikasi akses...</div>;

  return (
    <div className="min-h-screen bg-gray-50 p-6 md:p-8">
      <div className="max-w-[1200px] mx-auto space-y-6">
        
        {/* Header Navigasi */}
        <div className="flex items-center gap-4">
          <Button variant="outline" size="icon" onClick={() => router.push("/dashboard")}>
            <ArrowLeft size={18} />
          </Button>
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Manajemen Pengguna</h1>
            <p className="text-sm text-gray-500">Panel khusus Tim IT untuk mengelola akses aplikasi</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          {/* Kolom Kiri: Form Pembuatan Akun */}
          <div className="md:col-span-1">
            <Card className="shadow-sm">
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <UserPlus size={20} /> Buat Akun Baru
                </CardTitle>
                <CardDescription>Password default akan dienkripsi oleh sistem.</CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleCreateUser} className="space-y-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Email Perusahaan</label>
                    <Input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="nama@mohef.co.id" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Password Default</label>
                    <Input type="text" required value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Contoh: mohef123" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Hak Akses (Role)</label>
                    <Select value={role} onValueChange={(value) => setRole(value)}>
                      <SelectTrigger>
                        <SelectValue placeholder="Pilih Role" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="karyawan">Karyawan (Pelapor)</SelectItem>
                        <SelectItem value="it">Tim IT (Admin)</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <Button type="submit" className="w-full" disabled={isSubmitting}>
                    {isSubmitting ? "Memproses..." : "Tambahkan Akun"}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>

          {/* Kolom Kanan: Tabel Daftar Akun */}
          <div className="md:col-span-2">
            <Card className="shadow-sm">
              <CardHeader>
                <CardTitle className="text-lg">Daftar Pengguna Terdaftar</CardTitle>
              </CardHeader>
              <CardContent>
                {loading ? (
                  <p className="text-center text-gray-500 py-4">Memuat data...</p>
                ) : (
                  <div className="border rounded-md">
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Email</TableHead>
                          <TableHead>Role</TableHead>
                          <TableHead>ID Profil</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {users.map((u) => (
                          <TableRow key={u.id}>
                            <TableCell className="font-medium">{u.email}</TableCell>
                            <TableCell>
                              {u.role === "it" ? (
                                <Badge className="bg-blue-600 hover:bg-blue-700">Tim IT</Badge>
                              ) : (
                                <Badge variant="secondary">Karyawan</Badge>
                              )}
                            </TableCell>
                            <TableCell className="text-xs text-gray-400 font-mono truncate max-w-[150px]">{u.id}</TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

        </div>
      </div>
    </div>
  );
}
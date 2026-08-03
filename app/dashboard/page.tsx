"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import { Bell } from "lucide-react"; // Ikon lonceng untuk notifikasi
import { Table, TableBody, TableCaption, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useRouter } from "next/navigation";

// Tipe data Tiket sesuai skema database kita
type Ticket = {
  id: string;
  created_at: string;
  kategori: string;
  deskripsi: string;
  lokasi: string;
  status: string;
};

export default function DashboardIT() {
  const [tickets, setTickets] = useState<Ticket[]>([]);
  const [loading, setLoading] = useState(true);
  const [isAuthorized, setIsAuthorized] = useState(false); // State baru untuk satpam
  const router = useRouter();

  useEffect(() => {
    const checkAuthAndFetchTickets = async () => {
      setLoading(true);

      // 1. Cek apakah ada yang sedang login?
      const { data: { user } } = await supabase.auth.getUser();
      
      if (!user) {
        // Kalau tidak ada yang login, tendang ke halaman login
        router.push("/login"); 
        return;
      }

      // 2. Cek apakah yang login punya jabatan "it" di tabel profiles?
      const { data: profile } = await supabase
        .from("profiles")
        .select("role")
        .eq("id", user.id)
        .single();

      if (profile?.role !== "it") {
        // Kalau bukan IT, larang masuk dan tendang ke halaman depan
        alert("Akses Ditolak: Halaman ini khusus Tim IT.");
        router.push("/"); 
        return;
      }

      // 3. Jika lolos sensor (User adalah IT), izinkan masuk dan ambil data tiket
      setIsAuthorized(true);

      const { data, error } = await supabase
        .from("tickets")
        .select("*")
        .order("created_at", { ascending: false });

      if (!error && data) {
        setTickets(data);
      }
      
      setLoading(false);
    };

    checkAuthAndFetchTickets();
  }, [router]);

  // Layar loading sementara saat satpam sedang mengecek KTP
  if (!isAuthorized) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center">
        <p className="text-gray-500 animate-pulse">Memverifikasi akses keamanan...</p>
      </div>
    );
  }

  // Fungsi untuk memberikan warna berbeda pada badge status
  const getStatusBadge = (status: string) => {
    switch (status.toLowerCase()) {
      case "open":
        return <Badge variant="destructive">Open</Badge>; // Merah
      case "in progress":
        return <Badge className="bg-yellow-500 hover:bg-yellow-600 text-black">In Progress</Badge>; // Kuning
      case "resolved":
        return <Badge className="bg-green-600 hover:bg-green-700">Resolved</Badge>; // Hijau
      default:
        return <Badge variant="secondary">{status}</Badge>;
    }
  };

  // Fungsi mengubah timestamp menjadi format waktu yang rapi (WIB)
  const formatTanggal = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("id-ID", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    }) + " WIB";
  };

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col">
      {/* HEADER SIMPEL */}
      <header className="bg-white shadow-sm sticky top-0 z-10 border-b">
        <div className="max-w-[1600px] mx-auto px-6 py-4 flex items-center justify-between">
          <h1 className="text-2xl font-bold text-gray-900">Dashboard IT - Mohef Ticketing</h1>
          <div className="relative cursor-pointer hover:text-blue-600">
            <Bell size={24} />
            {/* Lencana angka (sementara kita hardcode '2') */}
            <span className="absolute -top-2 -right-2 bg-red-600 text-white text-[10px] font-bold rounded-full w-5 h-5 flex items-center justify-center">
              2
            </span>
          </div>
        </div>
      </header>

      {/* KONTEN UTAMA */}
      <main className="flex-1 max-w-[1600px] w-full mx-auto p-6 md:p-8">
        <Card className="shadow-lg border-none">
          <CardHeader>
            <CardTitle>Daftar Laporan Tiket Masuk</CardTitle>
          </CardHeader>
          <CardContent>
            {loading ? (
              <div className="text-center py-10 text-gray-500">Memuat data tiket...</div>
            ) : tickets.length === 0 ? (
              <div className="text-center py-10 text-gray-500">Belum ada tiket yang dilaporkan.</div>
            ) : (
              <div className="border rounded-md">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead className="w-[180px]">Waktu Lapor</TableHead>
                      <TableHead className="w-[150px]">Kategori</TableHead>
                      <TableHead>Deskripsi Masalah</TableHead>
                      <TableHead className="w-[180px]">Lokasi/Meja</TableHead>
                      <TableHead className="w-[120px] text-center">Status</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {tickets.map((ticket) => (
                      <TableRow key={ticket.id} className="hover:bg-gray-50 cursor-pointer">
                        <TableCell className="font-mono text-xs text-gray-600">
                          {formatTanggal(ticket.created_at)}
                        </TableCell>
                        <TableCell className="font-medium">{ticket.kategori}</TableCell>
                        <TableCell className="max-w-md truncate" title={ticket.deskripsi}>
                          {ticket.deskripsi}
                        </TableCell>
                        <TableCell>{ticket.lokasi}</TableCell>
                        <TableCell className="text-center">
                          {getStatusBadge(ticket.status)}
                        </TableCell>
                      </TableRow>
                    ))
                  }
                  </TableBody>
                </Table>
              </div>
            )}
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
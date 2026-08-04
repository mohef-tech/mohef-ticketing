"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { Bell, LogOut } from "lucide-react";
import Link from "next/link";
import { toast } from "sonner";

type Ticket = {
  id: number;
  kategori: string;
  deskripsi: string;
  lokasi: string;
  status: string;
  created_at: string;
  remote_id: string;
  pelapor_email?: string;
};

export default function DashboardIT() {
  const [tickets, setTickets] = useState<Ticket[]>([]);
  const [loading, setLoading] = useState(true);
  const [isAuthorized, setIsAuthorized] = useState(false);
  const [unreadCount, setUnreadCount] = useState(0);
  
  const router = useRouter();

  useEffect(() => {
    const checkAuthAndFetchTickets = async () => {
      setLoading(true);
      const { data: { user } } = await supabase.auth.getUser();
      
      if (!user) {
        router.push("/login");
        return;
      }

      const { data: profile } = await supabase
        .from("profiles")
        .select("role")
        .eq("id", user.id)
        .single();

      if (profile?.role !== "it") {
        router.push("/");
        return;
      }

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

    const ticketSubscription = supabase
      .channel('custom-all-channel')
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'tickets' },
        (payload) => {
          if (payload.eventType === 'INSERT') {
            const newTicket = payload.new as Ticket;
            setTickets((prev) => [newTicket, ...prev]);
            setUnreadCount((prev) => prev + 1);
            toast.info("Ada tiket laporan baru masuk!");
          }
          if (payload.eventType === 'UPDATE') {
            const updatedTicket = payload.new as Ticket;
            setTickets((prev) => 
              prev.map((t) => t.id === updatedTicket.id ? updatedTicket : t)
            );
          }
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(ticketSubscription);
    };
  }, [router]);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    router.push("/login");
  };

  const updateTicketStatus = async (id: number, newStatus: string) => {
    const { error } = await supabase
      .from("tickets")
      .update({ status: newStatus })
      .eq("id", id);
      
    if (!error) {
      toast.success("Status tiket berhasil diubah");
    } else {
      toast.error("Gagal mengubah status");
    }
  };

  if (!isAuthorized || loading) return <p className="p-8 text-center text-gray-500 animate-pulse">Memuat Dashboard IT...</p>;

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-6xl mx-auto space-y-6">
        
        <header className="flex justify-between items-center bg-white p-4 rounded-xl shadow-sm border border-gray-100">
          <h1 className="text-2xl font-bold text-gray-800">Dashboard IT - Mohef Ticketing</h1>
          <div className="flex items-center gap-6">
            <Link href="/users">
              <span className="text-sm font-semibold text-blue-600 hover:underline cursor-pointer">Kelola User</span>
            </Link>
            
            <div className="relative cursor-pointer hover:text-blue-600" onClick={() => setUnreadCount(0)}>
              <Bell size={24} />
              {unreadCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-red-600 text-white text-[10px] font-bold rounded-full w-5 h-5 flex items-center justify-center animate-bounce">
                  {unreadCount}
                </span>
              )}
            </div>

            <Button variant="ghost" size="icon" onClick={handleLogout} className="text-red-500 hover:text-red-600 hover:bg-red-50">
              <LogOut size={20} />
            </Button>
          </div>
        </header>

        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <h2 className="text-lg font-semibold mb-4 text-gray-700">Daftar Laporan Tiket Masuk</h2>
          
          <div className="rounded-md border">
            <Table>
              <TableHeader className="bg-gray-50">
                <TableRow>
                  <TableHead className="w-[100px]">Waktu</TableHead>
                  <TableHead>Kategori</TableHead>
                  <TableHead className="w-[400px]">Deskripsi Masalah</TableHead>
                  <TableHead>Pelapor</TableHead>
                  <TableHead className="text-center">Aksi / Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {tickets.map((ticket) => (
                  <TableRow key={ticket.id}>
                    <TableCell className="text-xs text-gray-500 font-medium">
                      {new Date(ticket.created_at).toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' })} WIB
                    </TableCell>
                    <TableCell className="font-semibold">{ticket.kategori}</TableCell>
                    <TableCell>
                      <p className="text-sm text-gray-700">{ticket.deskripsi}</p>
                      {ticket.remote_id && (
                        <span className="inline-flex items-center mt-2 px-2 py-1 rounded bg-blue-50 text-blue-700 text-xs font-semibold">
                          ID Remote: {ticket.remote_id}
                        </span>
                      )}
                    </TableCell>
                    
                    <TableCell>
                      <div className="font-medium text-blue-600">
                        {ticket.pelapor_email || ticket.lokasi}
                      </div>
                    </TableCell>

                    <TableCell className="text-center">
                      <Select 
                        value={ticket.status} 
                        onValueChange={(value) => { updateTicketStatus(ticket.id, value); }}
                      >
                        <SelectTrigger 
                          className={`w-[130px] h-8 text-xs font-semibold mx-auto ${
                            ticket.status === "Open" 
                              ? "bg-red-100 text-red-700 border-red-200" 
                              : ticket.status === "In Progress"
                              ? "bg-yellow-100 text-yellow-800 border-yellow-200"
                              : "bg-green-100 text-green-700 border-green-200"
                          }`}
                        >
                          <SelectValue placeholder="Status" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="Open">Open</SelectItem>
                          <SelectItem value="In Progress">In Progress</SelectItem>
                          <SelectItem value="Resolved">Resolved</SelectItem>
                        </SelectContent>
                      </Select>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </div>
      </div>
    </div>
  );
}
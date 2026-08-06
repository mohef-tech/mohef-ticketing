"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { toast } from "sonner";
import AppShell from "@/components/layout/app-shell";
import { StatusSelect } from "@/components/shared/status-select";
import { StatCard } from "@/components/shared/stat-card";
import {
  Ticket,
  Clock,
  CheckCircle2,
  AlertTriangle,
  Monitor,
  Search,
  Filter,
} from "lucide-react";
import { CategoryBadge } from "@/components/shared/category-badge";
import { Inbox } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";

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

  // State untuk Search dan Filter
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedStatus, setSelectedStatus] = useState("all");

  const router = useRouter();

  useEffect(() => {
    const checkAuthAndFetchTickets = async () => {
      setLoading(true);
      const {
        data: { user },
      } = await supabase.auth.getUser();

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
      .channel("custom-all-channel")
      .on(
        "postgres_changes",
        { event: "*", schema: "public", table: "tickets" },
        (payload) => {
          if (payload.eventType === "INSERT") {
            const newTicket = payload.new as Ticket;
            setTickets((prev) => [newTicket, ...prev]);
            setUnreadCount((prev) => prev + 1);
            toast.info("Ada tiket laporan baru masuk!");
          }
          if (payload.eventType === "UPDATE") {
            const updatedTicket = payload.new as Ticket;
            setTickets((prev) =>
              prev.map((t) => (t.id === updatedTicket.id ? updatedTicket : t)),
            );
          }
        },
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
    setTickets((prevTickets) =>
      prevTickets.map((ticket) =>
        ticket.id === id ? { ...ticket, status: newStatus } : ticket,
      ),
    );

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

  if (!isAuthorized || loading) {
    return (
      <AppShell>
        <div className="space-y-6 p-8">
          <Skeleton className="h-10 w-64" />

          <div className="grid grid-cols-4 gap-4">
            {[...Array(4)].map((_, i) => (
              <Skeleton key={i} className="h-32 rounded-xl" />
            ))}
          </div>

          <Skeleton className="h-[500px] rounded-xl" />
        </div>
      </AppShell>
    );
  }

  // Statistik tetap dihitung dari total tiket awal
  const totalTickets = tickets.length;
  const openTickets = tickets.filter((t) => t.status === "Open").length;
  const inProgressTickets = tickets.filter(
    (t) => t.status === "In Progress",
  ).length;
  const resolvedTickets = tickets.filter((t) => t.status === "Resolved").length;

  // Logika Filter Client-Side (Cari berdasarkan deskripsi, kategori, pelapor, atau remote ID)
  const filteredTickets = tickets.filter((ticket) => {
    const query = searchQuery.toLowerCase();
    const matchesSearch =
      ticket.deskripsi?.toLowerCase().includes(query) ||
      ticket.kategori?.toLowerCase().includes(query) ||
      ticket.pelapor_email?.toLowerCase().includes(query) ||
      ticket.lokasi?.toLowerCase().includes(query) ||
      ticket.remote_id?.toLowerCase().includes(query) ||
      ticket.status?.toLowerCase().includes(query); // <-- Tambahkan ini agar status bisa dicari lewat search bar

    const matchesStatus =
      selectedStatus === "all" || ticket.status === selectedStatus;

    return matchesSearch && matchesStatus;
  });

  return (
    <AppShell unreadCount={unreadCount} onLogout={handleLogout}>
      <div className="p-6 md:p-8 space-y-6 max-w-7xl mx-auto">
        {/* Page Header */}
        <div>
          <h1 className="text-2xl md:text-3xl font-bold tracking-tight">
            Dashboard IT
          </h1>
          <p className="text-muted-foreground text-sm mt-1">
            Selamat datang kembali. Berikut ringkasan tiket hari ini.
          </p>
        </div>

        {/* Indikator Kesehatan / Stat Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard
            title="Total Tiket"
            value={totalTickets}
            description="Semua tiket tercatat"
            icon={Ticket}
          />
          <StatCard
            title="Tiket Baru (Open)"
            value={openTickets}
            description="Membutuhkan respon"
            icon={AlertTriangle}
            iconClassName="text-rose-600 bg-rose-50 dark:bg-rose-950/40"
          />
          <StatCard
            title="Sedang Diproses"
            value={inProgressTickets}
            description="Penanganan teknisi"
            icon={Clock}
            iconClassName="text-amber-600 bg-amber-50 dark:bg-amber-950/40"
          />
          <StatCard
            title="Selesai (Resolved)"
            value={resolvedTickets}
            description="Tiket terselesaikan"
            icon={CheckCircle2}
            iconClassName="text-emerald-600 bg-emerald-50 dark:bg-emerald-950/40"
          />
        </div>

        {/* Modern Table Container */}
        <Card className="shadow-sm border-border/60">
          <CardHeader className="pb-3 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <CardTitle className="text-base font-semibold">
              Daftar Laporan Tiket Masuk
            </CardTitle>

            {/* Control Area: Search & Status Filter */}
            <div className="flex flex-col sm:flex-row items-center gap-2">
              <div className="relative w-full sm:w-64">
                <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input
                  type="search"
                  placeholder="Cari tiket, pelapor..."
                  className="pl-8 h-9 text-xs"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>

              <Select value={selectedStatus} onValueChange={setSelectedStatus}>
                <SelectTrigger className="w-full sm:w-[140px] h-9 text-xs">
                  <div className="flex items-center gap-1.5">
                    <Filter className="w-3.5 h-3.5 text-muted-foreground" />
                    <SelectValue placeholder="Semua Status" />
                  </div>
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Semua Status</SelectItem>
                  <SelectItem value="Open">Open</SelectItem>
                  <SelectItem value="In Progress">In Progress</SelectItem>
                  <SelectItem value="Resolved">Resolved</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardHeader>

          <CardContent className="p-0">
            <Table>
              <TableHeader className="bg-slate-50">
                <TableRow>
                  <TableHead className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Waktu
                  </TableHead>
                  <TableHead className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Kategori
                  </TableHead>
                  <TableHead className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Deskripsi Masalah
                  </TableHead>
                  <TableHead className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Pelapor
                  </TableHead>
                  <TableHead className="text-center text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Aksi / Status
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredTickets.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={5} className="h-[320px]">
                      <div className="flex flex-col items-center justify-center gap-4">
                        <div className="flex h-16 w-16 items-center justify-center rounded-full bg-slate-100">
                          <Inbox className="h-8 w-8 text-slate-400" />
                        </div>

                        <div className="text-center">
                          <h3 className="font-semibold text-slate-700">
                            Tidak ada tiket ditemukan
                          </h3>

                          <p className="mt-1 text-sm text-slate-500">
                            Coba ubah kata kunci pencarian atau filter status.
                          </p>
                        </div>
                      </div>
                    </TableCell>
                  </TableRow>
                ) : (
                  filteredTickets.map((ticket) => (
                    <TableRow
                      key={ticket.id}
                      className="transition-all duration-200 hover:bg-slate-50"
                    >
                      <TableCell className="py-5">
                        <div className="flex flex-col">
                          <span className="font-semibold text-slate-700">
                            {new Date(ticket.created_at).toLocaleTimeString(
                              "id-ID",
                              {
                                hour: "2-digit",
                                minute: "2-digit",
                              },
                            )}
                          </span>

                          <span className="text-xs text-muted-foreground">
                            WIB
                          </span>
                        </div>
                      </TableCell>

                      <TableCell>
                        <CategoryBadge category={ticket.kategori} />
                      </TableCell>

                      <TableCell className="py-5">
                        <div className="space-y-2">
                          <p className="font-medium leading-6 text-slate-800">
                            {ticket.deskripsi}
                          </p>

                          {ticket.remote_id && (
                            <Badge
                              variant="secondary"
                              className="w-fit gap-1 text-[11px]"
                            >
                              <Monitor className="w-3 h-3" />
                              {ticket.remote_id}
                            </Badge>
                          )}
                        </div>
                      </TableCell>

                      <TableCell className="py-5">
                        <div className="flex flex-col">
                          <span className="font-medium text-slate-800">
                            {ticket.pelapor_email || ticket.lokasi}
                          </span>

                          <span className="text-xs text-muted-foreground">
                            Pelapor
                          </span>
                        </div>
                      </TableCell>

                      <TableCell className="text-center">
                        <StatusSelect
                          value={ticket.status}
                          onValueChange={(value) =>
                            updateTicketStatus(ticket.id, value)
                          }
                        />
                      </TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </AppShell>
  );
}

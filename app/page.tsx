"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import { BadgeHelp, Headset, Info, LogOut, Monitor, Send } from "lucide-react";

import { CategorySelector } from "@/components/shared/category-selector";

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
        const {
          data: { user },
          error: authError,
        } = await supabase.auth.getUser();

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
        description: "Tim IT akan segera memproses laporan Anda.",
      });

      setFormData({
        kategori: "PC/Laptop",
        deskripsi: "",
        remote_id: "",
      });
    }

    setLoading(false);
  };

  if (isChecking) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-50 px-6">
        <div className="flex flex-col items-center gap-4 text-center">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-100">
            <Headset className="h-7 w-7 animate-pulse text-blue-600" />
          </div>

          <div>
            <p className="font-semibold text-slate-800">
              Memverifikasi sesi pengguna
            </p>

            <p className="mt-1 text-sm text-slate-500">
              Mohon tunggu sebentar...
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 px-4 py-6 sm:px-6 sm:py-10">
      <div className="mx-auto w-full max-w-2xl">
        {/* Top Bar */}
        <div className="mb-6 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600">
              <Headset className="h-5 w-5 text-white" />
            </div>

            <div>
              <p className="font-bold text-slate-900">Mohef Ticketing</p>

              <p className="text-xs text-slate-500">Internal IT Helpdesk</p>
            </div>
          </div>

          <Button
            variant="outline"
            size="sm"
            onClick={handleLogout}
            className="border-red-200 text-red-600 hover:bg-red-50 hover:text-red-700"
          >
            <LogOut className="mr-2 h-4 w-4" />
            Keluar
          </Button>
        </div>

        {/* Main Card */}
        <Card className="overflow-hidden rounded-3xl border-0 shadow-xl shadow-slate-200/60">
          {/* Header */}
          <CardHeader className="space-y-6 px-6 pb-6 pt-8 sm:px-8 sm:pt-10">
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-100">
              <Headset className="h-8 w-8 text-blue-600" />
            </div>

            <div>
              <CardTitle className="text-3xl font-bold tracking-tight text-slate-900">
                Laporkan Kendala IT
              </CardTitle>

              <CardDescription className="mt-2 text-base leading-6">
                Sampaikan kendala yang Anda alami dan tim IT akan segera
                membantu.
              </CardDescription>
            </div>

            {/* User Info */}
            <div className="rounded-2xl border border-blue-100 bg-blue-50/70 p-4">
              <p className="text-xs font-medium uppercase tracking-wide text-blue-600">
                Login sebagai
              </p>

              <p className="mt-1 truncate text-sm font-semibold text-slate-800">
                {userEmail}
              </p>
            </div>
          </CardHeader>

          <CardContent className="px-6 pb-8 sm:px-8">
            <form onSubmit={handleSubmit} className="space-y-7">
              {/* Category */}
              <div className="space-y-3">
                <div>
                  <label className="text-sm font-semibold text-slate-900">
                    Apa kendala yang Anda alami?
                  </label>

                  <p className="mt-1 text-sm text-slate-500">
                    Pilih kategori yang paling sesuai.
                  </p>
                </div>

                <CategorySelector
                  value={formData.kategori}
                  onChange={(value) =>
                    setFormData({
                      ...formData,
                      kategori: value,
                    })
                  }
                />
              </div>

              {/* Remote Access */}
              <div className="space-y-3">
                <div>
                  <label className="text-sm font-semibold text-slate-900">
                    ID Remote Access
                    <span className="ml-2 text-xs font-normal text-slate-400">
                      Opsional
                    </span>
                  </label>

                  <p className="mt-1 text-sm text-slate-500">
                    Jika menggunakan AnyDesk atau UltraViewer, masukkan ID
                    perangkat Anda.
                  </p>
                </div>

                <Input
                  placeholder="Contoh: 123 456 789"
                  value={formData.remote_id}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      remote_id: e.target.value,
                    })
                  }
                  className="h-11 rounded-xl border-slate-200 bg-slate-50/50 focus-visible:ring-blue-500"
                />
              </div>

              {/* Detail Masalah */}
              <div className="space-y-3">
                <div>
                  <label className="text-sm font-semibold text-slate-900">
                    Jelaskan kendala Anda
                    <span className="ml-1 text-red-500">*</span>
                  </label>

                  <p className="mt-1 text-sm text-slate-500">
                    Ceritakan masalah yang terjadi agar tim IT dapat membantu
                    lebih cepat.
                  </p>
                </div>

                <Textarea
                  placeholder="Contoh: Komputer tidak bisa menyala sejak pagi..."
                  rows={5}
                  required
                  value={formData.deskripsi}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      deskripsi: e.target.value,
                    })
                  }
                  className="resize-none rounded-xl border-slate-200 bg-slate-50/50 focus-visible:ring-blue-500"
                />
              </div>

              {/* Informasi */}
              <div className="flex gap-3 rounded-xl border border-blue-100 bg-blue-50/60 p-4">
                <Info className="mt-0.5 h-5 w-5 shrink-0 text-blue-600" />

                <div className="text-sm">
                  <p className="font-semibold text-blue-900">
                    Tips agar laporan cepat ditangani
                  </p>

                  <p className="mt-1 leading-relaxed text-blue-700">
                    Jelaskan kondisi atau pesan error yang muncul secara singkat
                    dan jelas. Jika memungkinkan, sertakan ID remote agar tim IT
                    dapat membantu secara langsung.
                  </p>
                </div>
              </div>

              {/* Submit */}
              <Button
                type="submit"
                disabled={loading}
                className="h-12 w-full rounded-xl bg-blue-600 text-base font-semibold text-white shadow-sm transition-all hover:bg-blue-700 hover:shadow-md disabled:cursor-not-allowed disabled:opacity-60"
              >
                {loading ? (
                  "Mengirim laporan..."
                ) : (
                  <>
                    <Send className="mr-2 h-4 w-4" />
                    Kirim Laporan
                  </>
                )}
              </Button>

              <p className="text-center text-xs text-slate-400">
                Laporan akan langsung diteruskan ke tim IT.
              </p>

              <p className="text-center text-xs text-slate-400">
                Tim IT akan menerima laporan Anda dan segera menindaklanjutinya.
              </p>
            </form>
          </CardContent>
        </Card>

        {/* Footer */}
        <p className="mt-6 text-center text-xs text-slate-400">
          © 2026 Mohef Ticketing · Internal IT Helpdesk
        </p>
      </div>
    </div>
  );
}

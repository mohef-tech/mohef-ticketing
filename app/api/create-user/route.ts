import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

// Kita gunakan Service Role Key agar bisa bypass keamanan dan bikin akun tanpa autologin
const supabaseAdmin = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
);

export async function POST(request: Request) {
  try {
    const { email, password, role } = await request.json();

    // 1. Buat akun di sistem autentikasi (auth.users)
    const { data: authData, error: authError } = await supabaseAdmin.auth.admin.createUser({
      email: email,
      password: password,
      email_confirm: true, // Otomatis terkonfirmasi
    });

    if (authError) throw authError;

    // 2. Catat identitas jabatannya di tabel profiles (public.profiles)
    const { error: profileError } = await supabaseAdmin.from("profiles").insert([
      {
        id: authData.user.id,
        email: email,
        role: role || "karyawan",
      },
    ]);

    if (profileError) throw profileError;

    return NextResponse.json({ success: true, message: "Akun berhasil dibuat!" });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 400 });
  }
}
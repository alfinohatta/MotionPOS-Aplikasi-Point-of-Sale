'use server';

import { createClient } from '@/lib/supabase/server';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';

export async function handleSignUp(formData: FormData) {
  const supabase = createClient();
  const email = formData.get('email') as string;
  const password = formData.get('password') as string;
  const fullName = formData.get('fullName') as string;
  const role = formData.get('role') as string;

  // 1. Buat pengguna di sistem Supabase Auth.
  const { data: authData, error: authError } = await supabase.auth.signUp({
    email,
    password,
    options: {
      email_confirm: true, // Anggap email sudah terkonfirmasi untuk pengembangan
    },
  });

  if (authError || !authData.user) {
    console.error('Sign up error:', authError?.message);
    const errorMessage = authError?.message.includes('rate limit')
      ? 'Terlalu banyak permintaan. Silakan coba lagi nanti.'
      : authError?.message.includes('already registered')
      ? 'Pengguna dengan email ini sudah terdaftar.'
      : 'Gagal mendaftarkan pengguna: ' + (authError?.message || 'Terjadi kesalahan tidak dikenal.');
    return { error: { message: errorMessage } };
  }

  // 2. Simpan informasi profil tambahan ke tabel public.users kustom Anda.
  // PENTING: Kita tidak memasukkan user_id karena tipe datanya tidak cocok.
  // Kita akan mengandalkan email sebagai kunci untuk menghubungkan jika diperlukan.
  const { error: profileError } = await supabase
    .from('users')
    .insert([{ full_name: fullName, email: email, role: role }]);

  if (profileError) {
    console.error('Error creating user profile:', profileError.message);
    // Jika profil gagal dibuat, kita harus menghapus pengguna auth yang baru dibuat untuk konsistensi.
    await supabase.auth.admin.deleteUser(authData.user.id);
    return { error: { message: 'Gagal menyimpan profil pengguna: ' + profileError.message } };
  }

  // 3. Langsung lakukan sign in untuk membuat sesi.
  const { error: signInError } = await supabase.auth.signInWithPassword({
    email,
    password,
  });

  if (signInError) {
    console.error('Sign in after sign up error:', signInError.message);
    // Jika sign-in otomatis gagal, arahkan ke halaman login sebagai fallback.
    redirect('/login?message=Registrasi berhasil. Silakan login.');
  }

  // 4. Revalidasi path dan arahkan ke dashboard.
  revalidatePath('/', 'layout');
  redirect('/dashboard');
}

export async function handleSignIn(formData: FormData) {
  const supabase = createClient();
  const email = formData.get('email') as string;
  const password = formData.get('password') as string;

  const { error } = await supabase.auth.signInWithPassword({
    email,
    password,
  });

  if (error) {
    console.error('Sign in error:', error.message);
    // Memberikan pesan error yang lebih spesifik
    if (error.message.includes('Invalid login credentials')) {
        return { error: { message: 'Email atau password yang Anda masukkan salah.' } };
    }
    // Untuk semua error lain, tampilkan pesan aslinya
    return { error: { message: `Gagal login: ${error.message}` } };
  }

  revalidatePath('/', 'layout');
  redirect('/dashboard');
}


export async function handleSignOut() {
  const supabase = createClient();
  await supabase.auth.signOut();
  redirect('/');
}

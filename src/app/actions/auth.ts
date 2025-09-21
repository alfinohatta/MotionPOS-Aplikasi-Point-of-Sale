'use server';

import { createClient } from '@/lib/supabase/server';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';

export async function handleSignUp(formData: FormData) {
  const supabase = createClient();
  const email = formData.get('email') as string;
  const password = formData.get('password') as string;
  const fullName = formData.get('fullName') as string; // Ambil full_name
  const role = formData.get('role') as string; // Ambil role

  // 1. Buat pengguna di sistem Supabase Auth. Ini adalah sumber kebenaran untuk autentikasi.
  const { data: authData, error: authError } = await supabase.auth.signUp({
    email,
    password,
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
  // Kolom 'user_id' akan otomatis terisi oleh database.
  // Kita tidak menyimpan password_hash karena autentikasi ditangani oleh Supabase.
  const { error: profileError } = await supabase
    .from('users')
    .insert([
      { full_name: fullName, email: email, role: role }
    ]);

  if (profileError) {
      console.error('Error creating user profile:', profileError.message);
      // Meskipun profil gagal dibuat, pengguna sudah terdaftar di Auth.
      // Kita bisa mencoba menghapusnya atau membiarkannya untuk diperbaiki manual.
      // Untuk sekarang, kita kembalikan error.
      return { error: { message: 'Gagal menyimpan profil pengguna: ' + profileError.message }};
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

  // Gunakan Supabase Auth untuk memverifikasi kredensial.
  // Ini aman dan merupakan cara standar.
  const { error } = await supabase.auth.signInWithPassword({
    email,
    password,
  });

  if (error) {
    console.error('Sign in error:', error.message);
    // Memberikan pesan error yang lebih umum untuk keamanan.
    return { error: { message: 'Email atau password yang Anda masukkan salah.' } };
  }

  // Jika berhasil, revalidasi path dan arahkan ke dashboard.
  revalidatePath('/', 'layout');
  redirect('/dashboard');
}


export async function handleSignOut() {
  const supabase = createClient();
  await supabase.auth.signOut();
  redirect('/');
}

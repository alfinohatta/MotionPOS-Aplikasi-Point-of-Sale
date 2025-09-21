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
  // Opsi `email_confirm: true` secara efektif melewati kebutuhan untuk verifikasi email,
  // sehingga pengguna bisa langsung login. Ini sangat berguna untuk pengembangan.
  const { data: authData, error: authError } = await supabase.auth.signUp({
    email,
    password,
    options: {
      data: {
        full_name: fullName,
        role: role,
      },
      // This is the key fix: It marks the email as confirmed, so we can sign in immediately.
      email_confirm: true,
    }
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
  // PENTING: Gunakan user_id dari authData.user.id untuk menghubungkan kedua tabel.
  const { error: profileError } = await supabase
    .from('users')
    .insert([
      { full_name: fullName, email: email, role: role, user_id: authData.user.id }
    ]);

  if (profileError) {
      console.error('Error creating user profile:', profileError.message);
      // Walaupun profil gagal dibuat, pengguna sudah terdaftar di Auth.
      // Kita bisa mencoba menghapusnya atau membiarkannya untuk diperbaiki manual.
      // Untuk sekarang, kita kembalikan error.
      // Kita juga harus menghapus pengguna auth yang baru dibuat untuk konsistensi.
      await supabase.auth.admin.deleteUser(authData.user.id);
      return { error: { message: 'Gagal menyimpan profil pengguna: ' + profileError.message }};
  }

  // 3. Langsung lakukan sign in untuk membuat sesi.
  // Ini seharusnya berhasil sekarang karena email sudah dianggap terkonfirmasi.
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
    return { error: { message: 'Email atau password yang Anda masukkan salah.' } };
  }

  revalidatePath('/', 'layout');
  redirect('/dashboard');
}


export async function handleSignOut() {
  const supabase = createClient();
  await supabase.auth.signOut();
  redirect('/');
}

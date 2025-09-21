'use server';

import { redirect } from 'next/navigation';
import { revalidatePath } from 'next/cache';

// Kredensial dummy
const DUMMY_EMAIL = 'test@test.com';
const DUMMY_PASSWORD = 'password';

export async function handleSignUp(formData: FormData) {
  // Fungsi sign up dinonaktifkan untuk sementara
  console.log("Sign up functionality is disabled in dummy mode.");
  return { error: { message: "Pendaftaran dinonaktifkan sementara." } };
}

export async function handleSignIn(formData: FormData) {
  const email = formData.get('email') as string;
  const password = formData.get('password') as string;

  if (email === DUMMY_EMAIL && password === DUMMY_PASSWORD) {
    // Jika kredensial cocok, redirect ke dashboard.
    // Karena middleware dinonaktifkan, ini akan berhasil.
    revalidatePath('/', 'layout');
    redirect('/dashboard');
  } else {
    // Jika kredensial tidak cocok, kembalikan pesan error.
    return { error: { message: 'Email atau password dummy salah.' } };
  }
}

export async function handleSignOut() {
  // Untuk dummy auth, kita hanya perlu redirect ke halaman utama.
  redirect('/');
}

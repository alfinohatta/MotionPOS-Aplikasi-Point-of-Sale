'use server';

import { createClient } from '@/lib/supabase/server';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';

export async function handleSignUp(formData: FormData) {
  const supabase = createClient();
  const email = formData.get('email') as string;
  const password = formData.get('password') as string;

  // 1. Create the user in Supabase Auth.
  const { data: authData, error: authError } = await supabase.auth.signUp({
    email,
    password,
    options: {
      // Bypass email confirmation to activate the account directly.
      email_confirm: true,
    },
  });

  if (authError || !authData.user) {
    console.error('Sign up error:', authError?.message);
    const errorMessage = authError?.message.includes('rate limit')
      ? 'Terlalu banyak permintaan. Silakan coba lagi nanti.'
      : authError?.message.includes('User already registered')
      ? 'Pengguna dengan email ini sudah terdaftar.'
      : 'Gagal mendaftarkan pengguna: ' + (authError?.message || 'Terjadi kesalahan tidak dikenal.');
    return { error: { message: errorMessage } };
  }

  // 2. Immediately sign in to create a session.
  const { error: signInError } = await supabase.auth.signInWithPassword({
    email,
    password,
  });

  if (signInError) {
    console.error('Sign in after sign up error:', signInError.message);
    // If auto sign-in fails, redirect to login as a fallback.
    redirect('/login?message=Registrasi berhasil. Silakan login.');
  }

  // 3. Revalidate path and redirect to the dashboard.
  revalidatePath('/', 'layout');
  redirect('/dashboard');
}

export async function handleSignIn(formData: FormData) {
  const supabase = createClient();
  const email = formData.get('email') as string;
  const password = formData.get('password') as string;

  // Call signInWithPassword with the credentials object.
  const { error } = await supabase.auth.signInWithPassword({
    email,
    password,
  });

  if (error) {
    console.error('Sign in error:', error.message);
    if (error.message.includes('Invalid login credentials')) {
      return { error: { message: 'Email atau password yang Anda masukkan salah.' } };
    }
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

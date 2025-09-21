'use server';

import { createClient } from '@/lib/supabase/server';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import bcrypt from 'bcryptjs';

export async function handleSignUp(formData: FormData) {
  const supabase = createClient();
  const email = formData.get('email') as string;
  const password = formData.get('password') as string;
  const fullName = formData.get('fullName') as string;
  const role = formData.get('role') as string;

  // 1. Use Supabase Auth to create the user for session management
  const { data: authData, error: authError } = await supabase.auth.signUp({
    email,
    password,
  });

  if (authError) {
    if (authError.message.includes('rate limit')) {
        return { error: { message: 'Terlalu banyak permintaan. Silakan coba lagi nanti.' } };
    }
    if (authError.message.includes('already registered')) {
        return { error: { message: 'Pengguna dengan email ini sudah terdaftar.' } };
    }
    return { error: { message: 'Gagal mendaftarkan pengguna: ' + authError.message } };
  }

  if (!authData.user) {
    return { error: { message: 'Gagal membuat pengguna di Supabase Auth.' } };
  }
  
  // 2. Hash the password for the public.users table
  const passwordHash = await bcrypt.hash(password, 10);

  // 3. Insert into the public.users table
  const { error: insertError } = await supabase.from('users').insert({
    full_name: fullName,
    email: email,
    password_hash: passwordHash,
    role: role,
  });

  if (insertError) {
    // If inserting into public.users fails, delete the auth user to keep things clean.
    await supabase.auth.admin.deleteUser(authData.user.id);
    return { error: { message: 'Gagal menyimpan detail pengguna: ' + insertError.message } };
  }

  // 4. Sign in the new user to create a session immediately after successful registration
  const { error: signInError } = await supabase.auth.signInWithPassword({
      email,
      password,
  });

  if (signInError) {
      // This should ideally not happen if signUp was successful, but handle it just in case.
      return { error: { message: 'Gagal untuk login setelah registrasi. Silakan coba login manual.' } };
  }

  // 5. Revalidate and redirect to dashboard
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
    // Use a generic message for security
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

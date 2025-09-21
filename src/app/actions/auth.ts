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

  // 1. Create the user in Supabase Auth. This is the source of truth for sessions.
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
    // Default error for other Supabase auth issues
    return { error: { message: 'Gagal mendaftarkan pengguna: ' + authError.message } };
  }

  if (!authData.user) {
    return { error: { message: 'Gagal membuat pengguna di sistem autentikasi.' } };
  }
  
  // 2. Hash the password for storage in the public.users table.
  const passwordHash = await bcrypt.hash(password, 10);

  // 3. Insert the user's profile data into the public.users table.
  const { error: insertError } = await supabase.from('users').insert({
    full_name: fullName,
    email: email,
    password_hash: passwordHash,
    role: role,
  });

  if (insertError) {
    // IMPORTANT: If the insert into public.users fails, we must delete the user
    // from auth.users to keep the systems in sync. This requires admin privileges.
    await supabase.auth.admin.deleteUser(authData.user.id);
    return { error: { message: 'Gagal menyimpan detail pengguna: ' + insertError.message } };
  }

  // 4. Immediately sign in the new user to create a session.
  const { error: signInError } = await supabase.auth.signInWithPassword({
      email,
      password,
  });

  if (signInError) {
      // This is unlikely but good practice to handle.
      return { error: { message: 'Gagal untuk login setelah registrasi. Silakan coba login manual.' } };
  }

  // 5. Revalidate and redirect to the dashboard.
  revalidatePath('/', 'layout');
  redirect('/dashboard');
}

export async function handleSignIn(formData: FormData) {
  const supabase = createClient();
  const email = formData.get('email') as string;
  const password = formData.get('password') as string;

  // With the corrected architecture, we only need to use the standard Supabase sign-in.
  // It securely handles password verification against the auth.users table.
  // No need to manually query public.users or use bcrypt here.
  const { error } = await supabase.auth.signInWithPassword({
    email,
    password,
  });

  if (error) {
    console.error('Sign in error:', error.message);
    // Provide a generic, secure error message to the user.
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

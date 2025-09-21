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

  // 1. Create the user in Supabase Auth for session management.
  // This is the single source of truth for authentication.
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
    // Supabase often reports generic issues as "Invalid email" during sign up if something is wrong server-side.
    return { error: { message: 'Gagal mendaftarkan pengguna: ' + authError.message } };
  }

  if (!authData.user) {
    return { error: { message: 'Gagal membuat pengguna di Supabase Auth.' } };
  }
  
  // 2. Hash the password for the public.users table to match your schema requirement.
  const passwordHash = await bcrypt.hash(password, 10);

  // 3. Insert user profile data into the public.users table.
  // Note: This does not store the Supabase auth user ID, which might be a design consideration for later.
  // Your `users` table has an auto-incrementing integer `user_id`, not a UUID.
  const { error: insertError } = await supabase.from('users').insert({
    full_name: fullName,
    email: email,
    password_hash: passwordHash, // Storing the hash as per your schema
    role: role,
  });

  if (insertError) {
    // If inserting into public.users fails, we should delete the auth user to keep things clean.
    // This requires admin privileges. We'll use the service_role key for this.
    await supabase.auth.admin.deleteUser(authData.user.id);
    return { error: { message: 'Gagal menyimpan detail pengguna: ' + insertError.message } };
  }

  // 4. Sign in the new user immediately to create a session.
  const { error: signInError } = await supabase.auth.signInWithPassword({
      email,
      password,
  });

  if (signInError) {
      // This is unlikely but possible.
      return { error: { message: 'Gagal untuk login setelah registrasi. Silakan coba login manual.' } };
  }

  // 5. Revalidate and redirect to dashboard.
  revalidatePath('/', 'layout');
  redirect('/dashboard');
}

export async function handleSignIn(formData: FormData) {
  const supabase = createClient();
  const email = formData.get('email') as string;
  const password = formData.get('password') as string;

  // We only need to use the standard Supabase sign-in method.
  // It will handle password verification securely on its own.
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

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

  // Check if user already exists
  const { data: existingUser, error: existingUserError } = await supabase
    .from('users')
    .select('email')
    .eq('email', email)
    .single();

  if (existingUser) {
    return { error: { message: 'Pengguna dengan email ini sudah terdaftar.' } };
  }
  
  if (existingUserError && existingUserError.code !== 'PGRST116') { // PGRST116: no rows found
    console.error('Error checking for existing user:', existingUserError);
    return { error: { message: 'Gagal memeriksa pengguna.' } };
  }

  // Hash the password
  const passwordHash = await bcrypt.hash(password, 10);

  // Use Supabase Auth to create the user for session management
  const { data: authData, error: authError } = await supabase.auth.signUp({
    email,
    password,
  });

  if (authError) {
    console.error('Supabase Auth sign up error:', authError.message);
    return { error: { message: authError.message || 'Gagal mendaftarkan pengguna.' } };
  }

  if (!authData.user) {
    return { error: { message: 'Gagal membuat pengguna di Supabase Auth.' } };
  }
  
  // Now, insert into the public.users table
  const { error: insertError } = await supabase.from('users').insert({
    // Note: This custom schema does not link auth.users and public.users by UUID.
    // This insert is for application-level logic. Session is handled by Supabase Auth.
    full_name: fullName,
    email: email,
    password_hash: passwordHash, // Storing the hash
    role: 'cashier' 
  });

  if (insertError) {
    console.error('Error inserting into public.users:', insertError.message);
    // Optional: Clean up the user from auth.users if the public insert fails
    await supabase.auth.admin.deleteUser(authData.user.id);
    return { error: { message: 'Gagal menyimpan detail pengguna.' } };
  }

  revalidatePath('/', 'layout');
  return { error: null };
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
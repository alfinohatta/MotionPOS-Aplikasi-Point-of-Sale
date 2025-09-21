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

  // Check if user already exists in public.users table
  const { data: existingUser, error: existingUserError } = await supabase
    .from('users')
    .select('email')
    .eq('email', email)
    .single();

  if (existingUser) {
    return { error: { message: 'Pengguna dengan email ini sudah terdaftar.' } };
  }
  
  // PGRST116 means no rows were found, which is what we want. Any other error is a problem.
  if (existingUserError && existingUserError.code !== 'PGRST116') {
    console.error('Error checking for existing user:', existingUserError);
    return { error: { message: 'Gagal memeriksa pengguna.' } };
  }
  
  // Use Supabase Auth to create the user for session management
  const { data: authData, error: authError } = await supabase.auth.signUp({
    email,
    password,
  });

  if (authError) {
    console.error('Supabase Auth sign up error:', authError.message);
    // Provide a more user-friendly message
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
  
  // Hash the password for the public.users table
  const passwordHash = await bcrypt.hash(password, 10);

  // Now, insert into the public.users table
  const { error: insertError } = await supabase.from('users').insert({
    // We don't use the user_id from auth.users as it's a UUID and the table expects an integer.
    // The table will auto-increment the user_id.
    full_name: fullName,
    email: email,
    password_hash: passwordHash,
    role: 'cashier' 
  });

  if (insertError) {
    console.error('Error inserting into public.users:', insertError.message);
    // IMPORTANT: Clean up the user from auth.users if the public insert fails to prevent orphans
    await supabase.auth.admin.deleteUser(authData.user.id);
    return { error: { message: 'Gagal menyimpan detail pengguna.' } };
  }

  // Do not redirect here, let the user log in after signing up.
  return { error: null };
}

export async function handleSignIn(formData: FormData) {
  const supabase = createClient();
  const email = formData.get('email') as string;
  const password = formData.get('password') as string;

  // We sign in with Supabase Auth to establish a session.
  // This is the correct way to handle login. Supabase will internally
  // verify the password against its own hash. We don't need to manually check.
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

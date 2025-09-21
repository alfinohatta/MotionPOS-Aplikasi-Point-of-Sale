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
  
  // 2. Insert the user's profile data into the public.users table.
  //    We are NOT storing the password here. Authentication is handled by Supabase Auth.
  const { error: insertError } = await supabase.from('users').insert({
    full_name: fullName,
    email: email,
    role: role,
    // password_hash is no longer needed as Supabase Auth handles it.
    // If the column is NOT NULL, you may need to adjust your schema or provide a dummy value.
    // Assuming the column is nullable or has a default for this to work.
  });

  if (insertError) {
    // IMPORTANT: If the insert into public.users fails, we must delete the user
    // from auth.users to keep the systems in sync. This requires admin privileges.
    // For now, we will log the error and return a message.
    // In a production scenario, you would use the service_role key to delete the auth user.
    console.error("Error inserting into public.users, but auth.users was created. User ID:", authData.user.id, "Error:", insertError.message);
    // You might need to manually delete the user from the Supabase Auth dashboard.
    return { error: { message: 'Gagal menyimpan profil pengguna. Silakan hubungi dukungan.' } };
  }

  // 3. Immediately sign in the new user to create a session.
  const { error: signInError } = await supabase.auth.signInWithPassword({
      email,
      password,
  });

  if (signInError) {
      // This is unlikely but good practice to handle.
      return { error: { message: 'Gagal untuk login setelah registrasi. Silakan coba login manual.' } };
  }

  // 4. Revalidate and redirect to the dashboard.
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

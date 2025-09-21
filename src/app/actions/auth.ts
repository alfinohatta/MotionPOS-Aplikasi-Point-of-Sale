'use server';

import { createClient } from '@/lib/supabase/server';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';

export async function handleSignUp(formData: FormData) {
  const supabase = createClient();
  const email = formData.get('email') as string;
  const password = formData.get('password') as string;
  const fullName = formData.get('fullName') as string;

  // This will create a user in Supabase's `auth.users` table.
  // The `data` option will store metadata in the `raw_user_meta_data` column.
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      data: {
        full_name: fullName,
        role: 'cashier', // Default role
      },
      emailRedirectTo: `${process.env.NEXT_PUBLIC_BASE_URL}/auth/callback`,
    },
  });
  
  if (error) {
    console.error('Sign up error:', error.message);
    return { error };
  }
  
  // The public.users table from the provided schema is not compatible with Supabase Auth's UUIDs.
  // We will rely on the auth.users table for user data.
  // The insert operation has been removed to prevent errors.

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
    return { error };
  }

  revalidatePath('/', 'layout');
  redirect('/dashboard');
}

export async function handleSignOut() {
  const supabase = createClient();
  await supabase.auth.signOut();
  redirect('/');
}

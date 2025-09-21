'use server';

import { createClient } from '@/lib/supabase/server';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';

export async function handleSignUp(formData: FormData) {
  const supabase = createClient();
  const email = formData.get('email') as string;
  const password = formData.get('password') as string;
  const fullName = formData.get('fullName') as string;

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
    return { error };
  }

  // Also insert into public users table
  const { error: userError } = await supabase
    .from('users')
    .insert([{ id: data.user?.id, email, full_name: fullName, role: 'cashier' }]);
    
  if (userError) {
    // If this fails, we should probably delete the auth user as well to keep things consistent
    if (data.user) {
        await supabase.auth.admin.deleteUser(data.user.id);
    }
    return { error: userError };
  }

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
    return { error };
  }

  revalidatePath('/', 'layout');
  return { error: null };
}

export async function handleSignOut() {
  const supabase = createClient();
  await supabase.auth.signOut();
  redirect('/');
}

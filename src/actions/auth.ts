'use server';

import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import type { OnboardingData, LoginData } from '@/lib/schemas';
import { mockUsers } from '@/lib/mock-data';

export async function signupAction(formData: OnboardingData) {
  const existingUser = mockUsers.find(user => user.email === formData.email);
  
  if (existingUser) {
    return { error: 'Email already registered. Please login instead.' };
  }

  const newUser = {
    email: formData.email,
    password: formData.password,
    companyName: formData.companyName,
    licenseNumber: formData.licenseNumber,
    location: formData.location,
    categories: formData.categories,
    contactName: formData.contactName,
  };

  mockUsers.push(newUser);

  const cookieStore = await cookies();
  const token = `mock_token_${Date.now()}_${Math.random().toString(36).substring(7)}`;
  
  cookieStore.set('auth_token', token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    maxAge: 60 * 60 * 24 * 7,
  });

  redirect('/dashboard');
}

export async function loginAction(formData: LoginData) {
  const user = mockUsers.find(
    u => u.email === formData.email && u.password === formData.password
  );

  if (!user) {
    return { error: 'Invalid email or password' };
  }

  const cookieStore = await cookies();
  const token = `mock_token_${Date.now()}_${Math.random().toString(36).substring(7)}`;
  
  cookieStore.set('auth_token', token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    maxAge: 60 * 60 * 24 * 7,
  });

  redirect('/dashboard');
}

export async function logoutAction() {
  const cookieStore = await cookies();
  cookieStore.delete('auth_token');
  redirect('/login');
}

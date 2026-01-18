import { redirect } from 'next/navigation';
import { checkAuth } from '@/lib/auth-utils';

export default async function Home() {
  const isAuthenticated = await checkAuth();
  
  if (isAuthenticated) {
    redirect('/dashboard');
  }
  
  redirect('/login');
}

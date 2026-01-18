import { cookies } from 'next/headers';

export const checkAuth = async (): Promise<boolean> => {
  const cookieStore = await cookies();
  const authToken = cookieStore.get('auth_token');
  return !!authToken?.value;
};

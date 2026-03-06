'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { supabase } from '@/lib/supabaseClient';

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter();

  useEffect(() => {
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((event: string) => {
      if (event === 'SIGNED_OUT') {
        router.refresh(); // or router.push('/login')
      }
    });

    return () => subscription.unsubscribe();
  }, [router]);

  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
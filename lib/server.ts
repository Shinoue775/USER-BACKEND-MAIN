import { createServerClient } from '@supabase/ssr';
import { cookies } from 'next/headers';
import type { Database } from '../types/supabase';
import type { SupabaseClient } from '@supabase/supabase-js';

// server-side helper using the service role key and new cookie helpers
export default function createServerSideClient(): SupabaseClient<Database, 'public'> {
  const cookieStore = cookies();

  return createServerClient<Database>(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY! || process.env.NEXT_PRIVATE_SUPABASE_SERVICE_ROLE_KEY!,
    {
      cookies: {
        async getAll() {
          return (await cookieStore).getAll().map((c) => ({ name: c.name, value: c.value }));
        },
        async setAll(items) {
          items.forEach(({ name, value, ...opts }) => {
            (cookieStore as any).set({ name, value, ...opts });
          });
        },
      },
    }
  );
}



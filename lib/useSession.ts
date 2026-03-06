import { useEffect, useState } from 'react';
import { supabase } from './supabaseClient.js';
import type { Session } from '@supabase/supabase-js';

export function useSession() {
  const [session, setSession] = useState<Session | null>(null);
  useEffect(() => {
    supabase.auth.getSession().then(({ data }: any) => setSession(data.session));
    const { data: listener } = supabase.auth.onAuthStateChange((_: any, s: Session | null) => setSession(s));
    return () => listener.subscription.unsubscribe();
  }, []);
  return session;
}

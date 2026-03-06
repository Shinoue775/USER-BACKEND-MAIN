// schema placeholder – run the Supabase CLI to regenerate this whenever
// your database changes:
//   npx supabase gen types typescript --schema public > types/supabase.ts
// then replace the contents below with the generated output.

export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json }
  | Json[];

export interface Database {
  public: {
    Tables: {
      bookings: {
        Row: {
          id: string;
          user_id: string | null;
          room_id: string;
          start_at: string;
          end_at: string;
          guests: number;
          status: string;
          created_at: string;
        };
        Insert: {
          user_id?: string | null;
          room_id: string;
          start_at: string;
          end_at: string;
          guests?: number;
          status?: string;
        };
        Update: {
          user_id?: string | null;
          room_id?: string;
          start_at?: string;
          end_at?: string;
          guests?: number;
          status?: string;
        };
      };
      // ...other tables
    };
    Views: Record<string, never>;
    Functions: Record<string, never>;
    Enums: Record<string, never>;
    CompositeTypes: Record<string, never>;
  };
}
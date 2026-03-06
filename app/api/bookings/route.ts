import { NextResponse } from 'next/server';
import { z } from 'zod';
import createServerSideClient from '@/lib/server';

// request schema using zod for basic validation
const bookingSchema = z.object({
  room_id: z.string().nonempty(),
  start_at: z.string().nonempty(),
  end_at: z.string().nonempty(),
  guests: z.number().int().positive().optional(),
});

export async function POST(req: Request) {
  // build a server-side supabase client (uses service-role key)
  const supabase = createServerSideClient();

  // verify session before doing anything
  const {
    data: { session },
    error: authErr,
  } = await supabase.auth.getSession();

  if (authErr || !session || !session.user) {
    return NextResponse.json({ error: 'Authentication required' }, { status: 401 });
  }

  try {
    const body = await req.json();
    const result = bookingSchema.safeParse(body);
    if (!result.success) {
      return NextResponse.json({ error: 'Invalid payload', details: result.error.format() }, { status: 400 });
    }
    const { room_id, start_at, end_at, guests = 1 } = result.data;

    // Simple overlap check: start < existing.end_at AND end > existing.start_at
    const { data: conflicts, error: confErr } = await supabase
      .from('bookings')
      .select('id')
      .eq('room_id', room_id)
      .lt('start_at', end_at)
      .gt('end_at', start_at);

    if (confErr) return NextResponse.json({ error: confErr.message }, { status: 500 });
    if (conflicts && conflicts.length > 0) return NextResponse.json({ error: 'Room not available' }, { status: 409 });

    // insert using the authenticated user's id
    const insert = {
      user_id: session.user.id,
      room_id,
      start_at,
      end_at,
      guests,
      status: 'pending',
    };

    // `any` cast to work around imperfect generated types; with a proper
    // Database type the object above would be checked automatically.
    const { data, error } = await supabase.from('bookings').insert(insert as any).select().single();
    if (error) return NextResponse.json({ error: error.message }, { status: 500 });

    return NextResponse.json(data, { status: 201 });
  } catch (err: any) {
    return NextResponse.json({ error: err.message || 'Unknown error' }, { status: 500 });
  }
  
}

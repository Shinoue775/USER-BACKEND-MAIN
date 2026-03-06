"use client";

import { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabaseClient';

function formatDate(d: Date) {
  return d.toLocaleDateString('en-PH', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
}

export default function Availability() {
  const [date, setDate] = useState(() => new Date());
  const [rooms, setRooms] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      const { data } = await supabase.from('rooms').select('*').order('id');
      setRooms(data || []);
      setLoading(false);
    };
    load();
  }, []);

  const selectedDateStr = date.toISOString().slice(0, 10);

  return (
    <div className="p-6 max-w-6xl mx-auto">
      <div className="flex gap-6">
        <div className="w-2/3">
          <div className="flex items-center justify-between mb-4">
            <div className="text-lg font-semibold">{date.toLocaleString('en-PH', { month: 'long', year: 'numeric' })}</div>
            <div className="flex gap-2">
              <button onClick={() => setDate(new Date(date.getFullYear(), date.getMonth() - 1, 1))} className="px-3 py-1 border rounded">&lt;</button>
              <button onClick={() => setDate(new Date(date.getFullYear(), date.getMonth() + 1, 1))} className="px-3 py-1 border rounded">&gt;</button>
            </div>
          </div>

          <div className="grid grid-cols-7 gap-2">
            {Array.from({ length: 35 }).map((_, i) => {
              const day = new Date(date.getFullYear(), date.getMonth(), i + 1);
              const isSameMonth = day.getMonth() === date.getMonth();
              return (
                <button key={i} onClick={() => isSameMonth && setDate(day)} className={`p-3 rounded ${isSameMonth ? 'bg-white' : 'bg-gray-100'}`}>
                  <div className={`text-center ${isSameMonth ? 'text-gray-800' : 'text-gray-400'}`}>{day.getDate()}</div>
                </button>
              );
            })}
          </div>

          <p className="mt-4 text-sm text-gray-600">Select a date to view available rooms and rates for {formatDate(date)}.</p>
        </div>

        <aside className="w-1/3">
          <div className="bg-white p-4 rounded shadow">
            <h3 className="font-semibold">Availability — {formatDate(date)}</h3>
            {loading ? (
              <p className="text-sm text-gray-500 mt-3">Loading rooms…</p>
            ) : (
              <div className="space-y-3 mt-3">
                {rooms.map((r) => (
                  <div key={r.id} className="flex items-center justify-between border rounded p-3">
                    <div>
                      <div className="font-medium">{r.name}</div>
                      <div className="text-xs text-gray-500">{r.floor} • Room {r.number}</div>
                    </div>
                    <div>
                      <span className="px-3 py-1 bg-green-100 text-green-800 rounded">Available</span>
                    </div>
                  </div>
                ))}
              </div>
            )}

            <div className="mt-4 p-3 bg-gray-50 rounded">
              <p className="text-sm">Minimum stay: 2 hours</p>
              <p className="text-sm">Inclusions: Breakfast, Spa Access</p>
            </div>

            <button className="mt-4 w-full py-2 bg-green-700 text-white rounded">Continue to Booking</button>
          </div>
        </aside>
      </div>
    </div>
  );
}

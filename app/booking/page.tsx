"use client";

import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function BookingPage() {
  const router = useRouter();
  const [checkin, setCheckin] = useState('');
  const [startTime, setStartTime] = useState('09:00');
  const [endTime, setEndTime] = useState('11:00');
  const [guests, setGuests] = useState(2);
  const [roomType, setRoomType] = useState('');
  const [amenities, setAmenities] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const inc = () => setGuests((g) => Math.min(20, g + 1));
  const dec = () => setGuests((g) => Math.max(1, g - 1));

  const toggleAmenity = (a: string) => setAmenities((prev) => (prev.includes(a) ? prev.filter((x) => x !== a) : [...prev, a]));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (!checkin || !roomType) return setError('Select a date and room type');
    setLoading(true);

    const start_at = `${checkin}T${startTime}:00`;
    const end_at = `${checkin}T${endTime}:00`;

    // Call server API to create booking
    const res = await fetch('/api/bookings', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ room_id: roomType, start_at, end_at, guests, amenities }),
    });

    setLoading(false);
    if (res.status === 201) {
      router.push('/my-bookings');
    } else {
      const data = await res.json();
      setError(data?.error || 'Booking failed');
    }
  };

  return (
    <div className="p-6 max-w-5xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">Reservation — Secure Your Stay</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <form onSubmit={handleSubmit} className="md:col-span-2 space-y-4">
          <div>
            <label className="block text-sm font-medium">Check-in Date</label>
            <input type="date" value={checkin} onChange={(e) => setCheckin(e.target.value)} className="mt-1 block w-full border rounded px-3 py-2" />
          </div>

          <div className="flex gap-3">
            <div className="flex-1">
              <label className="block text-sm">Start Time</label>
              <input type="time" value={startTime} onChange={(e) => setStartTime(e.target.value)} className="mt-1 block w-full border rounded px-3 py-2" />
            </div>
            <div className="flex-1">
              <label className="block text-sm">End Time</label>
              <input type="time" value={endTime} onChange={(e) => setEndTime(e.target.value)} className="mt-1 block w-full border rounded px-3 py-2" />
            </div>
          </div>

          <div>
            <label className="block text-sm">Guests</label>
            <div className="mt-1 flex items-center gap-3">
              <button type="button" onClick={dec} className="px-3 py-1 border rounded">-</button>
              <div className="px-4">{guests}</div>
              <button type="button" onClick={inc} className="px-3 py-1 border rounded">+</button>
            </div>
          </div>

          <div>
            <label className="block text-sm">Room Type</label>
            <select value={roomType} onChange={(e) => setRoomType(e.target.value)} className="mt-1 block w-full border rounded px-3 py-2">
              <option value="">------</option>
              <option value="1">Room A</option>
              <option value="2">Room B</option>
            </select>
          </div>

          <div>
            <label className="block text-sm">Amenities</label>
            <div className="flex gap-2 mt-2">
              <button type="button" onClick={() => toggleAmenity('AC')} className={`px-3 py-1 border rounded ${amenities.includes('AC') ? 'bg-green-100' : ''}`}>Air Condition</button>
              <button type="button" onClick={() => toggleAmenity('Breakfast')} className={`px-3 py-1 border rounded ${amenities.includes('Breakfast') ? 'bg-green-100' : ''}`}>Breakfast</button>
            </div>
          </div>

          {error && <div className="text-sm text-red-600">{error}</div>}

          <button type="submit" className="py-2 px-4 bg-green-700 text-white rounded" disabled={loading}>{loading ? 'Processing...' : 'Confirm'}</button>
        </form>

        <aside className="bg-white p-4 rounded shadow">
          <h3 className="font-semibold">Your Stay</h3>
          <div className="mt-3 text-sm text-gray-700">
            <p>Check-in: {checkin || '-'}</p>
            <p>Guests: {guests}</p>
            <p>Room: {roomType || '-'}</p>
            <p>Amenities: {amenities.join(', ') || '-'}</p>
          </div>

          <div className="mt-6 text-xs text-gray-500">Cancellation: Free up to 48 hours before check-in.</div>
        </aside>
      </div>
    </div>
  );
}

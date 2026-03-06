"use client";

import Link from 'next/link';

export default function Home() {
  return (
    <main className="min-h-screen bg-white flex flex-col">
      <nav className="flex items-center justify-between px-6 py-4 border-b">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 bg-green-700 rounded-md flex items-center justify-center text-white font-bold">GC</div>
          <div>
            <div className="text-lg font-bold">CHTM-RRS</div>
            <div className="text-sm text-gray-500">Gordon College Room Reservation</div>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <Link href="/">Home</Link>
          <Link href="/booking">Booking</Link>
          <Link href="/availability">Calendar</Link>
          <Link href="/login" className="px-3 py-1 bg-green-600 text-white rounded">Login</Link>
        </div>
      </nav>

      <section className="flex-1 flex items-center justify-center px-6 py-12">
        <div className="max-w-4xl w-full grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          <div>
            <div className="text-sm text-gray-500">Est. 2026</div>
            <h1 className="text-4xl md:text-5xl font-extrabold mt-2">CHTM-RRS</h1>
            <p className="mt-4 text-gray-700">Real-time availability, personalized options, and a seamless booking experience for students.</p>
            <div className="mt-6 flex gap-3">
              <Link href="/booking" className="px-5 py-3 bg-green-700 text-white rounded">Book Your Stay</Link>
              <Link href="/availability" className="px-5 py-3 border border-green-700 text-green-700 rounded">Check Availability</Link>
            </div>
          </div>

          <div className="hidden md:block">
            <div className="h-72 bg-[url('/campus.jpg')] bg-cover bg-center rounded-lg shadow-md" />
          </div>
        </div>
      </section>

      <footer className="py-6 text-center text-sm text-gray-500 border-t">© 2025 GCATTEND. All Rights Reserved.</footer>
    </main>
  );
}
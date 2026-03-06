"use client";

import { useState } from 'react';
import { supabase } from '@/lib/supabaseClient';
import { useRouter } from 'next/navigation';

export default function LoginPage() {
  const router = useRouter();
  const [studentNumber, setStudentNumber] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (!studentNumber || !password) return setError('Student number and password required');
    const email = `${studentNumber}@gordoncollege.edu.ph`;
    setLoading(true);
    const { data, error } = await supabase.auth.signInWithPassword({ email, password });
    setLoading(false);
    if (error) return setError(error.message);
    router.push('/');
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="max-w-md w-full bg-white rounded-lg shadow p-8">
        <div className="text-center mb-6">
          <div className="mx-auto w-20 h-20 bg-green-700 rounded-full flex items-center justify-center text-white font-bold">GC</div>
          <h2 className="text-2xl font-bold mt-4">CHTM-RRS</h2>
          <p className="text-sm text-gray-500">Enhancing service excellence through the College of Hospitality and Tourism Management</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium">Student Number <span className="text-red-600">*</span></label>
            <input value={studentNumber} onChange={(e) => setStudentNumber(e.target.value)} placeholder="202312345" className="mt-1 block w-full border rounded px-3 py-2" />
            <p className="text-xs text-gray-400 mt-1">Suffix: @gordoncollege.edu.ph</p>
          </div>

          <div>
            <label className="block text-sm font-medium">Password <span className="text-red-600">*</span></label>
            <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} className="mt-1 block w-full border rounded px-3 py-2" />
          </div>

          {error && <div className="text-sm text-red-600">{error}</div>}

          <button type="submit" className="w-full py-2 bg-green-700 text-white rounded" disabled={loading}>{loading ? 'Signing in...' : 'Login'}</button>
        </form>

        <footer className="mt-6 text-center text-xs text-gray-400">© 2025 GCATTEND. All Rights Reserved.</footer>
      </div>
    </div>
  );
}

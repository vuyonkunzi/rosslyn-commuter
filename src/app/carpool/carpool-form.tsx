'use client';

import { useEffect, useState } from 'react';
import { createClient } from '@/lib/supabase/client';
import type { User } from '@supabase/supabase-js';

const AREAS = ['Mabopane', 'Soshanguve', 'Ga-Rankuwa', 'Hammanskraal'];

export default function CarpoolForm() {
  const supabase = createClient();

  const [user, setUser] = useState<User | null>(null);
  const [checking, setChecking] = useState(true);

  const [fromArea, setFromArea] = useState('Mabopane');
  const [departureTime, setDepartureTime] = useState('');
  const [seats, setSeats] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    supabase.auth.getUser().then(({ data }) => {
      setUser(data.user);
      setChecking(false);
    });
  }, []);

  function normalizeWhatsApp(input: string): string {
    const digits = input.replace(/\D/g, '');
    if (digits.startsWith('0')) return '27' + digits.slice(1);
    if (digits.startsWith('27')) return digits;
    return '27' + digits;
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!user) return;

    setLoading(true);
    setError(null);
    setSuccess(false);

    const { error } = await supabase.from('carpool_posts').insert({
      user_id: user.id,
      from_area: fromArea,
      to_area: 'Rosslyn',
      departure_time: departureTime,
      seats_available: seats ? Number(seats) : null,
      contact_whatsapp: normalizeWhatsApp(whatsapp),
    });

    setLoading(false);

    if (error) {
      setError(error.message);
      return;
    }

    setSuccess(true);
    setDepartureTime('');
    setSeats('');
    setWhatsapp('');
  }

  if (checking) {
    return <p className="text-sm text-gray-500">Checking login status...</p>;
  }

  if (!user) {
    return (
      <div className="border rounded-lg p-4 bg-gray-50">
        <p className="text-sm text-gray-700">
          <a href="/login" className="text-green-700 underline font-medium">
            Log in
          </a>{' '}
          to post a ride.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="border rounded-lg p-4 bg-gray-50 space-y-3">
      <h2 className="font-semibold">Post a ride</h2>

      <div>
        <label className="text-sm text-gray-600 block mb-1">From</label>
        <select
          className="w-full border rounded px-3 py-2"
          value={fromArea}
          onChange={(e) => setFromArea(e.target.value)}
        >
          {AREAS.map((area) => (
            <option key={area} value={area}>
              {area}
            </option>
          ))}
        </select>
      </div>

      <input
        type="time"
        className="w-full border rounded px-3 py-2"
        value={departureTime}
        onChange={(e) => setDepartureTime(e.target.value)}
        required
      />

      <input
        type="number"
        className="w-full border rounded px-3 py-2"
        placeholder="Seats available (optional)"
        value={seats}
        onChange={(e) => setSeats(e.target.value)}
        min={1}
      />

      <input
        type="tel"
        className="w-full border rounded px-3 py-2"
        placeholder="WhatsApp number (e.g. 082 123 4567)"
        value={whatsapp}
        onChange={(e) => setWhatsapp(e.target.value)}
        required
      />

      {error && <p className="text-red-600 text-sm">{error}</p>}
      {success && <p className="text-green-600 text-sm">Ride posted!</p>}

      <button
        type="submit"
        disabled={loading}
        className="w-full bg-green-600 text-white rounded py-2 font-medium disabled:opacity-50"
      >
        {loading ? 'Posting...' : 'Post ride'}
      </button>
    </form>
  );
}
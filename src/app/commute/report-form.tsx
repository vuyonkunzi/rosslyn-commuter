'use client';

import { useState } from 'react';
import { createClient } from '@/lib/supabase/client';

interface RouteOption {
  id: string;
  from_area: string;
  transport_type: string;
}

export default function ReportForm({ routes }: { routes: RouteOption[] }) {
  const supabase = createClient();

  const [routeId, setRouteId] = useState('');
  const [crowding, setCrowding] = useState<'low' | 'medium' | 'high'>('medium');
  const [delay, setDelay] = useState('');
  const [comment, setComment] = useState('');
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!routeId) return;

    setLoading(true);
    setError(null);
    setSuccess(false);

    const { error } = await supabase.from('commute_reports').insert({
      route_id: routeId,
      crowding_level: crowding,
      delay_minutes: Number(delay || 0),
      comment: comment || null,
    });

    setLoading(false);

    if (error) {
      setError(error.message);
      return;
    }

    setSuccess(true);
    setDelay('');
    setComment('');
    setCrowding('medium');
  }

  return (
    <form onSubmit={handleSubmit} className="border rounded-lg p-4 bg-gray-50 space-y-3">
      <h2 className="font-semibold">Report current conditions</h2>

      <select
        className="w-full border rounded px-3 py-2"
        value={routeId}
        onChange={(e) => setRouteId(e.target.value)}
        required
      >
        <option value="">Select a route</option>
        {routes.map((r) => (
          <option key={r.id} value={r.id}>
            {r.from_area} — {r.transport_type}
          </option>
        ))}
      </select>

      <div>
        <label className="text-sm text-gray-600 block mb-1">Crowding level</label>
        <div className="flex gap-2">
          {(['low', 'medium', 'high'] as const).map((level) => (
            <button
              key={level}
              type="button"
              onClick={() => setCrowding(level)}
              className={`flex-1 text-sm py-1.5 rounded border capitalize ${
                crowding === level
                  ? 'bg-green-600 text-white border-green-600'
                  : 'bg-white text-gray-700'
              }`}
            >
              {level}
            </button>
          ))}
        </div>
      </div>

      <input
        type="number"
        className="w-full border rounded px-3 py-2"
        placeholder="Delay in minutes (0 if none)"
        value={delay}
        onChange={(e) => setDelay(e.target.value)}
        min={0}
      />

      <textarea
        className="w-full border rounded px-3 py-2"
        placeholder="Optional comment (e.g. taxi full at Mabopane Station)"
        value={comment}
        onChange={(e) => setComment(e.target.value)}
        rows={2}
      />

      {error && <p className="text-red-600 text-sm">{error}</p>}
      {success && <p className="text-green-600 text-sm">Report submitted. Thanks!</p>}

      <button
        type="submit"
        disabled={loading || !routeId}
        className="w-full bg-green-600 text-white rounded py-2 font-medium disabled:opacity-50"
      >
        {loading ? 'Submitting...' : 'Submit report'}
      </button>
    </form>
  );
}
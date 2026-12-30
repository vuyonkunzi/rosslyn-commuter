export const instant = false;

import { Suspense } from 'react';
import { createClient } from '@/lib/supabase/server';
import ReportForm from './report-form';
// import RouteMap from './route-map';
import MapWrapper from './map-wrapper';

interface Route {
  id: string;
  from_area: string;
  to_area: string;
  transport_type: string;
  estimated_cost: number | null;
  estimated_duration_min: number | null;
  notes: string | null;
}

interface Report {
  id: string;
  route_id: string;
  crowding_level: string;
  delay_minutes: number;
  comment: string | null;
  reported_at: string;
}

async function getRoutes(): Promise<Route[]> {
  const supabase = await createClient();
  const { data } = await supabase
    .from('routes')
    .select('*')
    .order('from_area')
    .order('transport_type');

  return data ?? [];
}

async function getReports(): Promise<Report[]> {
  const supabase = await createClient();
  const { data } = await supabase
    .from('commute_reports')
    .select('*')
    .order('reported_at', { ascending: false })
    .limit(10);

  return data ?? [];
}

async function CommuteContent() {
  const [routes, reports] = await Promise.all([getRoutes(), getReports()]);

  const grouped = routes.reduce<Record<string, Route[]>>((acc, route) => {
    const key = route.from_area;
    if (!acc[key]) acc[key] = [];
    acc[key].push(route);
    return acc;
  }, {});

  return (
    <>
      {Object.entries(grouped).map(([area, areaRoutes]) => (
        <section key={area} className="mb-6">
          <h2 className="font-semibold text-lg mb-2">{area}</h2>
          <div className="space-y-2">
            {areaRoutes.map((route) => (
              <div key={route.id} className="border rounded-lg p-3">
                <div className="flex justify-between items-start">
                  <div>
                    <p className="font-medium capitalize">{route.transport_type}</p>
                    <p className="text-sm text-gray-600">
                      to {route.to_area}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-green-700">
                      R{route.estimated_cost ?? '—'}
                    </p>
                    <p className="text-xs text-gray-500">
                      {route.estimated_duration_min ?? '—'} min
                    </p>
                  </div>
                </div>
                {route.notes && (
                  <p className="text-xs text-gray-500 mt-2">{route.notes}</p>
                )}
              </div>
            ))}
          </div>
        </section>
      ))}

      <section className="mt-8">
        <h2 className="font-semibold text-lg mb-3">Latest reports</h2>
        {reports.length === 0 ? (
          <p className="text-gray-500 text-sm mb-6">
            No reports yet. Be the first to report.
          </p>
        ) : (
          <div className="space-y-2 mb-6">
            {reports.map((r) => {
              const route = routes.find((rt) => rt.id === r.route_id);
              return (
                <div key={r.id} className="border rounded-lg p-3 text-sm">
                  <div className="flex justify-between">
                    <p className="font-medium">
                      {route
                        ? `${route.from_area} — ${route.transport_type}`
                        : 'Unknown route'}
                    </p>
                    <p className="text-xs text-gray-500">
                      {new Date(r.reported_at).toLocaleString()}
                    </p>
                  </div>
                  <p className="text-gray-600">
                    Crowding: <span className="capitalize">{r.crowding_level}</span>
                    {r.delay_minutes > 0 && ` · Delay: ${r.delay_minutes} min`}
                  </p>
                  {r.comment && (
                    <p className="text-gray-500 mt-1">{r.comment}</p>
                  )}
                </div>
              );
            })}
          </div>
        )}

        <ReportForm
          routes={routes.map((r) => ({
            id: r.id,
            from_area: r.from_area,
            transport_type: r.transport_type,
          }))}
        />
      </section>
    </>
  );
}

export default function CommutePage() {
  return (
    <main className="max-w-md mx-auto p-4 pb-24">
      <h1 className="text-2xl font-bold mb-2">Commute to Rosslyn</h1>
      <p className="text-gray-600 mb-4">
        Taxi, bus, and train options from northern Pretoria townships.
      </p>

      <MapWrapper />

      <Suspense fallback={<p className="text-gray-500 py-4">Loading routes...</p>}>
        <CommuteContent />
      </Suspense>
    </main>
  );
}
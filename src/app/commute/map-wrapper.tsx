'use client';

import dynamic from 'next/dynamic';

const RouteMap = dynamic(() => import('./route-map'), {
  ssr: false,
  loading: () => <div className="h-64 w-full bg-gray-100 rounded-lg" />,
});

export default function MapWrapper() {
  return <RouteMap />;
}
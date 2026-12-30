export default function Home() {
  return (
    <main className="max-w-md mx-auto p-4 py-8">
      <h1 className="text-3xl font-bold mb-4">Rosslyn Commuter</h1>
      <p className="text-gray-600 mb-6">
        Information for workers commuting to the Rosslyn automotive cluster from
        Mabopane, Soshanguve, and Ga-Rankuwa.
      </p>

      <div className="space-y-3">
        <a
          href="/commute"
          className="block border rounded-lg p-4 hover:bg-gray-50"
        >
          <h2 className="font-semibold">Commute</h2>
          <p className="text-sm text-gray-600">
            Taxi, bus, and train routes, costs, and real-time reports
          </p>
        </a>

        <a
          href="/carpool"
          className="block border rounded-lg p-4 hover:bg-gray-50"
        >
          <h2 className="font-semibold">Carpool</h2>
          <p className="text-sm text-gray-600">
            Share a ride with neighbours going to Rosslyn
          </p>
        </a>
      </div>
    </main>
  );
}

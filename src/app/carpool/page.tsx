export const dynamic = 'force-dynamic';
import { createClient } from '@/lib/supabase/server';
import CarpoolForm from './carpool-form';

interface CarpoolPost {
  id: string;
  user_id: string;
  from_area: string;
  to_area: string;
  departure_time: string;
  seats_available: number | null;
  contact_whatsapp: string;
  created_at: string;
}

async function getPosts(): Promise<CarpoolPost[]> {
  const supabase = await createClient();
  const { data } = await supabase
    .from('carpool_posts')
    .select('*')
    .order('created_at', { ascending: false })
    .limit(30);

  return data ?? [];
}

export default async function CarpoolPage() {
  const posts = await getPosts();

  return (
    <main className="max-w-md mx-auto p-4 pb-24">
      <h1 className="text-2xl font-bold mb-2">Carpool to Rosslyn</h1>
      <p className="text-gray-600 mb-6">
        Share a ride with neighbours commuting to the Rosslyn industrial area.
      </p>

      <CarpoolForm />

      <h2 className="font-semibold text-lg mt-8 mb-3">Open rides</h2>
      {posts.length === 0 ? (
        <p className="text-gray-500 text-sm">No rides posted yet.</p>
      ) : (
        <div className="space-y-2">
          {posts.map((post) => {
            const message = encodeURIComponent(
              `Hi, I saw your carpool post from ${post.from_area} to ${post.to_area} at ${post.departure_time}. Is a seat still available?`
            );
            const waLink = `https://wa.me/${post.contact_whatsapp}?text=${message}`;

            return (
              <div key={post.id} className="border rounded-lg p-3">
                <div className="flex justify-between items-start">
                  <div>
                    <p className="font-medium">
                      {post.from_area} → {post.to_area}
                    </p>
                    <p className="text-sm text-gray-600">
                      Departs {post.departure_time}
                    </p>
                    {post.seats_available !== null && (
                      <p className="text-xs text-gray-500">
                        {post.seats_available} seat
                        {post.seats_available === 1 ? '' : 's'} available
                      </p>
                    )}
                  </div>
                  <a
                    href={waLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-green-600 text-white text-sm px-3 py-1.5 rounded font-medium whitespace-nowrap"
                  >
                    WhatsApp
                  </a>
                </div>
                <p className="text-xs text-gray-400 mt-2">
                  Posted {new Date(post.created_at).toLocaleDateString()}
                </p>
              </div>
            );
          })}
        </div>
      )}
    </main>
  );
}
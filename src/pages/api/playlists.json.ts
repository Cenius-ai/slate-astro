import { getCollection } from "astro:content";

export const prerender = true;

export async function GET() {
  const playlists = await getCollection("playlists");
  const data = playlists
    .sort((a, b) => (a.data.order ?? 0) - (b.data.order ?? 0))
    .map((p) => ({
      slug: p.slug,
      title: p.data.title,
      description: p.data.description,
      featured: p.data.featured,
      thumbnail: p.data.thumbnail,
      videoCount: p.data.videos.length,
      videos: p.data.videos,
    }));

  return new Response(JSON.stringify(data, null, 2), {
    headers: { "Content-Type": "application/json" },
  });
}

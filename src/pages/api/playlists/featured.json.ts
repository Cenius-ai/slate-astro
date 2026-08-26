import { getCollection } from "astro:content";

export const prerender = true;

export async function GET() {
  const playlists = await getCollection("playlists");
  const featured = playlists
    .filter((p) => p.data.featured)
    .sort((a, b) => (a.data.order ?? 0) - (b.data.order ?? 0))
    .map((p) => ({
      slug: p.slug,
      title: p.data.title,
      description: p.data.description,
      thumbnail: p.data.thumbnail,
      videoCount: p.data.videos.length,
      videos: p.data.videos,
    }));

  return new Response(JSON.stringify(featured, null, 2), {
    headers: { "Content-Type": "application/json" },
  });
}

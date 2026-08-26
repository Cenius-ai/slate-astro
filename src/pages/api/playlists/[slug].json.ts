import { getCollection } from "astro:content";

export async function getStaticPaths() {
  const playlists = await getCollection("playlists");
  return playlists.map((p) => ({ params: { slug: p.slug } }));
}

export async function GET({ params }: { params: { slug: string } }) {
  const playlists = await getCollection("playlists");
  const playlist = playlists.find((p) => p.slug === params.slug);

  if (!playlist) {
    return new Response(JSON.stringify({ error: "Not found" }), {
      status: 404,
      headers: { "Content-Type": "application/json" },
    });
  }

  const data = {
    slug: playlist.slug,
    title: playlist.data.title,
    description: playlist.data.description,
    featured: playlist.data.featured,
    thumbnail: playlist.data.thumbnail,
    videos: playlist.data.videos,
  };

  return new Response(JSON.stringify(data, null, 2), {
    headers: { "Content-Type": "application/json" },
  });
}

import { z, defineCollection } from 'astro:content';

const videoSchema = z.object({
  youtubeId: z.string().length(11),
  title: z.string().min(1),
  duration: z.string().optional(),
});

const playlistCollection = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string().min(1),
    description: z.string().min(1),
    thumbnail: z.string(),
    featured: z.boolean().default(false),
    order: z.number().default(0),
    tags: z.array(z.string()).default([]),
    videos: z.array(videoSchema).min(1),
  }),
});

export const collections = {
  playlists: playlistCollection,
};

import { getCollection } from 'astro:content';

export async function getFeaturedExperiences() {
  const entries = await getCollection('experiences');

  return entries
    .filter(({ data }) => data.cardOrder !== undefined)
    .sort((a, b) => (a.data.cardOrder ?? 0) - (b.data.cardOrder ?? 0));
}

import { getCollection, type CollectionEntry } from 'astro:content';

export type Expert = CollectionEntry<'experts'>;

export async function getExperts(): Promise<Expert[]> {
  const experts = await getCollection('experts');
  return experts.sort((a, b) => b.data.joined.valueOf() - a.data.joined.valueOf());
}

export function expertInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  const first = parts[0] ?? '';
  const last = parts.length > 1 ? (parts[parts.length - 1] ?? '') : '';
  const letters = first.charAt(0) + (last ? last.charAt(0) : first.charAt(1));
  return letters.toLocaleUpperCase('fr-FR');
}

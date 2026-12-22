import { getCollection, type CollectionEntry } from 'astro:content';

export type ProjectEntry = CollectionEntry<'projects'>;

export function getProjectSlug(entry: ProjectEntry): string {
  return entry.id.replace(/\/index$/, '');
}

export async function getOrderedProjects(): Promise<ProjectEntry[]> {
  const entries = await getCollection('projects');
  return entries.sort((a, b) => {
    if (a.data.order !== b.data.order) {
      return a.data.order - b.data.order;
    }
    return a.data.title.ro.localeCompare(b.data.title.ro, 'ro');
  });
}

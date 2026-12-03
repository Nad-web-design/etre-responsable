import { getCollection } from 'astro:content';
import { CATEGORIES } from './config';

export function formaterDate(date: Date): string {
  return date.toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' });
}

export function tempsDeLecture(texte: string = ''): number {
  const mots = texte.split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(mots / 200));
}

export function infosCategorie(nom: string) {
  return CATEGORIES.find((c) => c.nom === nom) ?? CATEGORIES[0];
}

// Tous les articles publiés (sans les brouillons), du plus récent au plus ancien.
export async function articlesPublies() {
  const articles = await getCollection('articles', ({ data }) => !data.brouillon);
  return articles.sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
}

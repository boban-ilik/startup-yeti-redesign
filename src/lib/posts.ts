// Shapes WordPress posts (from fetchPosts) into the small rows the Summit lists render.
// No data is invented: WordPress has no subtopics, popularity or read time for listings,
// so rows carry only date, category, title and a plain-text excerpt.

export interface PostRow {
  slug: string;
  url: string;
  title: string;
  summary: string;
  date: string;
  categoryName: string;
  categorySlug: string;
}

export function plainText(html: string): string {
  return html
    .replace(/<[^>]*>/g, ' ')
    .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n)))
    .replace(/&#x([0-9a-f]+);/gi, (_, n) => String.fromCodePoint(parseInt(n, 16)))
    .replace(/&nbsp;/g, ' ')
    .replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    // &amp; last, so "&amp;quot;" stays the literal text "&quot;" instead of becoming a quote.
    .replace(/&amp;/g, '&')
    .replace(/\[\s*…\s*\]|\[&hellip;\]|\[\.\.\.\]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

export function clip(text: string, max = 170): string {
  if (text.length <= max) return text;
  const cut = text.slice(0, max);
  return cut.slice(0, cut.lastIndexOf(' ')).replace(/[,;:.\s]+$/, '') + '...';
}

export function toRow(post: any): PostRow {
  const cat = post.categories?.nodes?.[0] ?? { name: 'Article', slug: 'uncategorized' };
  return {
    slug: post.slug,
    url: `/${cat.slug}/${post.slug}`,
    title: post.title,
    summary: clip(plainText(post.excerpt ?? '')),
    date: post.date,
    categoryName: cat.name,
    categorySlug: cat.slug,
  };
}

export const shortDate = (d: string) =>
  new Date(d).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC' });

export const longDate = (d: string) =>
  new Date(d).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });

import { posts, type Post } from "@/data/posts";

export type { Post };

export function getPosts(): Post[] {
  return posts;
}

export function getPost(slug: string): Post | null {
  return posts.find((post) => post.slug === slug) ?? null;
}

export function getRelatedPosts(slug: string, limit = 3): Post[] {
  const current = getPost(slug);
  if (!current) return [];
  return posts
    .filter((p) => p.slug !== slug)
    .filter((p) => p.tags.some((tag) => current.tags.includes(tag)))
    .slice(0, limit);
}
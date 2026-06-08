import Link from "next/link";
import Image from "next/image";
import { Post } from "@/lib/blog";
import Badge from "../ui/Badge";

export default function BlogCard({ post, index = 0 }: { post: Post; index?: number }) {
const delay = ((index + 1) * 0.15).toFixed(2)
  return (
    <Link href={`/blog/${post.slug}`} className="group" data-animation="fadeInUp" data-delay={delay}>
      <article>
        <div className="relative aspect-4/3 overflow-hidden rounded-xl mb-6 bg-zinc-100 dark:bg-zinc-800">
          <Image
            src={post.cover}
            alt={post.title}
            fill
            loading="eager"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw"
            className="object-cover group-hover:scale-105 transition-transform duration-500"
          />
        </div>
        <div className="flex gap-2 mb-4">
          {post.tags.map((tag) => (
            <Badge variant="light" key={tag}>
              {tag}
            </Badge>
          ))}
        </div>
        <h2 className="text-xl font-semibold mb-2 underline-offset-4 decoration-[0.05rem] decoration-dotted group-hover:text-primary group-hover:underline transition-colors">
          {post.title}
        </h2>
        <p className="text-zinc-700 dark:text-zinc-300 line-clamp-2 mb-3">{post.excerpt}</p>
        <div className="flex items-center gap-2 text-xs text-zinc-600 dark:text-zinc-400">
          <span>{post.publishedAt}</span>
          <span>·</span>
          <span>{post.readTime}</span>
        </div>
      </article>
    </Link>
  );
}
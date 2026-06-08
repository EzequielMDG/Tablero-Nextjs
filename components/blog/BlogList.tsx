import Link from "next/link";
import Image from "next/image";
import { Post } from "@/lib/blog";
import Badge from "../ui/Badge";

export default function BlogList({ posts }: { posts: Post[] }) {
  return (
    <div className="flex flex-col divide-y divide-zinc-100 dark:divide-zinc-800">
      {posts.map((post) => (
        <Link key={post.slug} href={`/blog/${post.slug}`} className="group py-8 flex flex-col md:flex-row gap-6 md:gap-12" data-animation="fadeInUp" data-delay="0.15">
          <div className="relative w-full md:w-64 shrink-0 h-96 md:h-64 overflow-hidden rounded-xl bg-zinc-100">
            <Image
              src={post.cover}
              alt={post.title}
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              className="object-cover group-hover:scale-105 transition-transform duration-500"
            />
          </div>
          <div className="flex flex-col justify-center">
            <div className="flex gap-2 mb-4">
              {post.tags.map((tag) => (
                <Badge key={tag} variant="light">
                  {tag}
                </Badge>
              ))}
            </div>
            <h2 className="text-2xl font-semibold mb-2 underline-offset-4 decoration-[0.05rem] decoration-dotted group-hover:text-primary group-hover:underline transition-colors">
              {post.title}
            </h2>
            <p className="text-zinc-700 dark:text-zinc-300 line-clamp-2 mb-4">{post.excerpt}</p>
            <div className="flex items-center gap-2 text-xs text-zinc-600 dark:text-zinc-300">
              <span>{post.author}</span>
              <span>·</span>
              <span>{post.publishedAt}</span>
              <span>·</span>
              <span>{post.readTime}</span>
            </div>
          </div>
        </Link>
      ))}
    </div>
  );
}
import { Post } from "@/lib/blog";
import BlogCard from "./BlogCard";

export default function BlogGrid({ posts }: { posts: Post[] }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-4 gap-y-12">
      {posts.map((post, index) => (
        <BlogCard key={post.slug} post={post}  index={index}/>
      ))}
    </div>
  );
}
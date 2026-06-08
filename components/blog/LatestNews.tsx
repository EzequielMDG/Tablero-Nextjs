"use client"
import { getPosts } from "@/lib/blog";
import BlogCard from "./BlogCard";
import ButtonHoverText from "@/components/ui/buttons/ButtonHoverText";
import Badge from "@/components/ui/Badge";
import { StarFourIcon } from "@phosphor-icons/react";

export default function LatestNews() {
  const posts = getPosts();
  const latestPosts = posts.slice(0, 3);

  return (
    <section className="relative">
        <div className="max-w-7xl mx-auto px-4 lg:px-8 py-16 lg:py-24">
          <div className="flex flex-col md:flex-row gap-4 md:items-end justify-between mb-12">
            <div className="flex-grow">
              <div className="mb-4">
              <Badge className="gap-1">
               <StarFourIcon size={14} weight="fill" /> Our blog
              </Badge>
            </div>
            <h2 data-animation="fadeInUp" data-delay="0.15" className="text-4xl lg:text-5xl font-semibold tracking-tight">Latest news & insights</h2>
            </div>
            <div data-animation="fadeInUp" data-delay="0.30">
              <ButtonHoverText href="/blog/grid" size="default" className="bg-zinc-100 dark:bg-zinc-800 hover:bg-primary text-zinc-900 dark:text-zinc-100 hover:text-white">
                View blog
              </ButtonHoverText>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {latestPosts.map((post,index) => (
              <BlogCard key={post.slug} post={post} index={index} />
            ))}
          </div>
        </div>
      </section>
  );
}
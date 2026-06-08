import CallToActionNewsletter from "@/components/call-to-action/CallToActionNewsletter";
import Badge from "@/components/ui/Badge";
import { getPost, getPosts, getRelatedPosts } from "@/lib/blog";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

export function generateStaticParams() {
  return getPosts().map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};
  return { title: post.title, description: post.excerpt };
}

export default async function BlogDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  const related = getRelatedPosts(slug);

  return (
    <>
      <section className="relative pt-24">
        <div className="max-w-5xl mx-auto py-16 lg:py-24 px-4 lg:px-8">
          <h1 data-animation="fadeInUp" data-delay="0.15" className="text-5xl lg:text-6xl font-semibold mb-7">{post.title}</h1>
          <div data-animation="fadeInUp" data-delay="0.30" className="flex gap-2 mb-4">
            {post.tags.map((tag) => (
              <Badge key={tag} variant="light">
                {tag}
              </Badge>
            ))}
          </div>

          <div data-animation="fadeInUp" data-delay="0.45" className="flex items-center gap-3 text-sm text-zinc-600 dark:text-zinc-300 mb-10">
            <span>{post.author}</span>
            <span>·</span>
            <span>{post.publishedAt}</span>
            <span>·</span>
            <span>{post.readTime}</span>
          </div>

          <div data-animation="fadeInUp" data-delay="0.15" className="relative aspect-video overflow-hidden rounded-2xl mb-12 bg-zinc-100 dark:bg-zinc-800">
            <Image 
            src={post.cover} 
            alt={post.title} 
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw"
             className="object-cover" />
          </div>

          <div data-animation="fadeInUp" data-delay="0.30"
            className="prose prose-zinc dark:prose-invert max-w-none"
            dangerouslySetInnerHTML={{ __html: post.content }}
          />

          {related.length > 0 && (
            <div className="mt-16 pt-16 border-t border-zinc-100 dark:border-zinc-800">
              <h3 data-animation="fadeInUp" data-delay="0.15" className="text-3xl lg:text-4xl font-semibold mb-6">Related Posts</h3>
              <div data-animation="fadeInUp" data-delay="0.30" className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                {related.map((r) => (
                  <Link key={r.slug} href={`/blog/${r.slug}`} className="group">
                    <div className="relative h-64 overflow-hidden rounded-xl mb-4 bg-zinc-100 dark:bg-zinc-800">
                      <Image 
                      src={r.cover} 
                      alt={r.title} 
                      fill 
                      loading="eager"
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw"
                      className="object-cover group-hover:scale-105 transition-transform duration-500" />
                    </div>
                    <h5 className="text-xl font-semibold mb-2 underline-offset-4 decoration-[0.05rem] decoration-dotted group-hover:text-primary group-hover:underline transition-colors">
                      {r.title}
                    </h5>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
      <CallToActionNewsletter/>
    </>

  );
}
import { getPosts } from "@/lib/blog";
import BlogGrid from "@/components/blog/BlogGrid";
import ViewToggle from "@/components/blog/ViewToggle";
import PageHeader from "@/components/page-header/PageHeader";
import CallToActionNewsletter from "@/components/call-to-action/CallToActionNewsletter";

export const metadata = { title: "Blog" };

export default function BlogGridPage() {
  const posts = getPosts();
  return (
    <>
      <PageHeader
        title="Latest News & Insights"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Blog" },
          { label: "Grid" },
        ]}
      />
      <div className="flex items-center justify-center relative -mt-6">
          <ViewToggle current="grid" />
        </div>
      <section className="relative">
        <div className="max-w-7xl mx-auto px-4 lg:px-8 py-16 lg:py-24">
        <BlogGrid posts={posts} />
        </div>
      </section>
      <CallToActionNewsletter/>
    </>

  );
}
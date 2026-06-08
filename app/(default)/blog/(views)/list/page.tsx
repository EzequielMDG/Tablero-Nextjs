import { getPosts } from "@/lib/blog";
import BlogList from "@/components/blog/BlogList";
import ViewToggle from "@/components/blog/ViewToggle";
import PageHeader from "@/components/page-header/PageHeader";
import CallToActionNewsletter from "@/components/call-to-action/CallToActionNewsletter";

export const metadata = { title: "Blog" };

export default function BlogListPage() {
  const posts = getPosts();
  return (
    <>
     <PageHeader
            title="Latest News & Insights"
            breadcrumbs={[
              { label: "Home", href: "/" },
              { label: "Blog" },
              { label: "List" },
            ]}
          />
          <div className="flex items-center justify-center -mt-6 relative">
        <ViewToggle current="list" />
      </div>
    <section className="relative">
      <div className="max-w-5xl mx-auto px-4 lg:px-8 py-16 lg:py-24">
        <BlogList posts={posts}/>
      </div>
    </section>
    <CallToActionNewsletter/>
    </>

  );
}
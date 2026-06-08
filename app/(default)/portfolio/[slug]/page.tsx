import CallToActionModern from "@/components/call-to-action/CallToActionModern";
import Badge from "@/components/ui/Badge";
import { getProject, getProjects, getRelatedProjects } from "@/lib/portfolio";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";


export function generateStaticParams() {
  return getProjects().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  return { title: project.title, description: project.description };
}

export default async function PortfolioDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const related = getRelatedProjects(slug);

  return (
    <>
      <section className="relative pt-24">
        <div className="max-w-5xl mx-auto px-4 lg:px-8 py-16 lg:py-24">


          {/* header */}
          <div className="mb-10 gap-4">
            <div className="mb-4" data-animation="fadeInUp" data-delay="0.15">
              <Badge variant="light">
                {project.category}
              </Badge>
            </div>

            <h1 data-animation="fadeInUp" data-delay="0.30" className="text-5xl lg:text-6xl mb-7 font-semibold">
              {project.title}
            </h1>
            <p data-animation="fadeInUp" data-delay="0.45" className="text-lg max-w-2xl">{project.description}</p>
          </div>

          {/* cover */}
          <div data-animation="fadeInUp" data-delay="0.15" className="relative aspect-video overflow-hidden rounded-2xl mb-12 bg-zinc-100">
            <Image
              fill
              src={project.cover}
              alt={project.title}
              sizes="(max-width: 1024px) 100vw, 1024px"
              className="object-cover"
              priority
            />
          </div>

          {/* meta strip */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 py-8 border-y border-zinc-100 dark:border-zinc-900 mb-16">
            <div data-animation="fadeInUp" data-delay="0.15">
              <p className="text-sm text-zinc-600 dark:text-zinc-300 mb-1">Client</p>
              <p className="font-medium">{project.client}</p>
            </div>
            <div data-animation="fadeInUp" data-delay="0.30">
              <p className="text-sm text-zinc-600 dark:text-zinc-300 mb-1">Year</p>
              <p className="font-medium">{project.year}</p>
            </div>
            <div data-animation="fadeInUp" data-delay="0.45">
              <p className="text-sm text-zinc-600 dark:text-zinc-300 mb-1">Services</p>
              <p className="font-medium">{project.services}</p>
            </div>
            <div data-animation="fadeInUp" data-delay="0.60">
              <p className="text-sm text-zinc-600 dark:text-zinc-300 mb-1">Tags</p>
              <p className="font-medium">{project.tags.join(", ")}</p>
            </div>
          </div>

          {/* long description */}
          <div data-animation="fadeInUp" data-delay="0.15"
            className="prose prose-zinc dark:prose-invert max-w-none mb-16"
            dangerouslySetInnerHTML={{ __html: project.longDescription }}
          >
          </div>

          {/* sub image 1 */}
          <div data-animation="fadeInUp" data-delay="0.15" className="relative aspect-video overflow-hidden rounded-2xl mb-4 bg-zinc-100">
            <Image
              fill
              sizes="(max-width: 1024px) 100vw, 1024px"
              src={project.images[0].src} alt={project.images[0].alt} className="w-full h-full object-cover" />
          </div>
          {project.images[0].caption && (
            <p data-animation="fadeInUp" data-delay="0.30" className="text-xs text-zinc-600 dark:text-zinc-400 text-center mb-16">{project.images[0].caption}</p>
          )}

          {/* what we did */}
          <div className="mb-16">
            <h2 data-animation="fadeInUp" data-delay="0.15" className="text-2xl font-medium mb-6">What We Did</h2>
            <ul data-animation="fadeInUp" data-delay="0.30" className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {project.whatWeDid.map((item, i) => (
                <li key={i} className="flex items-center gap-3 text-zinc-600 dark:text-zinc-300">
                  <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-primary shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* sub image 2 */}
          <div data-animation="fadeInUp" data-delay="0.15" className="relative aspect-video overflow-hidden rounded-2xl mb-4 bg-zinc-100">
            <Image
              fill
              sizes="(max-width: 1024px) 100vw, 1024px"
              src={project.images[1].src} alt={project.images[1].alt} className="w-full h-full object-cover" />
          </div>
          {project.images[1].caption && (
            <p data-animation="fadeInUp" data-delay="0.30" className="text-xs text-zinc-600 dark:text-zinc-400 text-center mb-16">{project.images[1].caption}</p>
          )}

          {/* feedback quote */}
          <div className="max-w-2xl mx-auto" data-animation="fadeInUp" data-delay="0.15">
            <blockquote className="border-l-2 border-primary pl-8 py-2 mb-20">
              <p className="text-2xl leading-relaxed mb-4">{project.feedback.quote}</p>
              <footer>
                <p className="text-lg font-medium">{project.feedback.author}</p>
                <p className="text-sm text-zinc-600 dark:text-zinc-300">{project.feedback.position}</p>
              </footer>
            </blockquote>
          </div>

          {/* related projects */}
          {related.length > 0 && (
            <div className="pt-10 border-t border-zinc-100 dark:border-zinc-900">
              <h3 className="text-3xl font-semibold mb-8" data-animation="fadeInUp" data-delay="0.15">Related Projects</h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6" data-animation="fadeInUp" data-delay="0.30">
                {related.map((r) => (
                  <Link key={r.slug} href={`/portfolio/${r.slug}`} className="group">
                    <div className="relative aspect-[4/3] overflow-hidden rounded-xl mb-4 bg-zinc-100 dark:bg-zinc-900">
                      <Image
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 420px"
                        src={r.cover}
                        alt={r.title}
                        className="w-full h-full object-cover group-hover:scale-125 transition-transform duration-500"
                      />
                      
                    </div>
                    <h3 className="font-semibold text-xl mb-2">{r.title}</h3>
                    <Badge variant="light">
                      {r.category}
                      </Badge>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>

      </section>
      <CallToActionModern />
    </>

  );
}
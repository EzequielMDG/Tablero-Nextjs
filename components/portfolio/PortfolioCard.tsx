import Link from "next/link";
import { Project } from "@/lib/portfolio";
import Image from "next/image";
import { ArrowUpRightIcon } from "@phosphor-icons/react";
import Badge from "../ui/Badge";

export default function PortfolioCard({ project }: { project: Project }) {
  return (
    <Link
      href={`/portfolio/${project.slug}`}
      className="group relative block overflow-hidden"
      data-category={project.category}
    >
      {/* image */}
      <div className="relative aspect-4/3 rounded-2xl overflow-hidden">
        <Image
        fill
    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw"
          src={project.cover}
          alt={project.title}
          loading="eager"
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
              {/* hover overlay */}
      <div className="absolute inset-0 bg-zinc-900/80 flex flex-col items-center justify-center p-6 opacity-0 group-hover:opacity-100 transition-opacity duration-400">
        <div className="translate-y-4 group-hover:translate-y-0 transition-transform duration-400">
            <span className="size-12 flex items-center justify-center rounded-full bg-white text-zinc-900">
            <ArrowUpRightIcon size={32} />
          </span>
        </div>
      </div>
      </div>
      {/* default label below image */}
      <div className="px-4 pt-6">
         <h3 className="font-semibold text-xl capitalize mb-3">{project.title}</h3>
         <Badge variant="light">
          {project.category}
          </Badge>    
      </div>
    </Link>
  );
}
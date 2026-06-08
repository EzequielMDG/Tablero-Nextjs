"use client"

import { getProjects } from "@/lib/portfolio";
import PortfolioCard from "./PortfolioCard";
import ButtonHoverText from "../ui/buttons/ButtonHoverText";

export default function LatestProjects2() {
    const projects = getProjects().slice(0, 2);

    return (
        <section className="relative bg-zinc-50 dark:bg-zinc-900 overflow-hidden">
            {/**Content*/}
            <div className="max-w-7xl mx-auto px-4 lg:px-8 py-20 relative">
                <div data-animation="fadeInUp" className="flex flex-col md:flex-row md:items-center md:justify-between mb-4 gap-4">
                    <h2 className="text-4xl lg:text-5xl font-semibold tracking-tight mb-3 md:mb-0">Latest Projects</h2>
                    <div>
                        <ButtonHoverText size="default" href="/portfolio/3-cols" className="bg-white text-zinc-900 hover:text-primary">
                            View All Projects
                        </ButtonHoverText>
                    </div>
                </div>
                <div className="flex flex-wrap -mx-4" data-animation="fadeInUp">
                    {projects.map((project) => (
                        <div key={project.slug} className="portfolio-item w-full md:w-6/12 px-4 mt-8">
                            <PortfolioCard project={project} />
                        </div>
                    ))}
                </div>
            </div>

        </section>
    );
}
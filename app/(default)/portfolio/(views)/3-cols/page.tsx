import { getProjects, getAllCategories } from "@/lib/portfolio";
import IsotopeFilter from "@/components/portfolio/IsotopeFilter";
import PortfolioViewToggle from "@/components/portfolio/ViewToggle";
import PageHeader from "@/components/page-header/PageHeader";
import CallToActionModern from "@/components/call-to-action/CallToActionModern";

export const metadata = { title: "Portfolio" };

export default function Portfolio3Cols() {
    const projects = getProjects();
    const categories = getAllCategories();

    return (
        <>
            <PageHeader
                title="Where creativity meets functionality"
                breadcrumbs={[
                    { label: "Home", href: "/" },
                    { label: "Portfolio" },
                    { label: "3 Cols" },
                ]}
            />
            <div className="flex items-center justify-center relative z-1 -mt-6 mb-12">
                <PortfolioViewToggle current="3-cols" />
            </div>
            <section className="max-w-7xl mx-auto px-4 lg:px-8 py-16 lg:py-24">
                <IsotopeFilter projects={projects} categories={categories} cols={3} />
            </section>
            <CallToActionModern/>
        </>

    );
}
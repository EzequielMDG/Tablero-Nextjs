import PageHeader from "@/components/page-header/PageHeader"
import TabbedContentAbout from "@/components/tabbed-content/TabbedContentAbout";
import TestimonialsTabbed from "@/components/testimonials/TestimonialsTabbed";
export default function PageComponentsTabbedContent() {
    return (
        <>
            <PageHeader
                title="Tabbed Content"
                breadcrumbs={[
                    { label: "Home", href: "/" },
                    { label: "Components" },
                    { label: "Tabbed Content" },
                ]}
            />
            <TabbedContentAbout/>
            <div className="bg-zinc-50 dark:bg-zinc-900">
                <TestimonialsTabbed/>
            </div>
        </>
    );
}
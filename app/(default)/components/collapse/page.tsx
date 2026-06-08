import CollapseFaq from "@/components/collapse/CollapseFaq";
import CollapseFeatureImage from "@/components/collapse/CollapseFeatureImage";
import PageHeader from "@/components/page-header/PageHeader"
export default function ComponentPageCollapse() {
    return (
        <>
            <PageHeader
                title="Collapse"
                breadcrumbs={[
                    { label: "Home", href: "/" },
                    { label: "Components" },
                    { label: "Collapse" },
                ]}
            />
            <CollapseFeatureImage/>
            <CollapseFaq/>
        </>
    );
}
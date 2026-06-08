"use client" 
import CollapseFeatureImage from "@/components/collapse/CollapseFeatureImage";
import FeatureImageAbout from "@/components/features/image/FeatureImageAbout";
import FeatureImageAbout2 from "@/components/features/image/FeatureImageAbout2";
import FeatureImageDefault from "@/components/features/image/FeatureImageDefault";
import FeatureImage from "@/components/features/image/FeaturesImage";
import PageHeader from "@/components/page-header/PageHeader"
export default function PageFeatureImage() {
    return (
        <>
            <PageHeader
                title="Feature Image Sections"
                breadcrumbs={[
                    { label: "Home", href: "/" },
                    { label: "Components" },
                    { label: "Feature Image" },
                ]}
            />
            <FeatureImageDefault/>
            <FeatureImage/>
            <FeatureImageAbout/>
            <FeatureImageAbout2/>
            <CollapseFeatureImage/>
        </>
    );
}
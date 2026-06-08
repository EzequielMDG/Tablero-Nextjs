"use client"
import CompanyHistory from "@/components/others/CompanyHistory";
import OurProcess from "@/components/others/OurProcess";
import PageHeader from "@/components/page-header/PageHeader"
export default function PageComponentsOthers() {
    return (
        <>
            <PageHeader
                title="Other Components"
                breadcrumbs={[
                    { label: "Home", href: "/" },
                    { label: "Components" },
                    { label: "Others" },
                ]}
            />
            <CompanyHistory/>
            <OurProcess/>
        </>
    );
}
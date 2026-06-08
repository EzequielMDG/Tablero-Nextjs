import FeatureIcons from "@/components/features/icons/FeatureIcons";
import FeatureIconServices from "@/components/features/icons/FeatureIconServices";
import FeatureIconServicesCenter from "@/components/features/icons/FeatureIconServicesCenter";
import FeatureIconValues from "@/components/features/icons/FeatureIconValues";
import PageHeader from "@/components/page-header/PageHeader"
export default function PageFeatureIcon() {
    return (
        <>
            <PageHeader
                title="Feature Icon"
                breadcrumbs={[
                    { label: "Home", href: "/" },
                    { label: "components" },
                    { label: "Feature Icon" },
                ]}
            />
            <FeatureIcons/>
            <FeatureIconServices/>
            <hr className="border-zinc-100 dark:border-zinc-800"/>
            <FeatureIconServicesCenter/>
             <hr className="border-zinc-100 dark:border-zinc-800"/>
             <FeatureIconValues/>
        </>
    );
}
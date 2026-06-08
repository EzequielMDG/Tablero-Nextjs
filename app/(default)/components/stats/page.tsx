import PageHeader from "@/components/page-header/PageHeader"
import StatNumbersModern from "@/components/stats/StatNumbersModern";
import StatsNumberDefault from "@/components/stats/StatsNumberDefault";
export default function PageComponentsStats() {
    return (
        <>
            <PageHeader
                title="Stats Numbers"
                breadcrumbs={[
                    { label: "Home", href: "/" },
                    { label: "Components" },
                    { label: "Stats" },
                ]}
            />
            <StatsNumberDefault/>
            <StatNumbersModern/>
        </>
    );
}
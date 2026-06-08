import PageHeader from "@/components/page-header/PageHeader"
import OurTeamDefault from "@/components/team/OurTeamDefault";
export default function PageComponentTeam() {
    return (
        <>
            <PageHeader
                title="Team"
                breadcrumbs={[
                    { label: "Home", href: "/" },
                    { label: "Components" },
                    { label: "Team" },
                ]}
            />
            <OurTeamDefault/>
        </>
    );
}
import ClientsDefault from "@/components/clients/ClientsDefault";
import ClientsSwiperMarquee from "@/components/clients/ClientsSwiperMarquee";
import PageHeader from "@/components/page-header/PageHeader"
export default function PageComponentClients() {
    return (
        <>
            <PageHeader
                title="Our Partners"
                breadcrumbs={[
                    { label: "Home", href: "/" },
                    { label: "Components" },
                    { label: "Clients" },
                ]}
            />
            <ClientsDefault/>
            <ClientsSwiperMarquee/>
        </>
    );
}
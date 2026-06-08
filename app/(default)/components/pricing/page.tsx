import RadioTypesPlans from "@/components/forms/RadioTypesPlans";
import PageHeader from "@/components/page-header/PageHeader"
import PricingDefault from "@/components/pricing/PricingDefault";
export default function PageComponentsStats() {
    return (
        <>
            <PageHeader
                title="Pricing Plans"
                breadcrumbs={[
                    { label: "Home", href: "/" },
                    { label: "Components" },
                    { label: "Pricing" },
                ]}
            />
            <section className="relative">
                  <div className="max-w-6xl mx-auto px-4 lg:px-8 py-16 lg:py-24">
                    <div className="mb-9 lg:mb-12 max-w-3xl mx-auto text-center" data-animation="fadeInUp">
                        <h2 className="text-4xl lg:text-5xl font-semibold tracking-tight">Simple pricing for your business</h2>
                        <p className="text-lg text-zinc-700 dark:text-zinc-400 mt-4">Choose the plan that’s right for you and your team.</p>
                    </div>
                    <PricingDefault/>
                  </div>
                </section>
            <section className="relative bg-zinc-50 dark:bg-zinc-900">
                <div className="max-w-2xl mx-auto px-4 lg:px-8 py-16 lg:py-24">
                    <RadioTypesPlans/>
                </div>
            </section>
        </>
    );
}
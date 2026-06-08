import CallToActionModern from "@/components/call-to-action/CallToActionModern";
import CollapseFaq from "@/components/collapse/CollapseFaq";
import PricingDefault from "@/components/pricing/PricingDefault";
import TestimonialWithStats from "@/components/testimonials/TestimonialWithStats";
export default function PagePlans() {
    return (
        <>
          <section className="relative pt-12">
                <div className="max-w-6xl mx-auto px-4 lg:px-8 py-16 lg:py-24">
                  <div className="mb-9 lg:mb-12 max-w-3xl mx-auto text-center" data-animation="fadeInUp">
                      <h2 className="text-4xl lg:text-5xl font-semibold tracking-tight">Simple pricing for your business</h2>
                      <p className="text-lg text-zinc-700 dark:text-zinc-400 mt-7">Choose the plan that’s right for you and your team.</p>
                  </div>
                  <PricingDefault/>
                </div>
              </section>
              <TestimonialWithStats/>
              <CollapseFaq/>
              <CallToActionModern/>
        </>
    );
}
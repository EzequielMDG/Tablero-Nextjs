import CallToActionDefault from "@/components/call-to-action/CallToActionDefault";
import ClientsSwiperMarquee from "@/components/clients/ClientsSwiperMarquee";
import CollapseFaq from "@/components/collapse/CollapseFaq";
import FeatureIconServices from "@/components/features/icons/FeatureIconServices";
import FeatureImageAbout2 from "@/components/features/image/FeatureImageAbout2";
import HeroDefault from "@/components/hero/HeroDefault";
import LatestProjects2 from "@/components/portfolio/LatestProjects2";
import PricingDefault from "@/components/pricing/PricingDefault";
import TestimonialSingle from "@/components/testimonials/TestimonialSingle";

export default function HomeCreative() {
  return (
    <>
    <HeroDefault/>
    <ClientsSwiperMarquee/>
    <FeatureImageAbout2/>
    <LatestProjects2/>
    <TestimonialSingle/>
    <div className="bg-zinc-50 dark:bg-zinc-900">
      <FeatureIconServices/>
    </div>
    <section className="relative">
      <div className="max-w-6xl mx-auto px-4 lg:px-8 py-16 lg:py-24">
        <div className="mb-9 lg:mb-12 max-w-3xl mx-auto text-center" data-animation="fadeInUp">
            <h2 className="text-4xl lg:text-5xl font-semibold">Simple pricing for your business</h2>
            <p className="text-lg text-zinc-500 dark:text-zinc-400 mt-4">Choose the plan that’s right for you and your team.</p>
        </div>
        <PricingDefault/>
      </div>
    </section>
    <div className="dark bg-zinc-900 text-white">
        <CollapseFaq/>
    </div>
    <CallToActionDefault/>
    </>
  );
}
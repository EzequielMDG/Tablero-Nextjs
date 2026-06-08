import LatestNews from "@/components/blog/LatestNews";
import CallToActionNewsletter from "@/components/call-to-action/CallToActionNewsletter";
import FeatureIcons from "@/components/features/icons/FeatureIcons";
import FeatureImage from "@/components/features/image/FeaturesImage";
import LatestProjects from "@/components/portfolio/LatestProjects";
import SwiperHero from "@/components/hero/HeroSwiper";
import TestimonialsSwiper from "@/components/testimonials/TestimonialsSwiper";
import ClientsDefault from "@/components/clients/ClientsDefault";
export default function HomeDefault() {
  return (
    <>
    <SwiperHero />
    <FeatureIcons/>
   <FeatureImage/>
   <LatestProjects/>
   <TestimonialsSwiper/>
   <ClientsDefault/>
   <hr className="border-zinc-100 dark:border-zinc-800"/>
   <LatestNews/>
   <CallToActionNewsletter/>
    </>
    
  );
}

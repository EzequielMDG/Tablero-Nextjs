import PageHeader from "@/components/page-header/PageHeader"
import TestimonialsExtended from "@/components/testimonials/TestimonialsExtended";
import TestimonialSingle from "@/components/testimonials/TestimonialSingle";
import TestimonialsSplit from "@/components/testimonials/TestimonialsSplit";
import TestimonialsSwiper from "@/components/testimonials/TestimonialsSwiper";
import TestimonialsSwiperFull from "@/components/testimonials/TestimonialsSwiperFull";
import TestimonialsTabbed from "@/components/testimonials/TestimonialsTabbed";
import TestimonialWithStats from "@/components/testimonials/TestimonialWithStats";
export default function PageAbout() {
    return (
        <>
            <PageHeader
                title="Testimonials"
                breadcrumbs={[
                    { label: "Home", href: "/" },
                    { label: "Components" },
                    { label: "Testimonials" },
                ]}
            />
            <TestimonialsSplit/>
            <TestimonialsSwiper/>
            <TestimonialsTabbed/>
            <TestimonialsSwiperFull/>
            <TestimonialSingle/>
            <TestimonialWithStats/>
            <TestimonialsExtended/>
        </>
    );
}
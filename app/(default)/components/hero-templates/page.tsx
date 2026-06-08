import HeroAbout from "@/components/hero/HeroAbout";
import HeroDarkWithImage from "@/components/hero/HeroDarkWithImage";
import HeroDefault from "@/components/hero/HeroDefault";
import SwiperHero from "@/components/hero/HeroSwiper";
import HeroVideo from "@/components/hero/HeroVideo";
export default function PageHero() {
    return (
        <>
        
            <HeroVideo/>  
            <HeroDarkWithImage/>
            <HeroDefault/>
            <SwiperHero/>
            <HeroAbout/>  
        </>
    );
}
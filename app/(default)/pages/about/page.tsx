import CallToActionCareers from "@/components/call-to-action/CallToActionCareers";
import FeatureIconValues from "@/components/features/icons/FeatureIconValues";
import FeatureImageAboutHero from "@/components/hero/HeroAbout";
import CompanyHistory from "@/components/others/CompanyHistory";
import StatsNumberDefault from "@/components/stats/StatsNumberDefault";
import OurTeamDefault from "@/components/team/OurTeamDefault";
export default function PageAbout() {
    return (
        <>
            <FeatureImageAboutHero/>
            <FeatureIconValues/>
            <StatsNumberDefault/>
            <OurTeamDefault/>
            <CompanyHistory/>
            <CallToActionCareers/>
        </>
    );
}
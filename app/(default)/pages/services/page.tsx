import CallToActionTiny from "@/components/call-to-action/CallToActionTiny";
import CollapseFaq from "@/components/collapse/CollapseFaq";
import FeatureIconServicesCenter from "@/components/features/icons/FeatureIconServicesCenter";
export default function PageServices() {
    return (
        <>
        <div className="pt-12"></div>
            <FeatureIconServicesCenter/>
            <CollapseFaq/>
            <CallToActionTiny/>
        </>
    );
}
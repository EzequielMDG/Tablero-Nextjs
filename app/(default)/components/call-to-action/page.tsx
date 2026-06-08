import CallToActionCareers from "@/components/call-to-action/CallToActionCareers";
import CallToActionDefault from "@/components/call-to-action/CallToActionDefault";
import CallToActionImageBg from "@/components/call-to-action/CallToActionImageBg";
import CallToActionLink from "@/components/call-to-action/CallToActionLink";
import CallToActionModern from "@/components/call-to-action/CallToActionModern";
import CallToActionNewsletter from "@/components/call-to-action/CallToActionNewsletter";
import CallToActionTiny from "@/components/call-to-action/CallToActionTiny";
import PageHeader from "@/components/page-header/PageHeader"
export default function PageCallToAction() {
    return (
        <>
            <PageHeader
                title="Call to Action"
                breadcrumbs={[
                    { label: "Home", href: "/" },
                    { label: "Components" },
                    { label: "Call to Action" },
                ]}
            />
            <CallToActionDefault/>
            <CallToActionNewsletter/>
            <CallToActionTiny/>
            <CallToActionImageBg/>
            <CallToActionLink/>
            <CallToActionCareers/>
            <CallToActionModern/>
        </>
    );
}
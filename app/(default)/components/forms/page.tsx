import CheckboxTypes from "@/components/forms/CheckboxTypes";
import InputTypes from "@/components/forms/InputTypes";
import RadioTypes from "@/components/forms/RadioTypes";
import SelectTypes from "@/components/forms/SelectTypes";
import PageHeader from "@/components/page-header/PageHeader"
export default function PageComponentClients() {
    return (
        <>
            <PageHeader
                title="Form Elements"
                breadcrumbs={[
                    { label: "Home", href: "/" },
                    { label: "Components" },
                    { label: "Forms" },
                ]}
            />
            <InputTypes/>
            <RadioTypes/>
            <CheckboxTypes/>
            <SelectTypes/>
            
        </>
    );
}
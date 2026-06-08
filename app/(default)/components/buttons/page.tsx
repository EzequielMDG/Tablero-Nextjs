"use client"
import PageHeader from "@/components/page-header/PageHeader"
import Button from "@/components/ui/buttons/Button";
import ButtonHoverArrow from "@/components/ui/buttons/ButtonHoverArrow";
import ButtonHoverText from "@/components/ui/buttons/ButtonHoverText";
import { ArrowUpRightIcon, UserPlusIcon } from "@phosphor-icons/react";
export default function PageComponentClients() {
    return (
        <>
            <PageHeader
                title="Buttons"
                breadcrumbs={[
                    { label: "Home", href: "/" },
                    { label: "Components" },
                    { label: "Buttons" },
                ]}
            />
            <section className="relative">
                <div className="max-w-3xl mx-auto px-4 lg:px-8 py-16 lg:py-24">
                    <h2 className="text-2xl font-semibold tracking-tight mb-8">
                        Default button
                    </h2>
                    <div className="flex flex-wrap gap-3 items-center">
                        <Button size="small" className="bg-primary text-white hover:bg-primary-deep">
                            Small
                        </Button>
                        <Button size="default" className="bg-primary text-white hover:bg-primary-deep">
                            Default
                        </Button>
                        <Button size="large" className="bg-primary text-white hover:bg-primary-deep">
                            Large Button
                        </Button>
                         <Button size="large" className="w-full bg-primary text-white hover:bg-primary-deep">
                            Large Full Width
                        </Button>
                        <Button size="default" className="bg-orange-500 text-white hover:bg-orange-600">
                            Custom Color
                        </Button>
                        <Button size="default" className="border border-primary text-primary hover:border-primary hover:text-white hover:bg-primary">
                            Outline
                        </Button>
                         <Button href="/" size="default" className="border border-primary text-primary hover:border-primary hover:text-white hover:bg-primary">
                            Link
                        </Button>
                        <Button size="default" className="border border-primary text-primary hover:border-primary hover:text-white hover:bg-primary">
                          <UserPlusIcon size={16} />  Follow
                        </Button>
                        <Button size="default" className="border border-primary text-primary hover:border-primary hover:text-white hover:bg-primary">
                          Learn More 
                          <span className="size-6 rounded-full flex items-center justify-center bg-primary text-white group-hover:rotate-45 group-hover:bg-white group-hover:text-primary transition-all duration-300">
                            <ArrowUpRightIcon size={20} />
                          </span>
                        </Button>
                    </div>
                </div>
            </section>
            <section className="relative">
                <div className="max-w-3xl mx-auto px-4 lg:px-8 py-16 lg:py-24">
                    <h2 className="text-2xl font-semibold tracking-tight mb-8">
                        Button hover text
                    </h2>
                    <div className="flex flex-wrap gap-3 items-center">
                        <ButtonHoverText size="small" className="bg-primary text-white hover:bg-primary-deep">
                            Small
                        </ButtonHoverText>
                        <ButtonHoverText size="default" className="bg-primary text-white hover:bg-primary-deep">
                            Default
                        </ButtonHoverText>
                        <ButtonHoverText size="large" className="bg-primary text-white hover:bg-primary-deep">
                            Large Button
                        </ButtonHoverText>
                         <ButtonHoverText size="large" className="w-full bg-primary text-white hover:bg-primary-deep">
                            Large Full Width
                        </ButtonHoverText>
                        <ButtonHoverText size="default" className="bg-orange-500 text-white hover:bg-orange-600">
                            Custom Color
                        </ButtonHoverText>
                        <ButtonHoverText size="default" className="border border-primary text-primary hover:border-primary hover:text-white hover:bg-primary">
                            Outline
                        </ButtonHoverText>
                    </div>
                </div>
            </section>
             <section className="relative">
                <div className="max-w-3xl mx-auto px-4 lg:px-8 py-16 lg:py-24">
                    <h2 className="text-2xl font-semibold tracking-tight mb-8">
                        Button hover arrow
                    </h2>
                    <div className="flex flex-wrap gap-3 items-center">
                        <ButtonHoverArrow size="small" className="bg-primary text-white hover:bg-primary-deep">
                            Small
                        </ButtonHoverArrow>
                        <ButtonHoverArrow size="default" className="bg-primary text-white hover:bg-primary-deep">
                            Default
                        </ButtonHoverArrow>
                        <ButtonHoverArrow size="large" className="bg-primary text-white hover:bg-primary-deep">
                            Large Button
                        </ButtonHoverArrow>
                         <ButtonHoverArrow size="large" className="w-full bg-primary text-white hover:bg-primary-deep">
                            Large Full Width
                        </ButtonHoverArrow>
                        <ButtonHoverArrow size="default" className=" bg-orange-500 text-white hover:bg-orange-600">
                            Custom Color
                        </ButtonHoverArrow>
                        <ButtonHoverArrow size="default" className="border border-primary text-primary hover:border-primary hover:text-white hover:bg-primary">
                            Outline
                        </ButtonHoverArrow>
                    </div>
                </div>
            </section>
        </>
    );
}
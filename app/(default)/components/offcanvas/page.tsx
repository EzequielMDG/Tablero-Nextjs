"use client"
import PageHeader from "@/components/page-header/PageHeader"
import ButtonHoverText from "@/components/ui/buttons/ButtonHoverText";
import Offcanvas from "@/components/ui/Offcanvas";
import { XIcon } from "@phosphor-icons/react";
export default function ComponentOffcanvas() {
    return (
        <>
            <PageHeader
                title="Offcanvas"
                breadcrumbs={[
                    { label: "Home", href: "/" },
                    { label: "Components" },
                    { label: "Offcanvas" },
                ]}
            />

            <section className="relative">
                <div className="max-w-4xl mx-auto px-4 lg:px-8 py-16 border-b border-zinc-100 dark:border-zinc-900">
                    {/* Trigger */}
                    <ButtonHoverText
                        data-bs-target="#offcanvasDefaultRight"
                        data-bs-toggle="offcanvas"
                        className="bg-primary hover:bg-primary-deep text-white"
                    >
                        Right Offcanvas
                    </ButtonHoverText>
                </div>
            </section>
            <section className="relative">
                <div className="max-w-4xl mx-auto px-4 lg:px-8 py-16 border-b border-zinc-100 dark:border-zinc-900">
                    {/* Trigger */}
                    <ButtonHoverText
                        data-bs-target="#offcanvasDefaultLeft"
                        data-bs-toggle="offcanvas"
                        className="bg-primary hover:bg-primary-deep text-white"
                    >
                        Left Offcanvas
                    </ButtonHoverText>
                </div>
            </section>
            <section className="relative">
                <div className="max-w-4xl mx-auto px-4 lg:px-8 py-16 border-b border-zinc-100 dark:border-zinc-900">
                    {/* Trigger */}
                    <ButtonHoverText
                        data-bs-target="#offcanvasLargeRight"
                        data-bs-toggle="offcanvas"
                        className="bg-primary hover:bg-primary-deep text-white"
                    >
                       Large Right Offcanvas
                    </ButtonHoverText>
                </div>
            </section>
             <section className="relative">
                <div className="max-w-4xl mx-auto px-4 lg:px-8 py-16 border-b border-zinc-100 dark:border-zinc-900">
                    {/* Trigger */}
                    <ButtonHoverText
                        data-bs-target="#offcanvasLargeLeft"
                        data-bs-toggle="offcanvas"
                        className="bg-primary hover:bg-primary-deep text-white"
                    >
                       Large Left Offcanvas
                    </ButtonHoverText>
                </div>
            </section>

            {/* Offcanvas default right */}
            <Offcanvas id="offcanvasDefaultRight" size="default" position="right">
                <div className="flex flex-col h-full">

                    {/* Header */}
                    <div className="p-4 shrink-0 border-b border-stone-100 dark:border-stone-800 flex items-center justify-between">
                        <h5 className="text-lg">Offcanvas Title</h5>
                        <button
                        type="button"
                        className="cursor-pointer shrink-0 transition-opacity opacity-50 hover:opacity-100"
                        data-bs-dismiss="offcanvas"
                    >
                        <XIcon size={20} />
                    </button>
                    </div>

                    {/* Content */}
                    <div className="p-4 flex-grow overflow-y-auto">
                        Content...
                    </div>

                </div>
            </Offcanvas>
            {/* Offcanvas default left */}
            <Offcanvas id="offcanvasDefaultLeft" size="default" position="left">
                <div className="flex flex-col h-full">

                    {/* Header */}
                    <div className="p-4 shrink-0 border-b border-stone-100 dark:border-stone-800 flex items-center justify-between">
                        <h5 className="text-lg">Offcanvas Title</h5>
                        <button
                        type="button"
                        className="cursor-pointer shrink-0 transition-opacity opacity-50 hover:opacity-100"
                        data-bs-dismiss="offcanvas"
                    >
                        <XIcon size={20} />
                    </button>
                    </div>

                    {/* Content */}
                    <div className="p-4 flex-grow overflow-y-auto">
                        Content...
                    </div>

                </div>
            </Offcanvas>
             {/* Offcanvas large right */}
            <Offcanvas id="offcanvasLargeRight" size="large" position="right">
                <div className="flex flex-col h-full">

                    {/* Header */}
                    <div className="p-4 shrink-0 border-b border-stone-100 dark:border-stone-800 flex items-center justify-between">
                        <h5 className="text-lg">Offcanvas Title</h5>
                        <button
                        type="button"
                        className="cursor-pointer shrink-0 transition-opacity opacity-50 hover:opacity-100"
                        data-bs-dismiss="offcanvas"
                    >
                        <XIcon size={20} />
                    </button>
                    </div>

                    {/* Content */}
                    <div className="p-4 flex-grow overflow-y-auto">
                        Content...
                    </div>

                </div>
            </Offcanvas>
             {/* Offcanvas large right */}
            <Offcanvas id="offcanvasLargeLeft" size="large" position="left">
                <div className="flex flex-col h-full">

                    {/* Header */}
                    <div className="p-4 shrink-0 border-b border-stone-100 dark:border-stone-800 flex items-center justify-between">
                        <h5 className="text-lg">Offcanvas Title</h5>
                        <button
                        type="button"
                        className="cursor-pointer shrink-0 transition-opacity opacity-50 hover:opacity-100"
                        data-bs-dismiss="offcanvas"
                    >
                        <XIcon size={20} />
                    </button>
                    </div>

                    {/* Content */}
                    <div className="p-4 flex-grow overflow-y-auto">
                        Content...
                    </div>

                </div>
            </Offcanvas>

        </>
    )
}
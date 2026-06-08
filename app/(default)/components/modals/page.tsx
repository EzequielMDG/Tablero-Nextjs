"use client"

import PageHeader from "@/components/page-header/PageHeader"
import ButtonHoverText from "@/components/ui/buttons/ButtonHoverText";
import Modal from "@/components/ui/Modal";
import { XIcon } from "@phosphor-icons/react";
export default function ComponentModals() {
    return (
        <>
            <PageHeader
                title="Modals"
                breadcrumbs={[
                    { label: "Home", href: "/" },
                    { label: "Components" },
                    { label: "Modals" },
                ]}
            />
            <section className="relative border-b border-zinc-100 dark:border-zinc-900">
                <div className="max-w-4xl mx-auto px-4 lg:px-8 py-16">
                    <div className="mb-5">
                        <code className="text-sm">
                            <span className="text-zinc-500">size</span>=<span className="text-red-500">&quot;default&quot;</span>{" "}
                            <span className="text-zinc-500">position</span>=<span className="text-red-500">&quot;top&quot;</span>
                        </code>
                    </div>
                    {/* trigger */}
                    <ButtonHoverText
                        className="bg-primary text-white hover:bg-primary-deep"
                        size="default"
                        data-bs-toggle="modal"
                        data-bs-target="#modalDefault"
                    >
                        Default modal
                    </ButtonHoverText>
                </div>
            </section>
            <section className="relative border-b border-zinc-100 dark:border-zinc-900">
                <div className="max-w-4xl mx-auto px-4 lg:px-8 py-16">
                    <div className="mb-5">
                        <code className="text-sm">
                            <span className="text-zinc-500">size</span>=<span className="text-red-500">&quot;small&quot;</span>{" "}
                            <span className="text-zinc-500">position</span>=<span className="text-red-500">&quot;top&quot;</span>
                        </code>
                    </div>
                    {/* trigger */}
                    <ButtonHoverText
                        className="bg-primary text-white hover:bg-primary-deep"
                        size="default"
                        data-bs-toggle="modal"
                        data-bs-target="#modalSmall"
                    >
                        Small modal
                    </ButtonHoverText>
                </div>
            </section>
            <section className="relative border-b border-zinc-100 dark:border-zinc-900">
                <div className="max-w-4xl mx-auto px-4 lg:px-8 py-16">
                    <div className="mb-5">
                        <code className="text-sm">
                            <span className="text-zinc-500">size</span>=<span className="text-red-500">&quot;large&quot;</span>{" "}
                            <span className="text-zinc-500">position</span>=<span className="text-red-500">&quot;top&quot;</span>
                        </code>
                    </div>
                    {/* trigger */}
                    <ButtonHoverText
                        className="bg-primary text-white hover:bg-primary-deep"
                        size="default"
                        data-bs-toggle="modal"
                        data-bs-target="#modalLarge"
                    >
                        Large modal
                    </ButtonHoverText>
                </div>
            </section>
            <section className="relative border-b border-zinc-100 dark:border-zinc-900">
                <div className="max-w-4xl mx-auto px-4 lg:px-8 py-16">
                    <div className="mb-5">
                        <code className="text-sm">
                            <span className="text-zinc-500">size</span>=<span className="text-red-500">&quot;default&quot;</span>{" "}
                            <span className="text-zinc-500">position</span>=<span className="text-red-500">&quot;center&quot;</span>
                        </code>
                    </div>
                    {/* trigger */}
                    <ButtonHoverText
                        className="bg-primary text-white hover:bg-primary-deep"
                        size="default"
                        data-bs-toggle="modal"
                        data-bs-target="#modalCenter"
                    >
                        Centered modal + scroll
                    </ButtonHoverText>
                </div>
            </section>

            {/* modal default*/}
            <Modal id="modalDefault" size="default" position="top">
                <div className="flex border-b border-zinc-100 dark:border-zinc-800 gap-4 items-center justify-bewteen px-5 py-4">
                    <div className="flex-grow">
                        <h5 className="text-xl font-semibold">Default Title</h5>
                    </div>
                    <button
                        type="button"
                        className="cursor-pointer shrink-0 transition-opacity opacity-50 hover:opacity-100"
                        data-bs-dismiss="modal"
                    >
                        <XIcon size={20} />
                    </button>
                </div>
                <div className="px-5 py-4">
                    <p className="text-zinc-700 dark:text-zinc-300">
                        Lorem ipsum dolor sit amet consectetur adipiscing elit. Quisque faucibus ex sapien vitae pellentesque sem placerat. In id cursus mi pretium tellus duis convallis. Tempus leo eu aenean sed diam urna tempor. Pulvinar vivamus fringilla lacus nec metus bibendum egestas. Iaculis massa nisl malesuada lacinia integer nunc posuere. Ut hendrerit semper vel class aptent taciti sociosqu. Ad litora torquent per conubia nostra inceptos himenaeos.
                    </p>
                </div>
            </Modal>
            {/* modal small*/}
            <Modal id="modalSmall" size="small" position="top">
                <div className="flex border-b border-zinc-100 dark:border-zinc-800 gap-4 items-center justify-bewteen px-5 py-4">
                    <div className="flex-grow">
                        <h5 className="text-xl font-semibold">Small Title</h5>
                    </div>
                    <button
                        type="button"
                        className="cursor-pointer shrink-0 transition-opacity opacity-50 hover:opacity-100"
                        data-bs-dismiss="modal"
                    >
                        <XIcon size={20} />
                    </button>
                </div>
                <div className="px-5 py-4">
                    <p className="text-base text-zinc-700 dark:text-zinc-300">
                        Lorem ipsum dolor sit amet consectetur adipiscing elit. Quisque faucibus ex sapien vitae pellentesque sem placerat. In id cursus mi pretium tellus duis convallis. Tempus leo eu aenean sed diam urna tempor. Pulvinar vivamus fringilla lacus nec metus bibendum egestas. Iaculis massa nisl malesuada lacinia integer nunc posuere. Ut hendrerit semper vel class aptent taciti sociosqu. Ad litora torquent per conubia nostra inceptos himenaeos.
                    </p>
                </div>
            </Modal>
            {/* modal large*/}
            <Modal id="modalLarge" size="large" position="top">
                <div className="flex border-b border-zinc-100 dark:border-zinc-800 gap-4 items-center justify-bewteen px-5 py-4">
                    <div className="flex-grow">
                        <h5 className="text-xl font-semibold">Large Title</h5>
                    </div>
                    <button
                        type="button"
                        className="cursor-pointer shrink-0 transition-opacity opacity-50 hover:opacity-100"
                        data-bs-dismiss="modal"
                    >
                        <XIcon size={20} />
                    </button>
                </div>
                <div className="px-5 py-4">
                    <p className="text-xl text-zinc-700 dark:text-zinc-300">
                        Lorem ipsum dolor sit amet consectetur adipiscing elit. Quisque faucibus ex sapien vitae pellentesque sem placerat. In id cursus mi pretium tellus duis convallis. Tempus leo eu aenean sed diam urna tempor. Pulvinar vivamus fringilla lacus nec metus bibendum egestas. Iaculis massa nisl malesuada lacinia integer nunc posuere. Ut hendrerit semper vel class aptent taciti sociosqu. Ad litora torquent per conubia nostra inceptos himenaeos.
                    </p>
                </div>
            </Modal>
            {/* modal center*/}
            <Modal id="modalCenter" size="default" position="center">
                <div className="flex border-b border-zinc-100 dark:border-zinc-800 gap-4 items-center justify-bewteen px-5 py-4">
                    <div className="flex-grow">
                        <h5 className="text-xl font-semibold">Center Title</h5>
                    </div>
                    <button
                        type="button"
                        className="cursor-pointer shrink-0 transition-opacity opacity-50 hover:opacity-100"
                        data-bs-dismiss="modal"
                    >
                        <XIcon size={20} />
                    </button>
                </div>
                <div>
                    <div className="max-h-96 px-5 py-4 overflow-y-auto">
                        <p className="text-lg text-zinc-700 dark:text-zinc-300">
                            Lorem ipsum dolor sit amet consectetur adipiscing elit. Quisque faucibus ex sapien vitae pellentesque sem placerat. In id cursus mi pretium tellus duis convallis. Tempus leo eu aenean sed diam urna tempor. Pulvinar vivamus fringilla lacus nec metus bibendum egestas. Iaculis massa nisl malesuada lacinia integer nunc posuere. Ut hendrerit semper vel class aptent taciti sociosqu. Ad litora torquent per conubia nostra inceptos himenaeos.
                            Lorem ipsum dolor sit amet consectetur adipiscing elit. Quisque faucibus ex sapien vitae pellentesque sem placerat. In id cursus mi pretium tellus duis convallis. Tempus leo eu aenean sed diam urna tempor. Pulvinar vivamus fringilla lacus nec metus bibendum egestas. Iaculis massa nisl malesuada lacinia integer nunc posuere. Ut hendrerit semper vel class aptent taciti sociosqu. Ad litora torquent per conubia nostra inceptos himenaeos.

                        </p>
                    </div>
                </div>
            </Modal>
        </>
    );
}
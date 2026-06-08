"use client"
import { useState } from "react"
import FormContact, { type ContactValues } from "@/components/forms/form-layouts/FormContact";
import PageHeaderBg from "@/components/page-header/PageHeaderBg";
import { MapPinIcon, ClockIcon  } from "@phosphor-icons/react"
export default function PageContact() {
    const [loading, setLoading] = useState(false)

    async function handleContact(values: ContactValues) {
        setLoading(true)
        try {
            // await yourApi.contact(values)
            console.log("contact →", values)
        } finally {
            setLoading(false)
        }
    }
    return (
        <>
            <PageHeaderBg
                title="Get in Touch"
                breadcrumbs={[
                    { label: "Home", href: "/" },
                    { label: "Contact" },
                ]}
            />
            <section className="relative">
                <div className="max-w-7xl mx-auto py-12 px-4 lg:px-8 py-16 lg:py-24">
                    <div className="max-w-xl mb-12">
                        <p className="text-zinc-700 dark:text-zinc-300 mt-4">
                            Feel free to get in touch or visit our location. We are always open to discuss your project, improve your idea or help you build something great.
                        </p>
                    </div>
                    <div className="flex flex-wrap -mx-4">
                        <div className="w-full md:w-6/12 px-4 mb-9 md:mb-0">

                            <FormContact onSubmit={handleContact} loading={loading} />
                        </div>
                        <div className="w-full md:w-6/12 md:ps-12 xl:ps-20 px-4">

                            {/* location */}
                            <div className="aspect-4/3 relative rounded-lg overflow-hidden mb-9">
                                <iframe
                                    src="https://www.google.com/maps?q=New+York&output=embed"
                                    width="100%"
                                    height="100%"
                                    loading="lazy"
                                    className="border-0"
                                />
                            </div>
                            {/* address */}
                            <div data-animation="fadeInLeft" data-delay="0.15" className="flex items-start gap-4 mb-6">
                                <MapPinIcon size={24} className="text-primary flex-shrink-0 mt-1" />
                                <div>
                                    <h4 className="font-semibold text-lg">Visit our Location</h4>
                                    <p className="text-zinc-700 dark:text-zinc-300">
                                        123 Business Avenue, Suite 100<br />
                                        New York, NY 10001
                                    </p>
                                </div>
                            </div>
                            {/* hours */}
                            <div data-animation="fadeInLeft" data-delay=".30" className="flex items-start gap-4">
                                <ClockIcon size={24} className="text-primary flex-shrink-0 mt-1" />
                                <div>
                                    <h4 className="font-semibold text-lg">Business Hours</h4>
                                    <p className="text-zinc-700 dark:text-zinc-300">
                                        Monday - Friday: 9:00 AM - 6:00 PM<br />
                                        Saturday: 10:00 AM - 4:00 PM<br />
                                        Sunday: Closed
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}
import Breadcrumbs from "./Breadcrumbs"
import Image from "next/image"
type BreadcrumbItem = {
    label: string
    href?: string
}

type PageHeaderBgProps = {
    title: string
    breadcrumbs?: BreadcrumbItem[]
    variant?: "light" | "dark"
    className?: string
}

export default function PageHeaderBg({
    title,
    breadcrumbs = [],
    className = "",
}: PageHeaderBgProps) {

    return (
        <section className={`bg-black text-white pt-12 relative has-first-dark ${className}`}>
            {/*Page Header overlay image*/}
            <Image
                src="/images/backgrounds/bg2.jpg"
                alt="Page header bg"
                fill
                loading="eager"
                className="object-cover object-top absolute w-full h-full inset-0 opacity-40"
            />
            <div className="mx-auto max-w-3xl mx-auto text-center px-4 lg:px-8 py-20 lg:py-32 relative">
                <h1
                    className={`text-5xl md:text-6xl font-semibold tracking-tight`}
                >
                    {title}
                </h1>

                {breadcrumbs.length > 0 && (
                    <div className="mt-8">
                        <Breadcrumbs items={breadcrumbs} />
                    </div>
                )}

            </div>
        </section>
    )
}
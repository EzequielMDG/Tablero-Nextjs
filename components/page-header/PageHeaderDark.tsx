import Breadcrumbs from "./Breadcrumbs"
import Image from "next/image"
type BreadcrumbItem = {
    label: string
    href?: string
}

type PageHeaderDarkProps = {
    title: string
    breadcrumbs?: BreadcrumbItem[]
    variant?: "light" | "dark"
    className?: string
}

export default function PageHeaderDark({
    title,
    breadcrumbs = [],
    className = "",
}: PageHeaderDarkProps) {

    return (
        <section className={`bg-black text-white pt-12 relative has-first-dark ${className}`}>
            {/*Page Header overlay image*/}
            <Image
                src="/images/backgrounds/bg-blur1.png"
                alt="Page header bg"
                fill
                loading="eager"
                className="object-cover absolute w-full h-full inset-0 opacity-20"
            />
            <div className="mx-auto max-w-3xl mx-auto text-center px-4 lg:px-8 py-20 lg:py-32 relative">
                <h1
                    className={`text-4xl md:text-5xl font-semibold tracking-tight`}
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
import Breadcrumbs from "./Breadcrumbs"
import Image from "next/image"
type BreadcrumbItem = {
    label: string
    href?: string
}

type PageHeaderProps = {
    title: string
    breadcrumbs?: BreadcrumbItem[]
    variant?: "light" | "dark"
    className?: string
}

export default function PageHeader({
    title,
    breadcrumbs = [],
    className = "",
}: PageHeaderProps) {

    return (
        <section className={`bg-gradient-to-tr pt-12 from-zinc-50 dark:from-zinc-900 dark:to-zinc-950 to-zinc-100 relative ${className}`}>
            {/*Page Header overlay image*/}
            <Image
                src="/images/backgrounds/bg-blur1.png"
                alt="Page header bg"
                fill
                loading="eager"
                className="object-cover absolute w-full h-full inset-0 opacity-10"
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
import Breadcrumbs from "./Breadcrumbs"
import Image from "next/image"
type BreadcrumbItem = {
    label: string
    href?: string
}

type PageHeaderTinyProps = {
    title: string
    breadcrumbs?: BreadcrumbItem[]
    variant?: "light" | "dark"
    className?: string
}

export default function PageHeaderTiny({
    title,
    breadcrumbs = [],
    className = "",
}: PageHeaderTinyProps) {

    return (
        <section className={`pt-12 bg-gradient-to-tr from-zinc-50 dark:from-zinc-900 dark:to-zinc-950 to-zinc-100 relative ${className}`}>
            {/*Page Header overlay image*/}
            <Image
                src="/images/backgrounds/bg-blur1.png"
                alt="Page header bg"
                fill
                loading="eager"
                className="object-cover absolute w-full h-full inset-0 opacity-10"
            />
            <div className="mx-auto max-w-7xl mx-auto px-4 lg:px-8 py-16 relative">
                <div className="flex flex-wrap items-center -mx-4">
                    <div className="w-full px-4 md:w-7/12">
                        <h1
                            className={`text-3xl md:text-4xl text-center md:text-start font-semibold tracking-tight`}>
                            {title}
                        </h1>
                    </div>
                    <div className="w-full px-4 md:w-5/12">
                      {breadcrumbs.length > 0 && (
                    <div className="mt-8 md:mt-0">
                        <Breadcrumbs items={breadcrumbs} />
                    </div>
                )}
                    </div>
                </div>

              

            </div>
        </section>
    )
}
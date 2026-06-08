"use client"
import PageHeader from "@/components/page-header/PageHeader"
import Badge from "@/components/ui/Badge";
import BadgeRibbon from "@/components/ui/BadgeRibbon";
import { TagIcon } from "@phosphor-icons/react";
export default function ComponentsPageBadgeLabels() {
    return (
        <>
            <PageHeader
                title="Badge & Labels"
                breadcrumbs={[
                    { label: "Home", href: "/" },
                    { label: "Components" },
                    { label: "Badge & Labels" },
                ]}
            />
            <section className="relative">
                <div className="max-w-5xl mx-auto px-4 lg:px-8 py-16 lg:py-24">
                    <h5 className="text-2xl font-semibold tracking-tight mb-8">Badges</h5>
                    <div className="flex flex-wrap gap-3 mb-16">
                        <Badge variant="primary">Primary</Badge>
                        <Badge variant="light">Light</Badge>
                        <Badge variant="secondary">Secondary</Badge>
                        <Badge variant="danger">Danger</Badge>
                        <Badge variant="warning">Pending</Badge>
                        <Badge variant="info">Info</Badge>
                        <Badge variant="success">Success</Badge>
                    </div>
                    <h5 className="text-2xl font-semibold tracking-tight mb-8">Badges Links</h5>
                    <div className="flex flex-wrap gap-3 mb-16">
                        <Badge href="#!" variant="primary">Default</Badge>
                        <Badge href="#!" variant="light">Light</Badge>
                        <Badge href="#!" variant="secondary">Secondary</Badge>
                        <Badge href="#!" variant="danger">Danger</Badge>
                        <Badge href="#!" variant="warning">Pending</Badge>
                        <Badge href="#!" variant="info">Info</Badge>
                        <Badge href="#!" variant="success">Success</Badge>
                    </div>
                    <h5 className="text-2xl font-semibold tracking-tight mb-8">Badges Icon and other uses</h5>
                    <div className="flex flex-wrap gap-3 mb-16">
                        <Badge className="gap-1" variant="primary">
                            <TagIcon size={12} />Default
                        </Badge>
                        <Badge className="gap-1" variant="primary">
                            Default <TagIcon size={12} />
                        </Badge>
                        <Badge className="gap-2" variant="success">
                            Live Now
                            <span className="relative flex size-2">
                                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-75"></span>
                                <span className="relative inline-flex size-2 rounded-full bg-green-500"></span>
                            </span>
                        </Badge>
                    </div>

                    <h5 className="text-2xl font-semibold tracking-tight mb-8">Ribbon</h5>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                        <div className="relative overflow-hidden p-6 shadow-xl rounded-xl bg-white dark:bg-zinc-800">
                            <BadgeRibbon>Popular</BadgeRibbon>
                            <h5 className="text-xl font-semibold mb-3">Basic Plan</h5>
                            <p className="text-sm text-zinc-600 dark:text-zinc-300">
                                Lorem ipsum dolor sit amet elit labore magna aliqua. Enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
                            </p>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}
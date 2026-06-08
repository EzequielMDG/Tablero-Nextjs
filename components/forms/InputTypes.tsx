"use client"

import { MagnifyingGlassIcon } from "@phosphor-icons/react";
import { Input } from "../ui/forms/Input";

export default function InputTypes() {
    return <>
        <section className="relative">
            <div className="max-w-7xl mx-auto px-4 lg:px-8 py-16 lg:py-24">
                <div className="max-w-4xl mx-auto">
                    <h5 className="text-xl font-semibold mb-4">
                        Input types
                    </h5>

                    <Input defaultValue="Email" label="Email" type="email" placeholder="you@example.com" />
                    <div className="my-4"></div>
                    <Input defaultValue="Username" label="Username" required helper="Must be 3–20 characters" />
                    <div className="my-4"></div>
                    <Input id="email2" defaultValue="Email" label="Email" error="Invalid email address" />
                    <div className="my-4"></div>
                    <Input id="email3" defaultValue="Email" label="Email" success="Looks good!" />
                    <div className="my-4"></div>
                    <Input sizing="sm" defaultValue="Small" />
                    <div className="my-4"></div>
                    <Input sizing="lg" defaultValue="Large" label="Large input" />
                    <div className="my-4"></div>
                    <Input label="Status" value="Pending" disabled />
                    <div className="my-4"></div>
                    <Input label="API Key" value="sk-abc123..." readOnly />
                    <div className="my-4"></div>
                    <Input defaultValue="Website" leftAddon="https://" placeholder="example.com" />
                    <div className="my-4"></div>
                    <Input defaultValue="29" leftAddon="$" rightAddon="USD" type="number" />
                    <div className="my-4"></div>
                    <Input defaultValue="Search" leftIcon={<MagnifyingGlassIcon size={14} />} type="search" />
                    <div className="my-4"></div>
                    <Input defaultValue="Quick search..." type="search" sizing="sm" />
                </div>
            </div>
        </section>
    </>;
}
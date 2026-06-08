// RadioTypes.tsx  (or wherever your usage examples live)
"use client"

import { useState } from "react"
import { Radio } from "@/components/ui/forms/Radio"
import RadioTypesPlans from "./RadioTypesPlans"
export default function RadioTypes() {
    const [notify, setNotify] = useState("email")

    return (
        <section className="relative bg-zinc-50 dark:bg-zinc-950">
            <div className="max-w-7xl px-4 lg:px-8 py-16 lg:py-24">
                <div className="max-w-4xl mx-auto">
                    <h5 className="text-xl font-semibold mb-4">
                        Radio types
                    </h5>

                    <div className="flex flex-col gap-12">

                        {/* 1 — bare radio, no label */}
                        <div className="flex flex-col gap-3">
                            <p className="text-zinc-600 dark:text-zinc-300 mb-1">No label</p>
                            <div className="flex gap-2">
                                <Radio name="bare" value="a" defaultChecked />
                                <Radio name="bare" value="b" />
                                <Radio name="bare" value="c" />
                            </div>
                        </div>

                        {/* 2 — with label */}
                        <div className="flex flex-col gap-3">
                            <p className="text-zinc-600 dark:text-zinc-300 mb-1">With label</p>
                            <Radio name="labeled" value="yes" label="Yes, sign me up" defaultChecked />
                            <Radio name="labeled" value="no" label="No thanks" />
                        </div>

                        {/* 4 — disabled states */}
                        <div className="flex flex-col gap-3">
                            <p className="text-zinc-600 dark:text-zinc-300 mb-1">Disabled</p>
                            <Radio name="dis" value="a" label="Default (unchecked disabled)" disabled />
                            <Radio name="dis" value="b" label="Checked disabled" disabled defaultChecked />
                        </div>

                        

                        {/* 6 — controlled group, horizontal */}
                         <div className="flex flex-col gap-3">
                            <p className="text-zinc-600 dark:text-zinc-300 mb-1">Notify me via</p>
                            {["email", "sms", "push"].map((v) => (
                                <Radio
                                    key={v}
                                    name="notify"
                                    value={v}
                                    label={v.charAt(0).toUpperCase() + v.slice(1)}
                                    checked={notify === v}
                                    onChange={() => setNotify(v)}
                                />
                            ))}
                         </div>

                       <div className="max-w-md p-5 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-black">
                         <RadioTypesPlans/>
                       </div>
                         
                    </div>
                </div>
            </div>
        </section>
    )
}
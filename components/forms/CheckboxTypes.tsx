// CheckboxTypes.tsx
"use client"

import { useState } from "react"
import { Checkbox } from "@/components/ui/forms/Checkbox"

const FEATURES = [
    { value: "analytics", label: "Analytics" },
    { value: "notifications", label: "Notifications" },
    { value: "api_access", label: "API access" },
    { value: "exports", label: "Exports" },
]

const NOTIFICATIONS = [
    { value: "email", label: "Email digest", description: "Receive a daily summary of activity." },
    { value: "push", label: "Push notifications", description: "Get notified instantly on your device." },
    { value: "sms", label: "SMS alerts", description: "Critical alerts sent to your phone." },
]

export default function CheckboxTypes() {
    const [features, setFeatures] = useState<string[]>(["analytics", "notifications"])
    const [notifs, setNotifs] = useState<string[]>(["email"])
    const [marketing, setMarketing] = useState(true)
    const [darkMode, setDarkMode] = useState(false)
    const [autoSave, setAutoSave] = useState(true)
    const [beta, setBeta] = useState(false)

    const toggleFeature = (val: string) =>
        setFeatures(prev => prev.includes(val) ? prev.filter(v => v !== val) : [...prev, val])

    const toggleNotif = (val: string) =>
        setNotifs(prev => prev.includes(val) ? prev.filter(v => v !== val) : [...prev, val])

    return (
        <section className="relative">
           <div className="max-w-7xl px-4 lg:px-8 py-16 lg:py-24">
               <div className="max-w-4xl mx-auto">
<h5 className="text-xl font-semibold mb-4">Checkbox & Switch</h5>
                {/* 1 — default, no label */}
                <div className="flex flex-col gap-3 mb-12">
                    <p className="text-zinc-600 dark:text-zinc-300 mb-1">No label</p>
                    <div className="flex gap-4">
                        <Checkbox defaultChecked />
                        <Checkbox />
                    </div>
                </div>

                {/* 2 — with label, horizontal */}
                <div className="flex flex-col gap-3 mb-12">
                    <p className="text-zinc-600 dark:text-zinc-300 mb-1">With label — horizontal</p>
                    <div className="flex flex-wrap gap-x-6 gap-y-6">
                        {FEATURES.map(({ value, label }) => (
                            <Checkbox
                                key={value}
                                label={label}
                                checked={features.includes(value)}
                                onChange={() => toggleFeature(value)}
                            />
                        ))}
                    </div>
                </div>

                {/* 3 — with description */}
                <div className="flex flex-col gap-3 mb-12">
                    <p className="text-zinc-600 dark:text-zinc-300 mb-1">With description</p>
                    <div className="flex flex-col gap-5">
                        {NOTIFICATIONS.map(({ value, label, description }) => (
                            <Checkbox className="gap-5"
                                key={value}
                                label={label}
                                description={description}
                                checked={notifs.includes(value)}
                                onChange={() => toggleNotif(value)}
                            />
                        ))}
                    </div>
                </div>

                {/* 4 — disabled states */}
                <div className="flex flex-col gap-3 mb-12">
                    <p className="text-zinc-600 dark:text-zinc-300 mb-1">Disabled</p>
                    <div className="flex flex-wrap gap-x-6 gap-y-3">
                        <Checkbox label="Unchecked disabled" disabled />
                        <Checkbox label="Checked disabled" disabled defaultChecked />
                    </div>
                </div>

                {/* 5 — switch variant */}
                <div className="flex flex-col gap-3 mb-12">
                    <p className="text-zinc-600 dark:text-zinc-300 mb-1">Switch</p>
                    <div className="flex flex-col gap-6">
                        <Checkbox className="gap-5"
                            variant="switch"
                            label="Dark mode"
                            description="Use dark theme across the interface."
                            checked={darkMode}
                            onChange={() => setDarkMode(v => !v)}
                        />
                        <Checkbox className="gap-5"
                            variant="switch"
                            label="Auto-save"
                            description="Automatically save changes as you work."
                            checked={autoSave}
                            onChange={() => setAutoSave(v => !v)}
                        />
                        <Checkbox className="gap-5"
                            variant="switch"
                            label="Marketing emails"
                            checked={marketing}
                            onChange={() => setMarketing(v => !v)}
                        />
                        <Checkbox className="gap-5"
                            variant="switch"
                            label="Beta features"
                            description="Opt in to early access features. May be unstable."
                            checked={beta}
                            onChange={() => setBeta(v => !v)}
                        />
                    </div>
                </div>

                {/* 6 — switch disabled */}
                <div className="flex flex-col gap-3">
                    <p className="text-zinc-600 dark:text-zinc-300 mb-1">Switch — disabled</p>
                    <div className="flex flex-col gap-4">
                        <Checkbox variant="switch" label="Off disabled" disabled />
                        <Checkbox variant="switch" label="On disabled" disabled defaultChecked />
                    </div>
                </div>

            </div>
            </div>
        </section>
    )
}
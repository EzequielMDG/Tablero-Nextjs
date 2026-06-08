'use client'
import {
    MegaphoneIcon,
    CodeIcon,
    CpuIcon,
    BriefcaseIcon,
} from '@phosphor-icons/react'
import FeatureIconUI2 from '@/components/ui/FeatureIconUI2'

const services = [
    {
        title: 'Marketing',
        icon: MegaphoneIcon,
        description:
            'Data-driven strategies to increase reach and conversions.',
        features: [
            'SEO Optimization',
            'Social Media Marketing',
            'Paid Advertising',
            'Content Strategy',
        ],
        href: '#',
    },
    {
        title: 'Web Development',
        icon: CodeIcon,
        description:
            'Modern and scalable web applications built for performance.',
        features: [
            'Next.js Development',
            'API Integrations',
            'Performance Optimization',
            'CMS Solutions',
        ],
        href: '#',
    },
    {
        title: 'AI Solutions',
        icon: CpuIcon,
        description:
            'Automate processes and unlock intelligent insights.',
        features: [
            'AI Chatbots',
            'Workflow Automation',
            'Data Analysis',
            'Custom AI Tools',
        ],
        href: '#',
    },
    {
        title: 'Business Consulting',
        icon: BriefcaseIcon,
        description:
            'Strategic planning to accelerate growth and efficiency.',
        features: [
            'Market Research',
            'Process Optimization',
            'Growth Strategy',
            'Digital Transformation',
        ],
        href: '#',
    },
]

export default function ServicesDefault() {
    return (
        <div className="grid sm:grid-cols-2 gap-8">
            {services.map((service, index) => (
                <FeatureIconUI2 key={index} {...service} delay={(index + 1) * 0.15}/>
            ))}
        </div>
    )
}
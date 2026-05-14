"use client"

import { motion } from "framer-motion"
import {
    Bot,
    Workflow,
    Globe,
    Smartphone,
    Cpu
} from "lucide-react"
import { AnimatedGradient } from "@/components/effects/animated-gradient"
import { useLanguage } from "@/contexts/LanguageContext"
import { cn } from "@/lib/utils"

interface ServiceCardProps {
    title: string
    value: string
    description: string
    icon: React.ReactNode
    delay: number
    className?: string
}

const ServiceCard = ({ title, value, description, icon, delay, className }: ServiceCardProps) => {
    const { isRTL } = useLanguage();

    return (
        <motion.div
            className={cn(
                "relative overflow-hidden group min-h-[220px] bg-card rounded-2xl border border-border hover:border-primary/30 transition-all duration-500",
                className
            )}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay }}
            viewport={{ once: true }}
            whileHover={{ y: -5, scale: 1.02 }}
        >
            {/* Animated gradient background */}
            <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                <AnimatedGradient
                    colors={["oklch(65% 0.19 160 / 0.1)", "oklch(50% 0.15 180 / 0.05)", "transparent"]}
                    speed={0.02}
                    blur="heavy"
                />
            </div>

            {/* Noise texture overlay */}
            <div className="absolute inset-0 bg-noise opacity-[0.02]" />

            {/* Shine effect */}
            <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
            </div>

            {/* Content */}
            <div className="relative z-10 p-6 md:p-8 h-full flex flex-col">
                <div className="flex items-center gap-3 mb-4">
                    <div className="p-2 rounded-lg bg-primary/10 text-primary">
                        {icon}
                    </div>
                    <span className="text-sm font-medium text-primary">{title}</span>
                </div>

                <h3 className="text-2xl md:text-3xl font-bold text-foreground mb-3">
                    {value}
                </h3>

                <p className="text-sm text-muted-foreground flex-1">
                    {description}
                </p>
            </div>

            {/* Corner accent */}
            <div className={`absolute top-0 ${isRTL ? 'left-0 rounded-tl-2xl rounded-br-full' : 'right-0 rounded-tr-2xl rounded-bl-full'} w-24 h-24 bg-gradient-to-bl from-primary/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
        </motion.div>
    )
}

export function Services() {
    const { t, language } = useLanguage()

    const services = [
        {
            title: t('services.ai.title'),
            value: t('services.ai.title'),
            description: t('services.ai.desc'),
            icon: <Bot className="w-5 h-5" />,
            className: "md:col-span-2",
        },
        {
            title: t('services.automation.title'),
            value: t('services.automation.title'),
            description: t('services.automation.desc'),
            icon: <Workflow className="w-5 h-5" />,
        },
        {
            title: t('services.web.title'),
            value: t('services.web.title'),
            description: t('services.web.desc'),
            icon: <Globe className="w-5 h-5" />,
        },
        {
            title: t('services.mobile.title'),
            value: t('services.mobile.title'),
            description: t('services.mobile.desc'),
            icon: <Smartphone className="w-5 h-5" />,
            className: "md:col-span-2",
        },
        {
            title: t('services.integration.title'),
            value: t('services.integration.title'),
            description: t('services.integration.desc'),
            icon: <Cpu className="w-5 h-5" />,
            className: "md:col-span-3",
        },
    ]

    return (
        <section id="services" className="py-20 md:py-32 px-4 bg-muted/30" key={language}>
            <div className="max-w-7xl mx-auto">
                {/* Section Header */}
                <div className="text-center mb-16">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                        viewport={{ once: true }}
                    >
                        <span className="inline-block px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
                            {t('services.badge')}
                        </span>
                    </motion.div>

                    <motion.h2
                        className="text-3xl md:text-5xl font-bold text-foreground mb-6"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.1 }}
                        viewport={{ once: true }}
                    >
                        {t('services.title')}
                    </motion.h2>

                    <motion.p
                        className="text-xl text-muted-foreground max-w-2xl mx-auto"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        viewport={{ once: true }}
                    >
                        {t('services.subtitle')}
                    </motion.p>
                </div>

                {/* Bento Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
                    {services.map((service, index) => (
                        <ServiceCard
                            key={index}
                            {...service}
                            delay={0.1 * (index + 1)}
                        />
                    ))}
                </div>
            </div>
        </section>
    )
}

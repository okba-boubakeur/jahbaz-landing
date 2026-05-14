"use client"

import { motion } from "framer-motion"
import { Shield, Zap, Award, Heart } from "lucide-react"
import { useLanguage } from "@/contexts/LanguageContext"

interface StatProps {
    value: string
    label: string
    icon: React.ReactNode
    delay: number
}

const StatCard = ({ value, label, icon, delay }: StatProps) => {
    return (
        <motion.div
            className="text-center p-4"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay }}
            viewport={{ once: true }}
        >
            <div className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-primary/5 text-primary mb-5 hover:bg-primary/10 transition-colors">
                {icon}
            </div>
            <div className="text-xl font-bold text-foreground mb-2">
                {value}
            </div>
            <div className="text-sm text-muted-foreground font-medium uppercase tracking-wider">
                {label}
            </div>
        </motion.div>
    )
}

export function About() {
    const { t, isRTL, language } = useLanguage()

    const stats = [
        { value: t('about.projects'), label: "AI First", icon: <Zap className="w-10 h-10" /> },
        { value: t('about.satisfaction'), label: "100% Open", icon: <Shield className="w-10 h-10" /> },
        { value: t('about.uptime'), label: "Enterprise", icon: <Award className="w-10 h-10" /> },
        { value: t('about.support'), label: "24/7", icon: <Heart className="w-10 h-10" /> },
    ]

    return (
        <section id="about" className="py-20 md:py-32 px-4 bg-background" key={language}>
            <div className="max-w-7xl mx-auto">
                <div className="grid md:grid-cols-2 gap-12 md:gap-20 items-center">
                    {/* Content */}
                    <motion.div
                        initial={{ opacity: 0, x: isRTL ? 30 : -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6 }}
                        viewport={{ once: true }}
                    >
                        <span className="inline-block px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
                            {t('about.badge')}
                        </span>

                        <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6 leading-tight">
                            {t('about.title')}
                        </h2>

                        <p className="text-lg text-muted-foreground mb-6">
                            {t('about.desc1')}
                        </p>

                        <p className="text-lg text-muted-foreground mb-6">
                            {t('about.desc2')}
                        </p>

                        <div className="flex flex-wrap gap-3">
                            {["Mobile-Apps", "Desktop-Apps", "Web-Apps", "AI-Agents", "Automation"].map((tech) => (
                                <span
                                    key={tech}
                                    className="px-3 py-1 rounded-full bg-muted text-muted-foreground text-sm border border-border"
                                >
                                    {tech}
                                </span>
                            ))}
                        </div>
                    </motion.div>

                    {/* Stats Grid */}
                    <motion.div
                        className="grid grid-cols-2 gap-8"
                        initial={{ opacity: 0, x: isRTL ? -30 : 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        viewport={{ once: true }}
                    >
                        {stats.map((stat, index) => (
                            <StatCard
                                key={index}
                                {...stat}
                                delay={0.3 + index * 0.1}
                            />
                        ))}
                    </motion.div>
                </div>
            </div>
        </section>
    )
}

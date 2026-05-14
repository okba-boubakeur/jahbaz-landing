"use client"

import { motion } from "framer-motion"
import { ArrowLeft, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { BackgroundPaths } from "@/components/effects/floating-paths"
import { useLanguage } from "@/contexts/LanguageContext"
import { cn } from "@/lib/utils"

interface CTAProps {
    className?: string
}

export function CTA({ className }: CTAProps) {
    const { t, isRTL, language } = useLanguage()

    const scrollToContact = () => {
        const element = document.querySelector("#contact")
        if (element) {
            element.scrollIntoView({ behavior: "smooth" })
        }
    }

    return (
        <section className={cn("relative py-24 md:py-32 px-4 overflow-hidden", className)} key={language}>
            {/* Background */}
            <div className="absolute inset-0 bg-gradient-to-br from-background via-muted/50 to-background">
                <BackgroundPaths />

                {/* Glowing orbs */}
                <div className="absolute inset-0 overflow-hidden">
                    <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl animate-pulse" />
                    <div
                        className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl animate-pulse"
                        style={{ animationDelay: "1s" }}
                    />
                </div>
            </div>

            {/* Overlay gradients */}
            <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-transparent to-background/80" />
            <div className="absolute inset-0 bg-gradient-to-r from-background/60 via-transparent to-background/60" />

            {/* Content */}
            <div className="relative z-10 max-w-4xl mx-auto text-center">
                <motion.h2
                    className="text-3xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6 leading-tight"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    viewport={{ once: true }}
                >
                    {t('cta.title')}
                </motion.h2>

                <motion.p
                    className="text-xl text-muted-foreground mb-10 max-w-2xl mx-auto"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.1 }}
                    viewport={{ once: true }}
                >
                    {t('cta.subtitle')}
                </motion.p>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                    viewport={{ once: true }}
                >
                    <Button
                        size="xl"
                        variant="glow"
                        className="group w-full sm:w-auto min-w-[200px]"
                        onClick={scrollToContact}
                    >
                        {t('cta.button')}
                        {isRTL ? <ArrowLeft className="w-5 h-5 mr-2 group-hover:-translate-x-1 transition-transform" /> : <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />}
                    </Button>
                    <p className="mt-4 text-sm text-muted-foreground opacity-80">{t('cta.note')}</p>
                </motion.div>
            </div>

            {/* Bottom glow */}
            <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent" />
        </section>
    )
}

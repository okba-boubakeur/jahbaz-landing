"use client"

import { motion } from "framer-motion"
import { ArrowRight, ArrowLeft, Sparkles } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ParticleTextEffect } from "@/components/effects/particle-text"
import { useLanguage } from "@/contexts/LanguageContext"
import { cn } from "@/lib/utils"
import LogoLoop from "@/components/ui/logo-loop/LogoLoop"

interface HeroProps {
    className?: string
}

export function Hero({ className }: HeroProps) {
    const { t, isRTL, language } = useLanguage()

    const scrollToSection = (id: string) => {
        const element = document.querySelector(id)
        if (element) {
            element.scrollIntoView({ behavior: "smooth" })
        }
    }

    return (
        <section
            className={cn(
                "relative min-h-screen flex flex-col overflow-hidden bg-background pt-20",
                className
            )}
            key={language} // Force re-render on language change for animations
        >
            {/* Particle Text Effect - Top Section */}
            <div className="relative h-[50dvh] min-h-[300px] md:h-[55vh] w-full" dir="ltr">
                <ParticleTextEffect
                    words={["JAHBAZ", "AI", "AGENTS", "AUTOMATION"]}
                    particleColor={{ r: 52, g: 211, b: 153 }}
                />

                {/* Gradient overlay at bottom of particle section */}
                <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent pointer-events-none" />
            </div>

            {/* Content Section */}
            <div className="relative z-10 flex-1 flex items-center pb-12 px-4">
                <div className="max-w-7xl mx-auto w-full text-center">
                    {/* Badge */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                    >
                        <Badge variant="glow" className="mb-6 gap-2">
                            <Sparkles className="w-3 h-3" />
                            <span>{t('hero.badge')}</span>
                        </Badge>
                    </motion.div>

                    {/* Headline */}
                    <motion.h1
                        className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6 text-balance leading-tight"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.3 }}
                    >
                        {t('hero.title1')} {" "}
                        <span className="text-gradient">
                            {t('hero.title2')}
                        </span>
                    </motion.h1>

                    {/* Subheadline */}
                    <motion.p
                        className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto mb-10 text-balance"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.4 }}
                    >
                        {t('hero.subtitle')}
                    </motion.p>

                    {/* CTA Buttons */}
                    <motion.div
                        className="flex flex-col sm:flex-row gap-4 justify-center"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.5 }}
                    >
                        <Button
                            size="xl"
                            variant="glow"
                            className="group w-full sm:w-auto min-w-[160px]"
                            onClick={() => scrollToSection("#contact")}
                        >
                            {t('hero.cta1')}
                            {isRTL ? (
                                <ArrowLeft className="mr-2 h-5 w-5 group-hover:-translate-x-1 transition-transform" />
                            ) : (
                                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                            )}
                        </Button>
                        <Button
                            size="xl"
                            variant="outline"
                            className="w-full sm:w-auto min-w-[160px]"
                            onClick={() => scrollToSection("#portfolio")}
                        >
                            {t('hero.cta2')}
                        </Button>
                    </motion.div>

                    {/* Tech Logos Slider */}
                    <motion.div
                        className="mt-24 w-full"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.7 }}
                    >
                        <p className="text-sm text-center text-muted-foreground mb-8 uppercase tracking-widest">{t('hero.techLogos')}</p>
                        <div dir="ltr">
                            <LogoLoop
                                items={[
                                    { logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/69/Qwen_logo.svg/1024px-Qwen_logo.svg.png", alt: "Qwen" },
                                    { logo: "https://static.vecteezy.com/system/resources/previews/022/841/114/non_2x/chatgpt-logo-transparent-background-free-png.png", alt: "ChatGPT" },
                                    { logo: "https://cdn.worldvectorlogo.com/logos/claude-logo.svg", alt: "Claude" },
                                    { logo: "https://cdn.jsdelivr.net/gh/homarr-labs/dashboard-icons/png/grok-dark.png", alt: "Grok" },
                                    { logo: "https://registry.npmmirror.com/@lobehub/icons-static-png/latest/files/dark/deepseek.png", alt: "DeepSeek" },
                                    { logo: "https://registry.npmmirror.com/@lobehub/icons-static-png/latest/files/dark/openrouter.png", alt: "OpenRouter" },
                                    { logo: "https://ui.aceternity.com/logo.png", alt: "Aceternity" },
                                    { logo: "https://reactbits.dev/assets/react-bits-sticker-DuQtTs-F.png", alt: "React Bits" },
                                    { logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c3/Python-logo-notext.svg/2048px-Python-logo-notext.svg.png", alt: "Python" },
                                ]}
                                direction={isRTL ? "right" : "left"}
                                speed="slow"
                            />
                        </div>
                    </motion.div>
                </div>
            </div>

            {/* Bottom gradient fade */}
            <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-muted/30 to-transparent pointer-events-none" />
        </section>
    )
}

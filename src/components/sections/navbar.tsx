"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Menu, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { LanguageSwitcher } from "@/components/ui/LanguageSwitcher"
import { useLanguage } from "@/contexts/LanguageContext"
import { cn } from "@/lib/utils"

interface NavLink {
    labelKey: string
    href: string
}

const navLinks: NavLink[] = [
    { labelKey: "nav.services", href: "#services" },
    { labelKey: "nav.about", href: "#about" },
    { labelKey: "nav.portfolio", href: "#portfolio" },
    { labelKey: "nav.faq", href: "#faq" },
    { labelKey: "nav.contact", href: "#contact" },
]

export function Navbar() {
    const { t } = useLanguage()
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

    // Scroll effect logic removed as styling is now permanently fixed/glassmorphism

    const scrollToSection = (href: string) => {
        const element = document.querySelector(href)
        if (element) {
            const offset = 80 // Height of navbar + padding
            const elementPosition = element.getBoundingClientRect().top
            const offsetPosition = elementPosition + window.scrollY - offset

            window.scrollTo({
                top: offsetPosition,
                behavior: "smooth"
            })
        }
        setIsMobileMenuOpen(false)
    }

    return (
        <>
            <motion.header
                className={cn(
                    "fixed top-4 left-0 right-0 z-50 mx-auto",
                    "w-[92%] max-w-5xl", // Constrain width to prevent edge overflow
                    "rounded-2xl border border-white/10 shadow-lg",
                    "backdrop-blur-md bg-background/70 supports-[backdrop-filter]:bg-background/60",
                    "transition-all duration-300 ease-in-out"
                )}
                initial={{ y: -100, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.5 }}
            >
                <div className="flex items-center justify-between h-14 md:h-16 px-4 md:px-6">
                    {/* Logo Section */}
                    <motion.a
                        href="/"
                        className="flex items-center gap-2 font-bold"
                        onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: "smooth" }); }}
                    >
                        <img
                            src="/jahbaz-logo.png"
                            alt="JAHBAZ AI Logo"
                            className="h-8 md:h-9 w-auto object-contain"
                        />
                        {/* Desktop Only: Text Label */}
                        <div className="hidden md:flex items-center gap-1 text-lg">
                            <span className="text-foreground">JAHBAZ</span>
                            <span className="text-primary">AI</span>
                        </div>
                    </motion.a>

                    {/* Desktop Navigation */}
                    <nav className="hidden md:flex items-center gap-1">
                        {navLinks.map((link) => (
                            <button
                                key={link.href}
                                onClick={() => scrollToSection(link.href)}
                                className="px-3 py-2 text-sm font-medium text-muted-foreground hover:text-primary transition-colors hover:bg-white/5 rounded-lg"
                            >
                                {t(link.labelKey)}
                            </button>
                        ))}
                    </nav>

                    {/* Desktop Actions */}
                    <div className="hidden md:flex items-center gap-3">
                        <LanguageSwitcher />
                        <Button
                            size="sm"
                            className="rounded-full px-5"
                            onClick={() => scrollToSection("#contact")}
                        >
                            {t('nav.getStarted')}
                        </Button>
                    </div>

                    {/* Mobile Menu Toggle & Language */}
                    <div className="flex items-center gap-2 md:hidden">
                        <LanguageSwitcher />
                        <Button
                            variant="ghost"
                            size="icon"
                            className="text-foreground"
                            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                        >
                            {isMobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
                        </Button>
                    </div>
                </div>
            </motion.header>

            {/* Mobile Menu Overlay */}
            <AnimatePresence>
                {isMobileMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -20, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: -20, scale: 0.95 }}
                        transition={{ duration: 0.2 }}
                        className="fixed top-20 left-4 right-4 z-40 mx-auto w-[92%] max-w-5xl rounded-2xl border border-white/10 bg-background/95 backdrop-blur-xl shadow-xl overflow-hidden md:hidden"
                    >
                        <div className="flex flex-col p-4 space-y-2">
                            {navLinks.map((link) => (
                                <button
                                    key={link.href}
                                    onClick={() => scrollToSection(link.href)}
                                    className="w-full text-left rtl:text-right px-4 py-3 text-sm font-medium text-foreground/80 hover:text-primary hover:bg-white/5 rounded-xl transition-all"
                                >
                                    {t(link.labelKey)}
                                </button>
                            ))}
                            <div className="h-px bg-white/10 my-2" />
                            <Button
                                className="w-full rounded-xl"
                                onClick={() => scrollToSection("#contact")}
                            >
                                {t('nav.getStarted')}
                            </Button>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    )
}



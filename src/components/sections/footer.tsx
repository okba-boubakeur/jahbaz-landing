"use client"

import { Github, Mail, Phone, MessageCircle } from "lucide-react"
import { useLanguage } from "@/contexts/LanguageContext"




const socialLinks = [
    { icon: <Mail className="w-5 h-5" />, href: "mailto:jahbaz.ai@gmail.com", label: "Gmail" },
    { icon: <MessageCircle className="w-5 h-5" />, href: "https://wa.me/213676627037", label: "WhatsApp" },
    { icon: <Phone className="w-5 h-5" />, href: "tel:+213676627037", label: "Phone" },
    { icon: <Github className="w-5 h-5" />, href: "https://github.com/jahbaz-ai", label: "GitHub" },
]

export function Footer() {
    const { t, language } = useLanguage()

    const footerLinks = {
        services: [
            { label: t('services.ai.title'), href: "#services" },
            { label: t('services.automation.title'), href: "#services" },
            { label: t('services.web.title'), href: "#services" },
            { label: t('services.mobile.title'), href: "#services" },
        ],
        company: [
            { label: t('nav.about'), href: "#about" },
            { label: t('nav.portfolio'), href: "#portfolio" },
            { label: t('nav.faq'), href: "#faq" },
            { label: t('nav.contact'), href: "#contact" },
        ],
        legal: [
            { label: t('footer.privacy'), href: "#" },
            { label: t('footer.terms'), href: "#" },
        ],
    }
    const scrollToSection = (href: string) => {
        if (href.startsWith("#")) {
            const element = document.querySelector(href)
            if (element) {
                element.scrollIntoView({ behavior: "smooth" })
            }
        }
    }

    return (
        <footer className="bg-muted/50 border-t border-border" key={language}>
            <div className="max-w-7xl mx-auto px-4 py-12 md:py-16">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
                    {/* Brand */}
                    <div className="col-span-2 md:col-span-1">
                        <a href="/" className="flex items-center gap-2 text-xl font-bold mb-4">
                            <img
                                src="/jahbaz-logo.png"
                                alt="JAHBAZ AI Logo"
                                className="h-8 w-auto object-contain"
                            />
                            <span className="text-foreground">JAHBAZ</span>
                            <span className="text-primary">AI</span>
                        </a>
                        <p className="text-muted-foreground text-sm mb-4">
                            {t('footer.desc')}
                        </p>
                        <div className="flex gap-3">
                            {socialLinks.map((link) => (
                                <a
                                    key={link.label}
                                    href={link.href}
                                    aria-label={link.label}
                                    className="p-2 rounded-lg bg-muted hover:bg-primary/10 text-muted-foreground hover:text-primary transition-colors"
                                >
                                    {link.icon}
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Services */}
                    <div>
                        <h4 className="font-semibold text-foreground mb-4">{t('nav.services')}</h4>
                        <ul className="space-y-2">
                            {footerLinks.services.map((link) => (
                                <li key={link.label}>
                                    <button
                                        onClick={() => scrollToSection(link.href)}
                                        className="text-muted-foreground hover:text-primary text-sm transition-colors"
                                    >
                                        {link.label}
                                    </button>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Company */}
                    <div>
                        <h4 className="font-semibold text-foreground mb-4">{t('footer.company')}</h4>
                        <ul className="space-y-2">
                            {footerLinks.company.map((link) => (
                                <li key={link.label}>
                                    <button
                                        onClick={() => scrollToSection(link.href)}
                                        className="text-muted-foreground hover:text-primary text-sm transition-colors"
                                    >
                                        {link.label}
                                    </button>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Legal */}
                    <div>
                        <h4 className="font-semibold text-foreground mb-4">Legal</h4>
                        <ul className="space-y-2">
                            {footerLinks.legal.map((link) => (
                                <li key={link.label}>
                                    <a
                                        href={link.href}
                                        className="text-muted-foreground hover:text-primary text-sm transition-colors"
                                    >
                                        {link.label}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="pt-8 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-4">
                    <p className="text-muted-foreground text-sm">
                        © {new Date().getFullYear()} JAHBAZ AI. All rights reserved.
                    </p>
                    <p className="text-muted-foreground text-sm">
                        Crafted with precision. Powered by AI.
                    </p>
                </div>
            </div>
        </footer>
    )
}

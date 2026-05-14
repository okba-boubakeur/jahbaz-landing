"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Mail, MessageSquare, Send, CheckCircle, AlertCircle, ArrowLeft } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useLanguage } from "@/contexts/LanguageContext"

type FormStatus = "idle" | "submitting" | "success" | "error"

export function Contact() {
    const { t, isRTL, language } = useLanguage()
    const [formState, setFormState] = useState({
        name: "",
        email: "",
        company: "",
        message: "",
    })
    const [status, setStatus] = useState<FormStatus>("idle")
    const [errorMessage, setErrorMessage] = useState("")

    // Encode form data for Netlify
    const encode = (data: Record<string, string>) => {
        return Object.keys(data)
            .map(key => encodeURIComponent(key) + "=" + encodeURIComponent(data[key]))
            .join("&")
    }

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault()
        setStatus("submitting")
        setErrorMessage("")

        try {
            const response = await fetch("/", {
                method: "POST",
                headers: { "Content-Type": "application/x-www-form-urlencoded" },
                body: encode({
                    "form-name": "contact",
                    ...formState
                })
            })

            if (response.ok) {
                setStatus("success")
                setFormState({ name: "", email: "", company: "", message: "" })

                // Reset success state after 5 seconds
                setTimeout(() => setStatus("idle"), 5000)
            } else {
                throw new Error(`Form submission failed: ${response.status}`)
            }
        } catch (error) {
            console.error("Form submission error:", error)
            setStatus("error")
            setErrorMessage(t('contact.form.error'))

            // Reset error state after 5 seconds
            setTimeout(() => setStatus("idle"), 5000)
        }
    }

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setFormState(prev => ({
            ...prev,
            [e.target.name]: e.target.value
        }))
    }

    return (
        <section id="contact" className="py-20 md:py-32 px-4 bg-background" key={language}>
            <div className="max-w-7xl mx-auto">
                <div className="grid md:grid-cols-2 gap-12 md:gap-20">
                    {/* Left Column - Info */}
                    <motion.div
                        initial={{ opacity: 0, x: isRTL ? 30 : -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6 }}
                        viewport={{ once: true }}
                    >
                        <span className="inline-block px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
                            {t('contact.badge')}
                        </span>

                        <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6 leading-tight">
                            {t('contact.title')}
                        </h2>

                        <p className="text-lg text-muted-foreground mb-8">
                            {t('contact.description')}
                        </p>

                        <div className="space-y-6">
                            <div className="flex items-start gap-4">
                                <div className="p-3 rounded-lg bg-primary/10 text-primary">
                                    <Mail className="w-5 h-5" />
                                </div>
                                <div>
                                    <h4 className="font-medium text-foreground mb-1">{t('contact.emailUs')}</h4>
                                    <a
                                        href="mailto:Jahbaz.ai@gmail.com"
                                        className="text-muted-foreground hover:text-primary transition-colors"
                                    >
                                        Jahbaz.ai@gmail.com
                                    </a>
                                </div>
                            </div>

                            <div className="flex items-start gap-4">
                                <div className="p-3 rounded-lg bg-primary/10 text-primary">
                                    <MessageSquare className="w-5 h-5" />
                                </div>
                                <div>
                                    <h4 className="font-medium text-foreground mb-1">{t('contact.quickResponse')}</h4>
                                    <p className="text-muted-foreground">{t('contact.responsePromise')}</p>
                                </div>
                            </div>
                        </div>
                    </motion.div>

                    {/* Right Column - Form */}
                    <motion.div
                        initial={{ opacity: 0, x: isRTL ? -30 : 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        viewport={{ once: true }}
                    >
                        <form
                            name="contact"
                            method="POST"
                            data-netlify="true"
                            data-netlify-honeypot="bot-field"
                            onSubmit={handleSubmit}
                            className="space-y-6"
                        >
                            {/* Hidden fields for Netlify */}
                            <input type="hidden" name="form-name" value="contact" />
                            <p className="hidden">
                                <label>
                                    Don't fill this out if you're human:
                                    <input name="bot-field" />
                                </label>
                            </p>

                            <div className="grid sm:grid-cols-2 gap-4">
                                <div>
                                    <label htmlFor="name" className="block text-sm font-medium text-foreground mb-2">
                                        {t('contact.form.name')} *
                                    </label>
                                    <input
                                        type="text"
                                        id="name"
                                        name="name"
                                        value={formState.name}
                                        onChange={handleChange}
                                        required
                                        disabled={status === "submitting"}
                                        className="w-full px-4 py-3 rounded-lg bg-muted border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                                        placeholder={t('contact.form.namePlaceholder')}
                                    />
                                </div>
                                <div>
                                    <label htmlFor="email" className="block text-sm font-medium text-foreground mb-2">
                                        {t('contact.form.email')} *
                                    </label>
                                    <input
                                        type="email"
                                        id="email"
                                        name="email"
                                        value={formState.email}
                                        onChange={handleChange}
                                        required
                                        disabled={status === "submitting"}
                                        className="w-full px-4 py-3 rounded-lg bg-muted border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                                        placeholder="john@example.com"
                                    />
                                </div>
                            </div>

                            <div>
                                <label htmlFor="company" className="block text-sm font-medium text-foreground mb-2">
                                    {t('contact.form.company')} {t('contact.form.optional')}
                                </label>
                                <input
                                    type="text"
                                    id="company"
                                    name="company"
                                    value={formState.company}
                                    onChange={handleChange}
                                    disabled={status === "submitting"}
                                    className="w-full px-4 py-3 rounded-lg bg-muted border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                                    placeholder={t('contact.form.companyPlaceholder')}
                                />
                            </div>

                            <div>
                                <label htmlFor="message" className="block text-sm font-medium text-foreground mb-2">
                                    {t('contact.form.message')} *
                                </label>
                                <textarea
                                    id="message"
                                    name="message"
                                    value={formState.message}
                                    onChange={handleChange}
                                    required
                                    disabled={status === "submitting"}
                                    rows={5}
                                    className="w-full px-4 py-3 rounded-lg bg-muted border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all resize-none disabled:opacity-50 disabled:cursor-not-allowed"
                                    placeholder={t('contact.form.messagePlaceholder')}
                                />
                            </div>

                            {/* Status Messages */}
                            {status === "success" && (
                                <motion.div
                                    initial={{ opacity: 0, y: -10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    className="flex items-center gap-2 p-4 rounded-lg bg-primary/10 text-primary"
                                >
                                    <CheckCircle className="w-5 h-5" />
                                    <span>{t('contact.form.success')}</span>
                                </motion.div>
                            )}

                            {status === "error" && (
                                <motion.div
                                    initial={{ opacity: 0, y: -10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    className="flex items-center gap-2 p-4 rounded-lg bg-destructive/10 text-destructive"
                                >
                                    <AlertCircle className="w-5 h-5" />
                                    <span>{errorMessage}</span>
                                </motion.div>
                            )}

                            <Button
                                type="submit"
                                size="lg"
                                variant="glow"
                                className="w-full group"
                                disabled={status === "submitting" || status === "success"}
                            >
                                {status === "submitting" ? (
                                    <>
                                        <div className="w-5 h-5 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" />
                                        {t('contact.form.sending')}
                                    </>
                                ) : status === "success" ? (
                                    <>
                                        <CheckCircle className="w-5 h-5" />
                                        {t('contact.form.sent')}
                                    </>
                                ) : (
                                    <>
                                        {t('contact.form.send')}
                                        {isRTL ? <ArrowLeft className="mr-2 w-4 h-4 group-hover:-translate-x-1 transition-transform" /> : <Send className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />}
                                    </>
                                )}
                            </Button>

                            <p className="text-xs text-center text-muted-foreground">
                                {t('contact.form.privacy')}
                            </p>
                        </form>
                    </motion.div>
                </div>
            </div>
        </section>
    )
}
